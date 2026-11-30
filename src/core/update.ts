/** Update notice. No install path updates itself (a .mcpb is re-installed
 *  by hand, a config-file install is rebuilt, a remote server is
 *  redeployed), so the server asks GitHub for the latest release tag and
 *  says so in verify_setup, support_report and the tool_map overview when a
 *  newer version exists.
 *
 *  The request carries nothing about the site or the user: one GET to the
 *  public releases API with the server version as User-Agent. It is cached
 *  for a day, gives up after three seconds, and every failure is silent —
 *  an update notice must never break or slow a real tool call.
 *  FLUENT_UPDATE_CHECK=off turns it off. */

import { SERVER_VERSION } from '../version.js';
import type { FetchLike } from './http.js';
import type { Transport } from './support.js';

export const LATEST_RELEASE_URL =
  'https://api.github.com/repos/projectaaron/all-in-one-mcp-fluentcrm-fluentcart-fluent-forms-fluentcommunity/releases/latest';
export const DOWNLOAD_URL = 'https://upfluent.io/all-in-one-mcp-for-fluent-suite/';

const CACHE_MS = 24 * 60 * 60 * 1000;
/** A failed lookup is retried sooner, but not on every call. */
const RETRY_MS = 60 * 60 * 1000;
const TIMEOUT_MS = 3000;

export interface UpdateStatus {
  current: string;
  /** Latest released version; absent when the check is off or failed. */
  latest?: string;
  update_available: boolean;
}

export type UpdateChecker = () => Promise<UpdateStatus>;

/** Shared across servers: the remote transports build one per request. */
export interface UpdateCache {
  at?: number;
  latest?: string;
  pending?: Promise<string | undefined>;
}
const SHARED_CACHE: UpdateCache = {};

const parse = (v: string): number[] | undefined => {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(v.trim());
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : undefined;
};

/** True when `latest` is a higher x.y.z than `current`. Anything that is
 *  not a plain release version (pre-releases, malformed tags) is never newer. */
export function isNewer(latest: string, current: string): boolean {
  const a = parse(latest);
  const b = parse(current);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}

async function fetchLatest(fetchImpl: FetchLike, current: string): Promise<string | undefined> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetchImpl(LATEST_RELEASE_URL, {
      method: 'GET',
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': `fluentmcp/${current}` },
      signal: controller.signal,
    });
    if (!res.ok) return undefined;
    const tag = ((await res.json()) as { tag_name?: unknown } | null)?.tag_name;
    return typeof tag === 'string' && parse(tag) ? tag.trim().replace(/^v/, '') : undefined;
  } catch {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}

export function createUpdateChecker(options: {
  enabled: boolean;
  current?: string;
  fetchImpl?: FetchLike;
  now?: () => number;
  cache?: UpdateCache;
}): UpdateChecker {
  const current = options.current ?? SERVER_VERSION;
  const fetchImpl = options.fetchImpl ?? ((url, init) => fetch(url, init));
  const now = options.now ?? Date.now;
  const cache = options.cache ?? SHARED_CACHE;

  return async () => {
    if (!options.enabled) return { current, update_available: false };
    const age = cache.at === undefined ? Infinity : now() - cache.at;
    if (age >= (cache.latest ? CACHE_MS : RETRY_MS)) {
      cache.pending ??= fetchLatest(fetchImpl, current).then((latest) => {
        cache.at = now();
        cache.latest = latest;
        cache.pending = undefined;
        return latest;
      });
      await cache.pending;
    }
    const latest = cache.latest;
    return { current, ...(latest ? { latest } : {}), update_available: latest ? isNewer(latest, current) : false };
  };
}

/** One line for the assistant to pass on, or undefined when up to date. */
export function updateNotice(status: UpdateStatus, transport: Transport = 'unknown'): string | undefined {
  if (!status.update_available || !status.latest) return undefined;
  const how =
    transport === 'remote-http' || transport === 'cloudflare-worker'
      ? 'Whoever hosts this server redeploys it from the new version.'
      : transport === 'stdio'
        ? 'Install the new .mcpb in Claude Desktop (Settings → Extensions), or rebuild a config-file install from the new source.'
        : 'Install the new version the same way this one was installed.';
  return `⬆️ Update available: All-In-One MCP for Fluent Suite ${status.latest} (this server runs ${status.current}). Updates are not automatic — tell the user. ${how} Download: ${DOWNLOAD_URL}`;
}
