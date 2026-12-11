/** FluentCart routes from docs/api-reference/fluentcart/supplement.json:
 *  merged into the inventory, gated where they spend quota, email customers,
 *  change money or store credentials, and the dead docs route stays out. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { TOOL_ENDPOINTS } from '../src/products/fluentcart/endpoints.gen.js';

const supp = JSON.parse(readFileSync(new URL('../docs/api-reference/fluentcart/supplement.json', import.meta.url), 'utf8'));
const inv = JSON.parse(readFileSync(new URL('../docs/api-reference/fluentcart/endpoints.json', import.meta.url), 'utf8'));
const all = Object.entries(TOOL_ENDPOINTS).flatMap(([tool, acts]) => Object.entries(acts).map(([a, d]) => ({ name: `${tool}_${a}`, ...d })));
const byOp = Object.fromEntries(all.map((d) => [d.op, d]));

describe('FluentCart supplement', () => {
  it('merges every supplement endpoint into the inventory and the tools', () => {
    for (const e of supp.endpoints) {
      expect(inv.endpoints.some((x: { group: string; slug: string }) => x.group === e.group && x.slug === e.slug), `${e.group}/${e.slug}`).toBe(true);
      expect(byOp[`${e.group}/${e.slug}`], `${e.group}/${e.slug}`).toBeDefined();
    }
  });

  it('keeps the excluded docs route out', () => {
    for (const x of supp.exclude) expect(byOp[x.op], x.op).toBeUndefined();
    expect(all.some((d) => d.path === '/shipping/classes/{id}/profile')).toBe(false);
  });

  it('gates the operations that spend quota, email customers, move money or store credentials', () => {
    for (const op of [
      'orders/resend-receipt', 'orders/resync-refund', 'orders/quote-shipment', 'orders/create-shipment',
      'orders/refresh-shipment-tracking', 'orders/update-shipment', 'orders/delete-shipment',
      'customers/mark-email-verified', 'settings/test-payment-method-connection', 'settings/enable-mcp-hub',
      'settings/save-multi-currency', 'settings/save-currency-rates', 'settings/add-s3-compatible-storage',
      'shipping/update-carrier-settings', 'shipping/run-carrier-action', 'products/bulk-review-action',
      'products/bulk-reply-to-reviews', 'coupons/create-pricing-rule', 'coupons/update-pricing-rule',
      'public-shop/submit-review', 'order-bumps/update-order-bump-status',
    ]) expect(byOp[op]?.destructive, op).toBe(true);
    for (const op of ['orders/list-shipments', 'shipping/list-carriers', 'products/list-reviews', 'coupons/list-pricing-rules'])
      expect(byOp[op]?.destructive, op).toBe(false);
  });

  it('requires the bodies the 2.3.5 controllers validate', () => {
    expect(byOp['orders/create-shipment'].requiredBody).toEqual(['items']);
    expect(byOp['products/create-review'].requiredBody).toEqual(['post_id', 'content', 'reviewer_name']);
    expect(byOp['settings/test-payment-method-connection'].requiredBody).toEqual(['method', 'mode']);
  });

  it('does not use the reserved "action" placeholder', () => {
    expect(byOp['shipping/run-carrier-action'].path).toBe('/shipping/carriers/{slug}/actions/{carrier_action}');
  });
});
