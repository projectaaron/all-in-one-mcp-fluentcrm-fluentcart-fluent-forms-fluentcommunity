/** Lean mode (FLUENT_TOOL_MODE=lean): the whole surface through a handful of
 *  tools instead of ~2,000. Every operation is still built exactly as in
 *  individual mode (same names, schemas, gates, locks, handlers): it is
 *  registered on a capturing server instead of the MCP server, and reached
 *  through three runners split by class so client approval hints stay true:
 *
 *    tool_map         find the operation (unchanged)
 *    describe_tool    one operation's description and JSON input schema
 *    run_read         run a read-only operation       (readOnlyHint: true)
 *    run_write        run a non-destructive write
 *    run_destructive  run a confirm-gated operation  (destructiveHint: true)
 *
 *  A client that auto-approves reads can still do so; writes and destructive
 *  operations keep their own approval prompt. Arguments are validated against
 *  the operation's own schema before its handler runs. */

import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

type Handler = (args: Record<string, unknown>, extra?: unknown) => unknown;

export type OperationClass = 'read' | 'write' | 'destructive';

export interface CapturedTool {
  name: string;
  description: string;
  inputShape: Record<string, z.ZodTypeAny>;
  annotations: { readOnlyHint?: boolean; destructiveHint?: boolean; [k: string]: unknown };
  handler: Handler;
}

/** A stand-in for McpServer that records registrations instead of exposing
 *  them. Only registerTool is used by the tool builders. */
export function createCapture(): { server: McpServer; tools: Map<string, CapturedTool> } {
  const tools = new Map<string, CapturedTool>();
  const server = {
    registerTool(
      name: string,
      config: { description?: string; inputSchema?: Record<string, z.ZodTypeAny>; annotations?: CapturedTool['annotations'] },
      handler: Handler
    ) {
      if (tools.has(name)) throw new Error(`lean capture: duplicate tool ${name}`);
      tools.set(name, {
        name,
        description: config.description ?? '',
        inputShape: config.inputSchema ?? {},
        annotations: config.annotations ?? {},
        handler,
      });
      return undefined;
    },
  } as unknown as McpServer;
  return { server, tools };
}

export function classOf(t: CapturedTool): OperationClass {
  if (t.annotations.destructiveHint === true) return 'destructive';
  if (t.annotations.readOnlyHint === true) return 'read';
  return 'write';
}

const RUNNER: Record<OperationClass, string> = { read: 'run_read', write: 'run_write', destructive: 'run_destructive' };

const text = (t: string, isError = false) => ({ content: [{ type: 'text' as const, text: t }], ...(isError ? { isError: true } : {}) });

function unknownTool(name: string) {
  return text(
    `Unknown operation "${name}". Find the exact name with tool_map {"search": "<keyword>"} or tool_map {"area": "<area>"}, then call describe_tool.`,
    true
  );
}

const SCHEMA_CACHE = new WeakMap<CapturedTool, unknown>();
function jsonSchemaOf(t: CapturedTool) {
  let s = SCHEMA_CACHE.get(t);
  if (!s) {
    s = zodToJsonSchema(z.object(t.inputShape), { $refStrategy: 'none' });
    delete (s as Record<string, unknown>).$schema;
    SCHEMA_CACHE.set(t, s);
  }
  return s;
}

/** Validate and run one captured operation through the runner for its class. */
export async function runCaptured(
  tools: Map<string, CapturedTool>,
  runner: OperationClass,
  name: string,
  args: Record<string, unknown> | undefined,
  extra?: unknown
) {
  const t = tools.get(name);
  if (!t) return unknownTool(name);
  const cls = classOf(t);
  if (cls !== runner) {
    return text(`${name} is a ${cls} operation — call it with ${RUNNER[cls]}, not ${RUNNER[runner]}. Nothing was run.`, true);
  }
  const input = args ?? {};
  const unknown = Object.keys(input).filter((k) => !(k in t.inputShape));
  if (unknown.length) {
    return text(
      `${name} has no parameter${unknown.length > 1 ? 's' : ''} ${unknown.join(', ')}. Its parameters: ${Object.keys(t.inputShape).join(', ') || 'none'} ` +
        `(path parameters go at the top level of args; request fields go in args.body, filters in args.query). Nothing was run.`,
      true
    );
  }
  const parsed = z.object(t.inputShape).safeParse(input);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join('.') || '(args)'}: ${i.message}`).join('; ');
    return text(`Invalid arguments for ${name}: ${issues}. describe_tool {"tool": "${name}"} shows the schema. Nothing was run.`, true);
  }
  return t.handler(parsed.data as Record<string, unknown>, extra);
}

const TOOL_FIELD = z.string().describe('Exact operation name from tool_map, e.g. "crm_contacts_list"');
const ARGS_FIELD = z
  .record(z.unknown())
  .optional()
  .describe('The operation\'s arguments as describe_tool shows them, e.g. {"id": 12, "detail": "full"} or {"body": {...}, "confirm": true}');

/** Register describe_tool and the three runners. Returns their names. */
export function registerLeanTools(server: McpServer, tools: Map<string, CapturedTool>): string[] {
  server.registerTool(
    'describe_tool',
    {
      description:
        'Show one operation: what it does, which runner calls it (run_read, run_write or run_destructive) and its JSON input schema. Find names with tool_map first.',
      inputSchema: { tool: TOOL_FIELD },
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    },
    async (args: { tool: string }) => {
      const t = tools.get(args.tool.trim());
      if (!t) return unknownTool(args.tool);
      const cls = classOf(t);
      return text(
        [
          `${t.name} — ${t.description}`,
          `Run with: ${RUNNER[cls]} {"tool": "${t.name}", "args": {…}}`,
          `Input schema (args): ${JSON.stringify(jsonSchemaOf(t))}`,
        ].join('\n')
      );
    }
  );

  const runners: Array<[OperationClass, string, Record<string, unknown>]> = [
    [
      'read',
      'Run a read-only operation by name (lists, gets, reports, searches). Nothing on the site changes.',
      { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    ],
    [
      'write',
      'Run an operation that creates or changes data but is not hard to undo (create, update, add, tag…). Writes accept dry_run:true to preview.',
      { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    ],
    [
      'destructive',
      'Run a hard-to-undo operation (delete, refund, send to an audience, install, credentials…). It refuses without args.confirm:true and explains what would happen; locked operations always refuse.',
      { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: true },
    ],
  ];
  for (const [cls, description, annotations] of runners) {
    server.registerTool(
      RUNNER[cls],
      {
        description: `${description} Get the name from tool_map and the arguments from describe_tool.`,
        inputSchema: { tool: TOOL_FIELD, args: ARGS_FIELD },
        annotations,
      },
      (async (args: { tool: string; args?: Record<string, unknown> }, extra: unknown) =>
        runCaptured(tools, cls, args.tool.trim(), args.args, extra)) as Parameters<McpServer['registerTool']>[2]
    );
  }
  return ['describe_tool', ...Object.values(RUNNER)];
}
