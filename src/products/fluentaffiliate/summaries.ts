/** Summary-mode projections per tool: fields kept on each record when
 *  detail:"summary" (the default). Unlisted tools fall back to generic
 *  pruning (long strings truncated). `id` is always preserved, and fields a
 *  record doesn't carry are simply skipped. FluentAffiliate publishes no
 *  response schemas, so these are the columns of its own tables (affiliates,
 *  referrals, payouts, visits) and the keys its portal returns. Affiliate
 *  groups and creatives are stored as generic meta rows, so they have no
 *  entry and fall back to generic pruning. */
export const SUMMARY_FIELDS: Record<string, string[]> = {
  affiliate_affiliates: ['id', 'user_id', 'status', 'rate_type', 'rate', 'group_id', 'payment_email', 'total_earnings', 'unpaid_earnings', 'referrals', 'visits', 'created_at'],
  affiliate_referrals: ['id', 'affiliate_id', 'type', 'status', 'amount', 'order_total', 'currency', 'provider', 'provider_id', 'payout_id', 'description', 'created_at'],
  affiliate_payouts: ['id', 'title', 'status', 'total_amount', 'payout_method', 'currency', 'created_by', 'created_at'],
  affiliate_portal: ['id', 'type', 'status', 'amount', 'description', 'url', 'referrer', 'utm_campaign', 'utm_source', 'utm_medium', 'human_date', 'hold_until', 'created_at'],
};
