/** Env-driven configuration. Credentials never leave this module except as
 *  an Authorization header built inside the HTTP client.
 *
 *  One WordPress Application Password runs the whole server:
 *  FLUENT_API_USERNAME / FLUENT_API_PASSWORD apply to every product.
 *  Per-product overrides (<PREFIX>_API_USERNAME / <PREFIX>_API_PASSWORD)
 *  are still honored when set — useful for scoped users. */

import type { ProductCredentials } from './types.js';

export interface ServerConfig {
  siteUrl: string | undefined;
  timeoutMs: number;
  maxRetries: number;
  /** Resolved per product prefix: override creds when present, else shared. */
  credentials: Record<string, ProductCredentials | undefined>;
  /** `individual` (default): one tool per operation. `grouped`: the legacy
   *  one-tool-per-area surface with an `action` parameter — for clients that
   *  can't handle a large tool list. `lean`: the same operations behind
   *  tool_map, describe_tool and three runners split by class (src/core/lean.ts)
   *  — a few tools instead of ~2,000. Set via FLUENT_TOOL_MODE. */
  toolMode: 'individual' | 'grouped' | 'lean';
  /** Tools that refuse unconditionally — confirm:true cannot override.
   *  Canonical individual tool names; enforced in both modes. */
  lockedTools: Set<string>;
  /** Names (never values) of the FLUENT_* / <PREFIX>_* variables that were
   *  set — so support_report can show what is configured without leaking it. */
  presentEnv: string[];
  /** Anonymizer/Tor IP prefixes for crm_analytics_suspicious_contacts, from
   *  FLUENT_SUSPICIOUS_IP_PREFIXES (comma-separated). Undefined = built-in list. */
  suspiciousIpPrefixes?: string[];
  /** Ask GitHub for the latest release so verify_setup, support_report and
   *  tool_map can say when an update exists. FLUENT_UPDATE_CHECK=off disables it. */
  updateCheck: boolean;
}

/** Locked by default: operations no agent has any business executing —
 *  catastrophic (full CRM wipe, audience-wide delete), self-lockout
 *  (revoking API keys), or business-breaking with no agent use case
 *  (disconnecting checkout payments, invalidating customers' license keys).
 *  Override with FLUENT_LOCKED_TOOLS: a comma-separated list of individual
 *  tool names replaces this set; the token `default` expands to it
 *  ("default,crm_contacts_bulk_action" = these plus one more); the single
 *  value `none` disables locking entirely. */
export const DEFAULT_LOCKED_TOOLS = [
  'crm_settings_reset_database',
  'crm_contacts_delete_contacts',
  'crm_settings_delete_rest_key',
  'crm_settings_test_delete_request',
  'cart_settings_disconnect_payment_method',
  'cart_licensing_regenerate_license_key',
  'social_settings_delete_all_data',
  // Installs/activates an ARBITRARY wordpress.org plugin by slug — i.e. adds
  // and runs new code on the site. No agent has business doing that.
  'forms_utilities_install_plugin',
  'forms_utilities_activate_plugin',
  // Same reason: FluentCart's addon installers fetch and install plugin code.
  'cart_settings_install_plugin_addon',
  'cart_settings_install_payment_addon',
  // FluentBooking's settings installer: its docs don't say which plugin it
  // installs, so it is treated like the arbitrary-slug installers above.
  'booking_settings_install_plugin',
  // FluentAffiliate: the addon and MCP-toolkit installers fetch and run plugin
  // code, and the data wipe truncates every affiliate, referral, payout and
  // transaction table with no undo.
  'affiliate_admin_install_addons',
  'affiliate_admin_install_mcp_toolkit',
  'affiliate_admin_wipe_data',
  // Mints a connected-site token (a credential) for a new site.
  'affiliate_admin_issue_connected_site',
  // FluentPlayer: installs and activates the MCP Adapter plugin (plugin code).
  'player_admin_install_mcp_adapter',
  // Mints a standing REST API key — a persistent credential a compromised
  // session could hand to someone else. Create keys in wp-admin instead.
  'crm_settings_create_rest_key',
] as const;

export function parseLockedTools(raw: string | undefined): Set<string> {
  if (raw === undefined || raw.trim() === '') return new Set(DEFAULT_LOCKED_TOOLS);
  const tokens = raw.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
  // `none` disables locking only as the sole value — "default,none" or a
  // typo'd list must never silently unlock everything.
  if (tokens.length === 1 && tokens[0] === 'none') return new Set();
  const out = new Set<string>();
  for (const t of tokens) {
    if (t === 'default') for (const d of DEFAULT_LOCKED_TOOLS) out.add(d);
    else if (t !== 'none') out.add(t);
  }
  return out;
}

export interface ProductEnvStatus {
  configured: boolean;
  missing: string[];
}

const int = (v: string | undefined, fallback: number, min = 1): number => {
  const n = v ? Number.parseInt(v, 10) : NaN;
  return Number.isFinite(n) && n >= min ? n : fallback;
};

const pair = (env: NodeJS.ProcessEnv, prefix: string): ProductCredentials | undefined => {
  const username = env[`${prefix}_API_USERNAME`]?.trim();
  const password = env[`${prefix}_API_PASSWORD`]?.trim();
  return username && password ? { username, password } : undefined;
};

/** Clean up the site address people actually type or paste: add https://
 *  when the scheme is missing ("mysite.com"), drop a pasted admin/login/
 *  REST path, the query and fragment, and any user:password@ — which would
 *  otherwise end up verbatim in error text shown to the model. Anything that
 *  still isn't a URL is returned trimmed, so the connection check can say so. */
export function normalizeSiteUrl(raw: string | undefined): string | undefined {
  let v = raw?.trim();
  if (!v) return undefined;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) v = `https://${v}`;
  let url: URL;
  try {
    url = new URL(v);
  } catch {
    return v.replace(/\/+$/, '');
  }
  url.username = '';
  url.password = '';
  url.search = '';
  url.hash = '';
  url.pathname = url.pathname.replace(/\/(wp-admin|wp-login\.php|wp-json)(\/.*)?$/i, '');
  return url.toString().replace(/\/+$/, '');
}

/** Read configuration for the given env prefixes (one per product). */
function parseToolMode(raw: string | undefined): ServerConfig['toolMode'] {
  const v = raw?.trim().toLowerCase();
  return v === 'grouped' || v === 'lean' ? v : 'individual';
}

export function loadConfig(envPrefixes: string[], env: NodeJS.ProcessEnv = process.env): ServerConfig {
  const shared = pair(env, 'FLUENT');
  const credentials: Record<string, ProductCredentials | undefined> = {};
  for (const prefix of envPrefixes) {
    credentials[prefix] = pair(env, prefix) ?? shared;
  }
  return {
    siteUrl: normalizeSiteUrl(env.FLUENT_SITE_URL),
    timeoutMs: int(env.FLUENT_HTTP_TIMEOUT_MS, 30000),
    maxRetries: int(env.FLUENT_HTTP_MAX_RETRIES, 3, 0), // 0 disables retries
    credentials,
    toolMode: parseToolMode(env.FLUENT_TOOL_MODE),
    lockedTools: parseLockedTools(env.FLUENT_LOCKED_TOOLS),
    updateCheck: !['off', 'false', '0', 'no'].includes(env.FLUENT_UPDATE_CHECK?.trim().toLowerCase() ?? ''),
    ...(env.FLUENT_SUSPICIOUS_IP_PREFIXES?.trim()
      ? { suspiciousIpPrefixes: env.FLUENT_SUSPICIOUS_IP_PREFIXES.split(',').map((p) => p.trim()).filter(Boolean) }
      : {}),
    presentEnv: Object.keys(env)
      .filter((k) => (k.startsWith('FLUENT_') || envPrefixes.some((p) => k.startsWith(`${p}_`))) && env[k] !== undefined && env[k] !== '')
      .sort(),
  };
}

/** Why a product is or isn't configured — for verify_setup and startup logs. */
export function productEnvStatus(config: ServerConfig, envPrefix: string): ProductEnvStatus {
  const missing: string[] = [];
  if (!config.siteUrl) missing.push('FLUENT_SITE_URL');
  if (!config.credentials[envPrefix]) {
    missing.push(`FLUENT_API_USERNAME + FLUENT_API_PASSWORD (or ${envPrefix}_API_USERNAME + ${envPrefix}_API_PASSWORD)`);
  }
  return { configured: missing.length === 0, missing };
}
