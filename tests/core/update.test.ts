/** The update notice: version comparison, caching, silent failure, the
 *  opt-out, and the line verify_setup shows. */
import { describe, expect, it } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { loadConfig } from '../../src/core/config.js';
import { buildSupportReport, DiagnosticsLog } from '../../src/core/support.js';
import { registerToolMapTool } from '../../src/core/tool-map.js';
import { createUpdateChecker, isNewer, LATEST_RELEASE_URL, updateNotice, DOWNLOAD_URL } from '../../src/core/update.js';
import { registerVerifySetup } from '../../src/core/verify.js';
import { mockFetch } from '../helpers.js';

const release = (tag: string) => ({ status: 200, body: { tag_name: tag } });

describe('isNewer', () => {
  it('compares x.y.z numerically', () => {
    expect(isNewer('1.10.0', '1.9.3')).toBe(true);
    expect(isNewer('v2.0.0', '1.99.99')).toBe(true);
    expect(isNewer('1.7.0', '1.7.0')).toBe(false);
    expect(isNewer('1.6.9', '1.7.0')).toBe(false);
  });

  it('never treats a pre-release or malformed tag as newer', () => {
    expect(isNewer('2.0.0-beta.1', '1.7.0')).toBe(false);
    expect(isNewer('latest', '1.7.0')).toBe(false);
  });
});

describe('createUpdateChecker', () => {
  it('reports a newer release and sends nothing but the version', async () => {
    const { calls, fetchImpl } = mockFetch([release('v1.8.0')]);
    const status = await createUpdateChecker({ enabled: true, current: '1.7.0', fetchImpl, cache: {} })();
    expect(status).toEqual({ current: '1.7.0', latest: '1.8.0', update_available: true });
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe(LATEST_RELEASE_URL);
    expect(calls[0].method).toBe('GET');
    expect(calls[0].headers).toEqual({ Accept: 'application/vnd.github+json', 'User-Agent': 'fluentmcp/1.7.0' });
    expect(calls[0].body).toBeUndefined();
  });

  it('is quiet when the server is current', async () => {
    const { fetchImpl } = mockFetch([release('v1.7.0')]);
    const status = await createUpdateChecker({ enabled: true, current: '1.7.0', fetchImpl, cache: {} })();
    expect(status).toEqual({ current: '1.7.0', latest: '1.7.0', update_available: false });
    expect(updateNotice(status, 'stdio')).toBeUndefined();
  });

  it('asks once a day, and shares the answer between servers', async () => {
    let clock = 0;
    const cache = {};
    const { calls, fetchImpl } = mockFetch([release('v1.8.0'), release('v1.9.0')]);
    const make = () => createUpdateChecker({ enabled: true, current: '1.7.0', fetchImpl, now: () => clock, cache });
    await make()();
    clock = 23 * 60 * 60 * 1000;
    expect((await make()()).latest).toBe('1.8.0');
    expect(calls).toHaveLength(1);
    clock = 25 * 60 * 60 * 1000;
    expect((await make()()).latest).toBe('1.9.0');
    expect(calls).toHaveLength(2);
  });

  it('makes one request for concurrent callers', async () => {
    const { calls, fetchImpl } = mockFetch([release('v1.8.0')]);
    const check = createUpdateChecker({ enabled: true, current: '1.7.0', fetchImpl, cache: {} });
    await Promise.all([check(), check(), check()]);
    expect(calls).toHaveLength(1);
  });

  it('fails silently, and retries after an hour rather than on every call', async () => {
    let clock = 0;
    const { calls, fetchImpl } = mockFetch([{ status: 403, body: { message: 'rate limit' } }, release('v1.8.0')]);
    const check = createUpdateChecker({ enabled: true, current: '1.7.0', fetchImpl, now: () => clock, cache: {} });
    expect(await check()).toEqual({ current: '1.7.0', update_available: false });
    clock = 30 * 60 * 1000;
    await check();
    expect(calls).toHaveLength(1);
    clock = 61 * 60 * 1000;
    expect((await check()).update_available).toBe(true);
  });

  it('survives a network error and a response that is not a release', async () => {
    const boom = createUpdateChecker({
      enabled: true,
      current: '1.7.0',
      fetchImpl: async () => {
        throw new Error('offline');
      },
      cache: {},
    });
    expect(await boom()).toEqual({ current: '1.7.0', update_available: false });
    const { fetchImpl } = mockFetch([{ status: 200, body: '<html>' }]);
    expect(await createUpdateChecker({ enabled: true, current: '1.7.0', fetchImpl, cache: {} })()).toEqual({
      current: '1.7.0',
      update_available: false,
    });
  });

  it('makes no request when turned off', async () => {
    const { calls, fetchImpl } = mockFetch([release('v9.0.0')]);
    expect(await createUpdateChecker({ enabled: false, current: '1.7.0', fetchImpl, cache: {} })()).toEqual({
      current: '1.7.0',
      update_available: false,
    });
    expect(calls).toHaveLength(0);
  });
});

describe('FLUENT_UPDATE_CHECK', () => {
  it('is on by default and off for off/false/0/no', () => {
    expect(loadConfig([], {}).updateCheck).toBe(true);
    expect(loadConfig([], { FLUENT_UPDATE_CHECK: 'on' }).updateCheck).toBe(true);
    for (const v of ['off', 'OFF', ' false ', '0', 'no']) expect(loadConfig([], { FLUENT_UPDATE_CHECK: v }).updateCheck).toBe(false);
  });
});

describe('where the notice shows', () => {
  const status = { current: '1.7.0', latest: '1.8.0', update_available: true };

  it('says how to update for each way of running the server', () => {
    expect(updateNotice(status, 'stdio')).toContain('.mcpb');
    expect(updateNotice(status, 'cloudflare-worker')).toContain('redeploys');
    expect(updateNotice(status, 'remote-http')).toContain('redeploys');
    for (const t of ['stdio', 'remote-http', 'cloudflare-worker', 'unknown'] as const) {
      const line = updateNotice(status, t)!;
      expect(line).toContain('1.8.0');
      expect(line).toContain('1.7.0');
      expect(line).toContain(DOWNLOAD_URL);
    }
  });

  async function connect(server: McpServer) {
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    const client = new Client({ name: 'probe', version: '0.0.0' });
    await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
    return client;
  }

  it('verify_setup adds the line and a structured update block', async () => {
    const server = new McpServer({ name: 'test', version: '0.0.0' });
    registerVerifySetup(server, [], loadConfig([], {}), { check: async () => status, transport: 'stdio' });
    const client = await connect(server);
    const res = (await client.callTool({ name: 'verify_setup', arguments: {} })) as {
      structuredContent: { update?: unknown };
      content: Array<{ text: string }>;
    };
    await client.close();
    expect(res.content[0].text).toContain('⬆️ Update available');
    expect(res.structuredContent.update).toEqual(status);
  });

  it('verify_setup stays as it was when the server is current', async () => {
    const current = { current: '1.7.0', latest: '1.7.0', update_available: false };
    const server = new McpServer({ name: 'test', version: '0.0.0' });
    registerVerifySetup(server, [], loadConfig([], {}), { check: async () => current, transport: 'stdio' });
    const client = await connect(server);
    const res = (await client.callTool({ name: 'verify_setup', arguments: {} })) as {
      structuredContent: { update?: unknown };
      content: Array<{ text: string }>;
    };
    await client.close();
    expect(res.content[0].text).not.toContain('Update available');
    expect(res.structuredContent.update).toEqual(current);
  });

  it('tool_map puts the line above the overview only', async () => {
    const server = new McpServer({ name: 'test', version: '0.0.0' });
    registerToolMapTool(server, [], async () => updateNotice(status, 'stdio'));
    const client = await connect(server);
    const text = async (args: Record<string, string>) =>
      ((await client.callTool({ name: 'tool_map', arguments: args })) as { content: Array<{ text: string }> }).content[0].text;
    expect((await text({})).startsWith('⬆️ Update available')).toBe(true);
    expect(await text({ search: 'refund' })).not.toContain('Update available');
    await client.close();
  });

  it('support_report names the latest release next to the version', async () => {
    const config = loadConfig([], {});
    const ctx = { transport: 'stdio' as const, toolCount: 1, diagnostics: new DiagnosticsLog(), checkUpdate: async () => status };
    const probed = await buildSupportReport([], config, ctx, { probe: true, calls: 5 });
    expect(probed.markdown).toContain('(latest release: 1.8.0 — update available)');
    const offline = await buildSupportReport([], config, ctx, { probe: false, calls: 5 });
    expect(offline.markdown).not.toContain('latest release');
  });
});
