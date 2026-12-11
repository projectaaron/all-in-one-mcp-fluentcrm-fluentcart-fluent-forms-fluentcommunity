/** The coverage guarantee: every endpoint documented in
 *  docs/api-reference/<product>/endpoints.json is reachable through exactly
 *  one tool action, and the surface stays within its design constraints. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCKED_TOOLS } from '../src/core/config.js';
import { annotationsFor } from '../src/core/tool-factory.js';
import { PRODUCTS } from '../src/products/index.js';

interface Inventory {
  count: number;
  endpoints: Array<{ group: string; slug: string; method: string; path: string }>;
}

for (const product of PRODUCTS) {
  describe(`${product.key} coverage`, () => {
    const inventory = JSON.parse(
      readFileSync(new URL(`../docs/api-reference/${product.key}/endpoints.json`, import.meta.url), 'utf8')
    ) as Inventory;

    it('maps every documented endpoint to exactly one tool action', () => {
      const mapped = new Map<string, string>();
      for (const spec of product.tools) {
        for (const [action, def] of Object.entries(spec.actions)) {
          expect(mapped.has(def.op), `duplicate mapping for ${def.op}`).toBe(false);
          mapped.set(def.op, `${spec.name}.${action}`);
        }
      }
      const missing = inventory.endpoints.filter((e) => !mapped.has(`${e.group}/${e.slug}`));
      expect(missing.map((e) => `${e.group}/${e.slug}`), 'endpoints not reachable through any tool').toEqual([]);
      expect(mapped.size, 'stale actions mapping endpoints that no longer exist').toBe(inventory.count);
    });

    it('action methods and paths match the documented inventory', () => {
      const byOp = new Map(inventory.endpoints.map((e) => [`${e.group}/${e.slug}`, e]));
      for (const spec of product.tools) {
        for (const [action, def] of Object.entries(spec.actions)) {
          // An action whose op has been dropped upstream must fail by name —
          // without this guard the lookup below null-derefs and reports
          // "Cannot read properties of undefined", which says nothing about
          // which tool is now pointing at a route that no longer exists.
          const doc = byOp.get(def.op);
          expect(doc, `${spec.name}.${action} maps ${def.op}, absent from the documented inventory`).toBeDefined();
          expect(`${def.method} ${def.path}`, `${spec.name}.${action}`).toBe(`${doc!.method} ${doc!.path}`);
        }
      }
    });

    it('read-only tools contain no writes and no destructive actions', () => {
      for (const spec of product.tools) {
        const annotations = annotationsFor(spec);
        if (annotations.readOnlyHint) {
          for (const [action, def] of Object.entries(spec.actions)) {
            expect(def.method, `${spec.name}.${action}`).toMatch(/^(GET|HEAD)$/);
            expect(def.destructive, `${spec.name}.${action}`).toBe(false);
          }
        }
      }
    });

    it('every DELETE-method action is destructive (confirm-gated)', () => {
      for (const spec of product.tools) {
        for (const [action, def] of Object.entries(spec.actions)) {
          if (def.method === 'DELETE') expect(def.destructive, `${spec.name}.${action}`).toBe(true);
        }
      }
    });
  });
}

describe('overall surface', () => {
  // The budget exists to keep the tool_map overview scannable in one read
  // (TOOL_DESIGN principle 2), and what threatens that is a product sprawling
  // into dozens of thin areas — not the number of products installed. A fixed
  // global ceiling conflated the two: it was hit exactly at four products, so
  // a fifth would have failed even though every product was well consolidated,
  // and a site only ever sees areas for the products it has configured. The
  // per-product cap is therefore the real discipline (FluentCart fits 381
  // endpoints into 22 areas; FluentCommunity 274 into 8), with a global floor
  // against accidental collapse and a loose absolute ceiling as a smoke alarm.
  it('keeps each product consolidated (<= 25 areas) and the surface sane', () => {
    for (const p of PRODUCTS) {
      expect(p.tools.length, `${p.key} areas`).toBeGreaterThanOrEqual(1);
      expect(p.tools.length, `${p.key} areas — consolidate before adding more`).toBeLessThanOrEqual(25);
    }
    const total = PRODUCTS.reduce((n, p) => n + p.tools.length, 0) + 1;
    expect(total).toBeGreaterThanOrEqual(30);
    // Smoke alarm only (see above): 101 areas at eight products, each well under the per-product cap.
    expect(total).toBeLessThanOrEqual(120);
  });

  it('tool names carry their product prefix and one-sentence descriptions', () => {
    for (const product of PRODUCTS) {
      for (const spec of product.tools) {
        expect(spec.name.startsWith(`${product.toolPrefix}_`), spec.name).toBe(true);
        expect(spec.description.length, spec.name).toBeGreaterThan(20);
        expect(spec.description.trim().endsWith('.'), `${spec.name} description should be a sentence`).toBe(true);
      }
    }
  });

  it('critical destructive endpoints are gated', () => {
    const find = (toolName: string, action: string) => {
      for (const p of PRODUCTS) {
        const t = p.tools.find((t) => t.name === toolName);
        if (t?.actions[action]) return t.actions[action];
      }
      throw new Error(`${toolName}.${action} not found`);
    };
    expect(find('crm_settings', 'reset_database').destructive).toBe(true);
    expect(find('cart_orders', 'refund_order').destructive).toBe(true);
    expect(find('cart_orders', 'delete_order').destructive).toBe(true);
    expect(find('crm_contacts', 'delete_contacts').destructive).toBe(true);
    expect(find('cart_licensing', 'regenerate_license_key').destructive).toBe(true);
  });

  it('FluentBooking FluentCart payment routes are covered, gated and guarded', () => {
    const booking = PRODUCTS.find((p) => p.key === 'fluentbooking')!;
    const actions = booking.tools.find((t) => t.name === 'booking_payments')!.actions;
    // Found by the live drift check: in the free plugin, absent from the official docs.
    expect(actions.save_event_cart_settings).toMatchObject({ method: 'POST', path: '/calendars/{id}/events/{event_id}/cart-settings', destructive: true, requiredBody: ['settings'] });
    expect(actions.create_cart_product).toMatchObject({ method: 'POST', path: '/integrations/create/cart-product', destructive: true, requiredBody: ['title', 'price'] });
    expect(actions.list_cart_products).toMatchObject({ method: 'GET', path: '/integrations/options/cart-products', destructive: false });
  });

  it('FluentPlayer credential, code, migration and permanent-delete operations are gated', () => {
    const player = PRODUCTS.find((p) => p.key === 'fluentplayer')!;
    const def = (tool: string, action: string) => {
      const d = player.tools.find((t) => t.name === tool)?.actions[action];
      if (!d) throw new Error(`${tool}.${action} not found`);
      return d;
    };
    for (const [tool, action] of [
      ['player_settings', 'reset_settings'],
      ['player_settings', 'save_integration_settings'],
      ['player_settings', 'save_email_provider'],
      ['player_admin', 'toggle_mcp'],
      ['player_admin', 'install_mcp_adapter'],
      ['player_admin', 'save_license'],
      ['player_migration', 'migrate_media'],
      ['player_migration', 'rewrite_content'],
      ['player_migration', 'reset_migration'],
      ['player_media', 'force_delete_media'],
      ['player_media', 'bulk_action_media'],
      ['player_playlists', 'force_delete_playlist'],
      ['player_hosting', 'generate_mux_signing_key'],
      ['player_hosting', 'reset_mux_live_stream_key'],
      ['player_hosting', 'delete_mux_asset'],
    ] as const) {
      expect(def(tool, action).destructive, `${tool}.${action}`).toBe(true);
    }
    // Reads and ordinary authoring stay ungated.
    expect(def('player_media', 'list_media').destructive).toBe(false);
    expect(def('player_media', 'update_media').destructive).toBe(false);
    expect(def('player_analytics', 'get_item_performance_over_time')).toMatchObject({
      method: 'GET', path: '/analytics/performance-over-time/{scope}/{id}', destructive: false,
    });
    expect(DEFAULT_LOCKED_TOOLS).toContain('player_admin_install_mcp_adapter');
  });

  it('FluentAffiliate writes that would clear or disable on a missing key require it', () => {
    const affiliate = PRODUCTS.find((p) => p.key === 'fluentaffiliate')!;
    const required = (tool: string, action: string) => affiliate.tools.find((t) => t.name === tool)?.actions[action]?.requiredBody;
    for (const [tool, action, keys] of [
      ['affiliate_affiliates', 'update_affiliate_crm_tags', ['tag_ids']], // a sync: no key = every tag removed
      ['affiliate_affiliates', 'update_affiliate_crm_lists', ['list_ids']],
      ['affiliate_settings', 'update_feature', ['is_enabled']], // missing = saved as "no"
      ['affiliate_settings', 'update_integration_status', ['integration', 'is_enabled']],
      ['affiliate_settings', 'save_integration_config', ['integration', 'config']],
      ['affiliate_settings', 'save_referral_config', ['referral_config']], // replaces program-wide rates
      ['affiliate_settings', 'update_email_config', ['settings']], // replaces the email settings
      ['affiliate_payouts', 'process_payout', ['config']],
      ['affiliate_admin', 'start_migration', ['migrator']], // would default to AffiliateWP
      ['affiliate_admin', 'wipe_data', ['confirmation']],
    ] as const) {
      expect(required(tool, action), `${tool}.${action}`).toEqual(keys);
    }
  });

  it('FluentAffiliate money, privilege, code and data operations are gated', () => {
    const affiliate = PRODUCTS.find((p) => p.key === 'fluentaffiliate')!;
    const gated = (tool: string, action: string) => {
      const def = affiliate.tools.find((t) => t.name === tool)?.actions[action];
      if (!def) throw new Error(`${tool}.${action} not found`);
      return def.destructive;
    };
    // Money: payouts, transaction state, PayPal, commissions, program-wide rates.
    for (const [tool, action] of [
      ['affiliate_payouts', 'process_payout'],
      ['affiliate_payouts', 'update_payout_transaction_status'],
      ['affiliate_payouts', 'bulk_update_payout_transactions'],
      ['affiliate_payouts', 'delete_payout_transaction'],
      ['affiliate_payouts', 'paypal_send_payout'],
      ['affiliate_payouts', 'paypal_batch_payout'],
      ['affiliate_payouts', 'paypal_sync_payout'],
      ['affiliate_payouts', 'paypal_mark_not_sent'],
      ['affiliate_referrals', 'create_referral'],
      ['affiliate_referrals', 'update_referral'],
      ['affiliate_referrals', 'delete_referral'],
      ['affiliate_settings', 'save_referral_config'],
      // Privilege, credentials, code and data.
      ['affiliate_admin', 'add_manager'],
      ['affiliate_admin', 'activate_license'],
      ['affiliate_admin', 'save_paypal_payout_settings'],
      ['affiliate_admin', 'issue_connected_site'],
      ['affiliate_admin', 'install_addons'],
      ['affiliate_admin', 'install_mcp_toolkit'],
      ['affiliate_admin', 'save_mcp_settings'],
      ['affiliate_admin', 'start_migration'],
      ['affiliate_admin', 'wipe_data'],
      ['affiliate_affiliates', 'delete_affiliate'],
    ] as const) {
      expect(gated(tool, action), `${tool}.${action}`).toBe(true);
    }
    // Reads, the payout dry check and the dashboard never gate.
    expect(gated('affiliate_payouts', 'validate_payout_config')).toBe(false);
    expect(gated('affiliate_payouts', 'get_payout')).toBe(false);
    for (const def of Object.values(affiliate.tools.find((t) => t.name === 'affiliate_reports')!.actions)) {
      expect(def.method).toBe('GET');
      expect(def.destructive).toBe(false);
    }
  });
});
