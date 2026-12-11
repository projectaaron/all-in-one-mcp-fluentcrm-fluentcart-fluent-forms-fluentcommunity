/** Lean mode: the same operations as individual mode behind tool_map,
 *  describe_tool and three class-split runners. Proves (1) every individual
 *  tool is reachable and runs through its runner with the same routing and
 *  gating, (2) runners refuse the wrong class, unknown parameters and bad
 *  arguments before any HTTP, and (3) the tools/list payload shrinks. */
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { individualNamesFor } from '../src/core/action-tools.js';
import type { ServerConfig } from '../src/core/config.js';
import { buildServer } from '../src/server.js';
import { PRODUCTS } from '../src/products/index.js';
import { INDIVIDUAL_TOOL_COUNT } from './helpers.js';

const config = (toolMode: ServerConfig['toolMode']): ServerConfig => ({
  siteUrl: 'https://example.com',
  timeoutMs: 1000,
  maxRetries: 0,
  credentials: Object.fromEntries(PRODUCTS.map((p) => [p.envPrefix, { username: 'u', password: 'p' }])),
  toolMode,
  lockedTools: new Set(['crm_settings_reset_database']),
});

async function connect(toolMode: ServerConfig['toolMode']) {
  const built = buildServer(config(toolMode));
  const [a, b] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: 'test', version: '0' });
  await Promise.all([built.server.connect(a), client.connect(b)]);
  return { built, client };
}

type Result = { isError?: boolean; content: Array<{ type: string; text: string }>; structuredContent?: { ok?: boolean } };

const LEAN_TOOLS = ['describe_tool', 'run_destructive', 'run_read', 'run_write', 'support_report', 'tool_map', 'verify_setup'];
const BUILT_INS = new Set(['tool_map', 'verify_setup', 'support_report']);

let individual: Awaited<ReturnType<typeof connect>>;
let lean: Awaited<ReturnType<typeof connect>>;
let individualTools: Awaited<ReturnType<Client['listTools']>>['tools'];

beforeAll(async () => {
  individual = await connect('individual');
  lean = await connect('lean');
  individualTools = (await individual.client.listTools()).tools;
});

afterEach(() => vi.unstubAllGlobals());

describe('lean mode surface', () => {
  it('exposes seven tools', async () => {
    const { tools } = await lean.client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(LEAN_TOOLS);
    expect(lean.built.toolCount).toBe(7);
    expect(individualTools.length).toBe(INDIVIDUAL_TOOL_COUNT);
  });

  it('keeps approval hints truthful per runner', async () => {
    const { tools } = await lean.client.listTools();
    const by = Object.fromEntries(tools.map((t) => [t.name, t.annotations]));
    expect(by.run_read).toMatchObject({ readOnlyHint: true, destructiveHint: false });
    expect(by.run_write).toMatchObject({ readOnlyHint: false, destructiveHint: false });
    expect(by.run_destructive).toMatchObject({ readOnlyHint: false, destructiveHint: true });
  });

  it('shrinks the tools/list payload to under 1% of individual mode', async () => {
    const leanSize = JSON.stringify((await lean.client.listTools()).tools).length;
    const fullSize = JSON.stringify(individualTools).length;
    console.log(`tools/list payload: individual ${fullSize} bytes (${individualTools.length} tools), lean ${leanSize} bytes (7 tools)`);
    expect(leanSize).toBeLessThan(fullSize / 100);
  });

  it('describes every individual-mode tool and names the runner its annotations call for', async () => {
    for (const t of individualTools) {
      if (BUILT_INS.has(t.name)) continue;
      const res = (await lean.client.callTool({ name: 'describe_tool', arguments: { tool: t.name } })) as Result;
      expect(res.isError, `${t.name}: ${res.content[0]?.text}`).toBeUndefined();
      const runner = t.annotations?.destructiveHint ? 'run_destructive' : t.annotations?.readOnlyHint ? 'run_read' : 'run_write';
      expect(res.content[0].text, t.name).toContain(`Run with: ${runner} {"tool": "${t.name}"`);
    }
  });

  it('runs every generated operation through its runner to the same endpoint', async () => {
    let lastUrl = '';
    let lastMethod = '';
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      lastUrl = String(url);
      lastMethod = init?.method ?? 'GET';
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } });
    });
    const byName = new Map(individualTools.map((t) => [t.name, t]));
    let ran = 0;
    for (const product of PRODUCTS) {
      for (const spec of product.tools) {
        const names = individualNamesFor(spec);
        for (const [action, def] of Object.entries(spec.actions)) {
          const name = names[action];
          const tool = byName.get(name)!;
          const runner = tool.annotations?.destructiveHint ? 'run_destructive' : tool.annotations?.readOnlyHint ? 'run_read' : 'run_write';
          const placeholders = [...def.path.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
          const args: Record<string, unknown> = Object.fromEntries(placeholders.map((p, i) => [p, 11 + i]));
          if (def.destructive) args.confirm = true;
          if (def.requiredBody) args.body = Object.fromEntries(def.requiredBody.map((k) => [k, {}]));
          if (def.readback) continue; // read-guarded writes need scripted responses; covered in readback.test.ts
          lastUrl = '';
          const res = (await lean.client.callTool({ name: runner, arguments: { tool: name, args } })) as Result;
          if (name === 'crm_settings_reset_database') {
            expect(res.content[0].text).toContain('locked');
            expect(lastUrl).toBe('');
            continue;
          }
          expect(res.isError, `${name}: ${res.content[0]?.text}`).toBeUndefined();
          let path = def.path;
          placeholders.forEach((p, i) => (path = path.replace(`{${p}}`, String(11 + i))));
          const expected = def.siteRoot ? path.split('?')[0] : `/wp-json/${product.namespace}${path}`;
          expect(new URL(lastUrl).pathname, name).toBe(expected);
          // Merge-capable updates read back after writing, so the last call
          // may be the verifying GET; anything else ends on its own method.
          if (lastMethod !== 'GET') expect(lastMethod, name).toBe(def.method);
          ran++;
        }
      }
    }
    expect(ran).toBeGreaterThan(1900);
  }, 120_000);
});

describe('lean runners refuse before any HTTP', () => {
  const noFetch = () => {
    const spy = vi.fn(async () => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', spy);
    return spy;
  };
  const call = (name: string, args: Record<string, unknown>) =>
    lean.client.callTool({ name, arguments: args }) as Promise<Result>;

  it('the wrong runner for the operation class', async () => {
    const spy = noFetch();
    const res = await call('run_read', { tool: 'crm_contacts_create', args: { body: { email: 'a@b.c' } } });
    expect(res.isError).toBe(true);
    expect(res.content[0].text).toContain('call it with run_write');
    const res2 = await call('run_write', { tool: 'cart_orders_refund', args: { order_id: 1, confirm: true } });
    expect(res2.content[0].text).toContain('run_destructive');
    expect(spy).not.toHaveBeenCalled();
  });

  it('a destructive operation without confirm (explains, sends nothing)', async () => {
    const spy = noFetch();
    const res = await call('run_destructive', { tool: 'crm_contacts_delete_contact', args: { id: 5 } });
    expect(res.content[0].text).toMatch(/confirm/i);
    expect(spy).not.toHaveBeenCalled();
  });

  it('unknown operations, unknown parameters and invalid values', async () => {
    const spy = noFetch();
    expect((await call('run_read', { tool: 'crm_nope', args: {} })).content[0].text).toContain('Unknown operation');
    const bad = await call('run_read', { tool: 'crm_contacts_get', args: { id: 1, email: 'x' } });
    expect(bad.content[0].text).toContain('has no parameter email');
    const invalid = await call('run_read', { tool: 'crm_contacts_list', args: { per_page: 'lots' } });
    expect(invalid.content[0].text).toContain('Invalid arguments');
    expect(spy).not.toHaveBeenCalled();
  });

  it('describe_tool returns a JSON schema with the required path parameter', async () => {
    const res = await call('describe_tool', { tool: 'crm_contacts_get' });
    const schema = JSON.parse(res.content[0].text.split('Input schema (args): ')[1]);
    expect(schema.required).toContain('id');
    expect(schema.properties.detail.enum).toEqual(['summary', 'full']);
  });

  it('hand-written extras run too (wp_media_list through run_read)', async () => {
    vi.stubGlobal('fetch', async () => new Response('[]', { status: 200, headers: { 'content-type': 'application/json', 'x-wp-total': '0' } }));
    const res = await call('run_read', { tool: 'wp_media_list', args: {} });
    expect(res.isError, res.content[0]?.text).toBeUndefined();
  });
});
