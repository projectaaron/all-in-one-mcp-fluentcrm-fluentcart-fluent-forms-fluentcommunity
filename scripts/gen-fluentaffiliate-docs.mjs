#!/usr/bin/env node
/* Generate docs/api-reference/fluentaffiliate/endpoints.json (+ overview md)
   for FluentAffiliate.

   FluentAffiliate publishes no REST reference or OpenAPI specs, so the
   inventory is captured from the live REST route index
   (`GET /wp-json/fluent-affiliate/v2`, free + Pro) and curated here: groups,
   slugs and summaries come from the free plugin's own route file
   (app/Http/Routes/api.php, FluentAffiliate 1.8.0 on WordPress.org —
   controller and method names, policies, validation rules) and from the paths
   for the Pro-only modules, whose source is not public. The table is checked
   against the live index on every run — an unmapped live route or a stale
   table entry fails the run with the routes named, the same loud-on-drift
   contract the other generators have. Limit: the index lists only the routes
   enabled on the site it is read from, so a Pro module that site does not run
   cannot appear here until a site with it is checked.

   Run: node scripts/gen-fluentaffiliate-docs.mjs [--site https://example.com]
   (defaults to FLUENT_SITE_URL; --offline skips the live check.) */
import fs from 'node:fs';

const NAMESPACE = 'fluent-affiliate/v2';

/* [method, path, group, slug, summary]. Groups follow the plugin's route
   prefixes; the tool map folds them into 8 areas. 74 operations are in the
   free plugin, 42 need FluentAffiliate Pro. */
const OPS = [
  // ---- reports (ReportPolicy)
  ['GET', '/reports/dashboard-stats', 'reports', 'get-dashboard-stats', 'GET Get Dashboard Stats'],
  ['GET', '/reports/dashboard-chart-stats', 'reports', 'get-dashboard-chart-stats', 'GET Get Dashboard Chart Stats'],

  // ---- affiliates (AffiliateController; AffiliatePolicy)
  ['GET', '/affiliates', 'affiliates', 'list-affiliates', 'GET List Affiliates'],
  ['GET', '/affiliates/export', 'affiliates', 'export-affiliates', 'GET Export Affiliates'],
  ['POST', '/affiliates', 'affiliates', 'create-affiliate', 'POST Create an Affiliate for a WordPress User'],
  ['GET', '/affiliates/{id}', 'affiliates', 'get-affiliate', 'GET Get Affiliate'],
  ['PATCH', '/affiliates/{id}', 'affiliates', 'update-affiliate', 'PATCH Update Affiliate (status, rate, group, payment details)'],
  ['DELETE', '/affiliates/{id}', 'affiliates', 'delete-affiliate', 'DELETE Delete Affiliate (with their visits and referrals)'],
  ['PATCH', '/affiliates/{id}/status', 'affiliates', 'update-affiliate-status', 'PATCH Change Affiliate Status'],
  ['GET', '/affiliates/{id}/transactions', 'affiliates', 'list-affiliate-transactions', 'GET List an Affiliate\'s Payout Transactions'],
  ['GET', '/affiliates/{id}/visits', 'affiliates', 'list-affiliate-visits', 'GET List an Affiliate\'s Visits'],
  ['GET', '/affiliates/{id}/referrals', 'affiliates', 'list-affiliate-referrals', 'GET List an Affiliate\'s Referrals'],
  ['GET', '/affiliates/{id}/customers', 'affiliates', 'list-affiliate-customers', 'GET List an Affiliate\'s Customers'],
  ['GET', '/affiliates/{id}/stats', 'affiliates', 'get-affiliate-overview-stats', 'GET Get an Affiliate\'s Overview Stats'],
  ['GET', '/affiliates/{id}/statistics', 'affiliates', 'get-affiliate-statistics', 'GET Get an Affiliate\'s Statistics'],
  ['GET', '/affiliates/{id}/customers/search', 'affiliates', 'search-affiliate-customers', 'GET Search Customers to Link to an Affiliate (Pro)'],
  ['POST', '/affiliates/{id}/customers/link', 'affiliates', 'link-affiliate-customer', 'POST Link a Customer to an Affiliate (Pro)'],
  ['DELETE', '/affiliates/{id}/customers/{customerId}', 'affiliates', 'remove-affiliate-customer', 'DELETE Remove a Customer Link from an Affiliate (Pro)'],

  // ---- affiliate-crm (FluentCRM contact of an affiliate)
  ['GET', '/affiliates/{id}/crm-contact', 'affiliate-crm', 'get-affiliate-crm-contact', 'GET Get an Affiliate\'s FluentCRM Contact'],
  ['GET', '/affiliates/{id}/crm-options', 'affiliate-crm', 'get-affiliate-crm-options', 'GET List FluentCRM Tags and Lists Available for an Affiliate'],
  ['POST', '/affiliates/{id}/crm-contact/tags', 'affiliate-crm', 'update-affiliate-crm-tags', 'POST Update an Affiliate\'s FluentCRM Tags'],
  ['POST', '/affiliates/{id}/crm-contact/lists', 'affiliate-crm', 'update-affiliate-crm-lists', 'POST Update an Affiliate\'s FluentCRM Lists'],

  // ---- referrals (ReferralController; ReferralPolicy)
  ['GET', '/referrals', 'referrals', 'list-referrals', 'GET List Referrals'],
  ['GET', '/referrals/export', 'referrals', 'export-referrals', 'GET Export Referrals'],
  ['POST', '/referrals', 'referrals', 'create-referral', 'POST Create a Referral (commission) for an Affiliate'],
  ['GET', '/referrals/{id}', 'referrals', 'get-referral', 'GET Get Referral'],
  ['PATCH', '/referrals/{id}', 'referrals', 'update-referral', 'PATCH Update Referral (amount, status, type, description)'],
  ['DELETE', '/referrals/{id}', 'referrals', 'delete-referral', 'DELETE Delete Referral'],

  // ---- visits (VisitController; VisitPolicy)
  ['GET', '/visits', 'visits', 'list-visits', 'GET List Visits'],
  ['GET', '/visits/export', 'visits', 'export-visits', 'GET Export Visits'],

  // ---- payouts (PayoutController; PayoutPolicy)
  ['GET', '/payouts', 'payouts', 'list-payouts', 'GET List Payouts'],
  ['POST', '/payouts/validate-payout-config', 'payouts', 'validate-payout-config', 'POST Validate a Payout Configuration (no payout is created)'],
  ['POST', '/payouts/process-payout', 'payouts', 'process-payout', 'POST Create a Payout from Unpaid Referrals'],
  ['GET', '/payouts/{id}', 'payouts', 'get-payout', 'GET Get Payout'],
  ['PATCH', '/payouts/{id}', 'payouts', 'update-payout', 'PATCH Update Payout Title and Description'],
  ['GET', '/payouts/{id}/referrals', 'payouts', 'list-payout-referrals', 'GET List a Payout\'s Referrals'],
  ['GET', '/payouts/{id}/transactions', 'payouts', 'list-payout-transactions', 'GET List a Payout\'s Transactions'],
  ['GET', '/payouts/{id}/transactions-export', 'payouts', 'export-payout-transactions', 'GET Export a Payout\'s Transactions'],
  ['DELETE', '/payouts/{id}/transactions/{transaction_id}', 'payouts', 'delete-payout-transaction', 'DELETE Remove a Transaction from a Payout'],
  ['PATCH', '/payouts/{id}/transactions/{transaction_id}', 'payouts', 'update-payout-transaction-status', 'PATCH Set a Payout Transaction to Processing or Paid'],
  ['PATCH', '/payouts/{id}/transactions/bulk-action', 'payouts', 'bulk-update-payout-transactions', 'PATCH Mark All of a Payout\'s Transactions Paid'],

  // ---- paypal (Pro: PayPal payouts)
  ['POST', '/payouts/{id}/paypal-send', 'paypal', 'paypal-send-payout', 'POST Send PayPal Payout (Pro): queues the payout\'s `processing` transactions for sending in one PayPal batch'],
  ['POST', '/payouts/{id}/paypal-batch', 'paypal', 'paypal-batch-payout', 'POST Recover PayPal Batch (Pro): saves a lost PayPal batch_id and settles the transactions from it'],
  ['POST', '/payouts/{id}/paypal-sync', 'paypal', 'paypal-sync-payout', 'POST Sync PayPal Payout (Pro): reads the batch from PayPal and settles each transaction'],
  ['POST', '/payouts/{id}/paypal-not-sent', 'paypal', 'paypal-mark-not-sent', 'POST Mark PayPal Payout Not Sent (Pro): open transactions become `failed`'],

  // ---- groups (Pro: affiliate groups, AdminPolicy)
  ['GET', '/settings/groups', 'groups', 'list-groups', 'GET List Affiliate Groups (Pro)'],
  ['POST', '/settings/groups', 'groups', 'create-group', 'POST Create an Affiliate Group (Pro)'],
  ['GET', '/settings/groups/{id}', 'groups', 'get-group', 'GET Get Affiliate Group (Pro)'],
  ['PATCH', '/settings/groups/{id}', 'groups', 'update-group', 'PATCH Update Affiliate Group (Pro)'],
  ['DELETE', '/settings/groups/{id}', 'groups', 'delete-group', 'DELETE Delete Affiliate Group (Pro)'],
  ['GET', '/settings/groups/{id}/affiliates', 'groups', 'list-group-affiliates', 'GET List an Affiliate Group\'s Affiliates (Pro)'],
  ['GET', '/settings/groups/{id}/overview', 'groups', 'get-group-overview', 'GET Get an Affiliate Group\'s Overview (Pro)'],
  ['GET', '/settings/groups/{id}/statistics', 'groups', 'get-group-statistics', 'GET Get an Affiliate Group\'s Statistics (Pro)'],
  ['GET', '/settings/options/affiliate-groups', 'groups', 'list-group-options', 'GET List Affiliate Groups as Select Options (Pro)'],

  // ---- creatives (Pro: banners and links)
  ['GET', '/settings/creatives', 'creatives', 'list-creatives', 'GET List Creatives (Pro)'],
  ['POST', '/settings/creatives', 'creatives', 'create-creative', 'POST Create a Creative (Pro)'],
  ['GET', '/settings/creatives/{id}', 'creatives', 'get-creative', 'GET Get Creative (Pro)'],
  ['PATCH', '/settings/creatives/{id}', 'creatives', 'update-creative', 'PATCH Update Creative (Pro)'],
  ['DELETE', '/settings/creatives/{id}', 'creatives', 'delete-creative', 'DELETE Delete Creative (Pro)'],

  // ---- email (SettingController; AdminPolicy)
  ['GET', '/settings/email-config', 'email', 'get-email-config', 'GET Get Email Sender Settings'],
  ['POST', '/settings/email-config', 'email', 'update-email-config', 'POST Update Email Sender Settings'],
  ['GET', '/settings/email-config/emails', 'email', 'list-notification-emails', 'GET List Notification Emails'],
  ['PATCH', '/settings/email-config/emails', 'email', 'update-notification-email', 'PATCH Update One Notification Email'],

  // ---- features
  ['GET', '/settings/features', 'features', 'list-features', 'GET List Features'],
  ['GET', '/settings/features/{feature_key}', 'features', 'get-feature', 'GET Get a Feature\'s Settings'],
  ['POST', '/settings/features/{feature_key}', 'features', 'update-feature', 'POST Turn a Feature On or Off and Save Its Settings'],

  // ---- referral-config
  ['GET', '/settings/referral-config', 'referral-config', 'get-referral-config', 'GET Get Referral Settings (rates, cookie, payout method, …)'],
  ['POST', '/settings/referral-config', 'referral-config', 'save-referral-config', 'POST Save Referral Settings'],

  // ---- pages
  ['GET', '/settings/pages', 'pages', 'list-pages', 'GET List Pages for the Affiliate Portal and Registration'],
  ['POST', '/settings/create-page', 'pages', 'create-page', 'POST Create the Affiliate Portal Page'],

  // ---- registration
  ['GET', '/settings/registration-fields', 'registration', 'get-registration-fields', 'GET Get Affiliate Registration Form Fields'],
  ['POST', '/settings/registration-fields', 'registration', 'save-registration-fields', 'POST Save Affiliate Registration Form Fields (Pro)'],

  // ---- options
  ['GET', '/settings/options/affiliates', 'options', 'list-affiliate-options', 'GET List Affiliates as Select Options'],
  ['GET', '/settings/options/users', 'options', 'list-user-options', 'GET List WordPress Users as Select Options'],

  // ---- integrations (IntegrationController)
  ['GET', '/settings/integrations', 'integrations', 'list-integrations', 'GET List Integrations (FluentCart, WooCommerce, forms, …)'],
  ['GET', '/settings/integration/config', 'integrations', 'get-integration-config', 'GET Get an Integration\'s Settings'],
  ['POST', '/settings/integration/config', 'integrations', 'save-integration-config', 'POST Save an Integration\'s Settings'],
  ['POST', '/settings/integration/update-status', 'integrations', 'update-integration-status', 'POST Turn an Integration On or Off'],
  ['GET', '/settings/integration/product_cat_options', 'integrations', 'list-integration-product-category-options', 'GET List Product and Category Options for Custom Commissions'],

  // ---- captcha (Pro)
  ['GET', '/settings/captcha', 'captcha', 'get-captcha-settings', 'GET Get Registration Captcha Settings (Pro)'],
  ['POST', '/settings/captcha', 'captcha', 'save-captcha-settings', 'POST Save Registration Captcha Settings (Pro)'],
  ['POST', '/settings/captcha/validate', 'captcha', 'validate-captcha-keys', 'POST Check Captcha Keys (Pro)'],

  // ---- managers (Pro)
  ['GET', '/settings/managers', 'managers', 'list-managers', 'GET List Affiliate Managers (Pro)'],
  ['POST', '/settings/managers', 'managers', 'add-manager', 'POST Add or Update an Affiliate Manager (Pro)'],
  ['DELETE', '/settings/managers/{id}', 'managers', 'remove-manager', 'DELETE Remove an Affiliate Manager (Pro)'],

  // ---- license (Pro)
  ['GET', '/settings/license', 'license', 'get-license', 'GET Get License Status (Pro)'],
  ['POST', '/settings/license', 'license', 'activate-license', 'POST Activate License (Pro)'],
  ['DELETE', '/settings/license', 'license', 'deactivate-license', 'DELETE Deactivate License (Pro)'],

  // ---- paypal-payouts (Pro: connection settings)
  ['GET', '/settings/paypal-payouts', 'paypal-payouts', 'get-paypal-payout-settings', 'GET Get PayPal Payout Settings (Pro)'],
  ['POST', '/settings/paypal-payouts', 'paypal-payouts', 'save-paypal-payout-settings', 'POST Save PayPal Payout Settings (Pro): `settings.mode` and test_*/live_* client ID and secret; checked with PayPal first'],
  ['DELETE', '/settings/paypal-payouts', 'paypal-payouts', 'disconnect-paypal-payouts', 'DELETE PayPal Payout Settings (Pro): removes the PayPal keys and their registered webhooks'],
  ['POST', '/settings/paypal-payouts/test', 'paypal-payouts', 'test-paypal-payout-connection', 'POST Test the PayPal Payout Connection (Pro)'],
  ['POST', '/settings/paypal-payouts/webhook', 'paypal-payouts', 'paypal-payout-webhook', 'POST Register PayPal Webhook (Pro): registers the webhook at PayPal for `mode` test or live'],

  // ---- connected-sites (Pro)
  ['GET', '/settings/connected-sites-config', 'connected-sites', 'get-connected-sites-config', 'GET Get Connected Sites Settings (Pro)'],
  ['PATCH', '/settings/connected-sites-config', 'connected-sites', 'update-connected-sites-config', 'PATCH Update Connected Sites Status (Pro): the global connected-sites status'],
  ['PATCH', '/settings/connected-sites-config/update', 'connected-sites', 'update-connected-site', 'PATCH Update a Connected Site (Pro): one connected site\'s config'],
  ['POST', '/settings/connected-sites-config/disconnect', 'connected-sites', 'disconnect-connected-site', 'POST Disconnect a Connected Site (Pro)'],
  ['POST', '/settings/connected-sites-config/issue', 'connected-sites', 'issue-connected-site', 'POST Issue Site Token (Pro): validates and issues a token for a new site (locked by default)'],

  // ---- addons
  ['POST', '/settings/addons/install', 'addons', 'install-addons', 'POST Install FluentAffiliate Addon Plugins'],

  // ---- mcp (McpSettingsController: the plugin's own MCP switch)
  ['GET', '/settings/mcp', 'mcp', 'get-mcp-settings', 'GET Get the Plugin\'s MCP Settings'],
  ['POST', '/settings/mcp', 'mcp', 'save-mcp-settings', 'POST Turn the Plugin\'s MCP On or Off'],
  ['POST', '/settings/mcp/enable-hub', 'mcp', 'enable-mcp-hub', 'POST Turn On the FluentHub MCP Server for FluentAffiliate'],
  ['POST', '/settings/mcp/install-toolkit', 'mcp', 'install-mcp-toolkit', 'POST Install the MCP Toolkit Plugin'],

  // ---- migrations (MigrationController)
  ['GET', '/settings/migrations', 'migrations', 'list-migrations', 'GET List Available Migrations (AffiliateWP, SliceWP, …)'],
  ['POST', '/settings/migrations/start', 'migrations', 'start-migration', 'POST Start or Resume a Migration from Another Affiliate Plugin'],
  ['GET', '/settings/migrations/status', 'migrations', 'get-migration-status', 'GET Get Migration Progress'],
  ['GET', '/settings/migrations/statistics', 'migrations', 'get-migration-statistics', 'GET Get Migration Statistics'],
  ['POST', '/settings/migrations/wipe', 'migrations', 'wipe-data', 'POST Wipe All FluentAffiliate Data (SuperAdminPolicy; needs the confirmation text)'],

  // ---- portal (PortalController; UserPolicy — acts as the signed-in affiliate)
  ['GET', '/portal/bootstrap', 'portal', 'get-portal-bootstrap', 'GET Get Affiliate Portal Bootstrap Data'],
  ['GET', '/portal/stats', 'portal', 'get-portal-stats', 'GET Get the Signed-in Affiliate\'s Stats'],
  ['GET', '/portal/referrals', 'portal', 'list-portal-referrals', 'GET List the Signed-in Affiliate\'s Referrals'],
  ['GET', '/portal/transactions', 'portal', 'list-portal-transactions', 'GET List the Signed-in Affiliate\'s Transactions'],
  ['GET', '/portal/visits', 'portal', 'list-portal-visits', 'GET List the Signed-in Affiliate\'s Visits'],
  ['GET', '/portal/settings', 'portal', 'get-portal-settings', 'GET Get the Signed-in Affiliate\'s Settings'],
  ['POST', '/portal/settings', 'portal', 'update-portal-settings', 'POST Update the Signed-in Affiliate\'s Settings'],
  ['GET', '/portal/creatives', 'portal', 'list-portal-creatives', 'GET List Creatives for the Signed-in Affiliate (Pro)'],
];

const args = process.argv.slice(2);
const offline = args.includes('--offline');
const siteArg = args.indexOf('--site');
const site = siteArg >= 0 ? args[siteArg + 1] : process.env.FLUENT_SITE_URL;

const key = (m, p) => `${m} ${p}`;
const table = new Map(OPS.map(([m, p]) => [key(m, p), true]));
if (OPS.length !== table.size) throw new Error('OPS table has duplicate method+path entries');
if (new Set(OPS.map(([, , g, s]) => `${g}/${s}`)).size !== OPS.length) {
  throw new Error('OPS table has duplicate group/slug pairs');
}

if (!offline) {
  if (!site) {
    console.error('No site to check against — pass --site https://… or set FLUENT_SITE_URL (or use --offline).');
    process.exit(1);
  }
  const res = await fetch(`${site.replace(/\/+$/, '')}/wp-json/${NAMESPACE}`);
  if (!res.ok) throw new Error(`route index fetch failed: HTTP ${res.status}`);
  const index = await res.json();
  const live = new Set();
  for (const [routePath, route] of Object.entries(index.routes ?? {})) {
    const rel = routePath.replace(`/${NAMESPACE}`, '');
    if (!rel) continue;
    const template = rel.replace(/\(\?P<(\w+)>(?:\[[^\]]*\]|[^)])*\)/g, '{$1}');
    for (const ep of route.endpoints ?? []) {
      for (const method of ep.methods ?? []) live.add(key(method, template));
    }
  }
  const missing = [...live].filter((k) => !table.has(k));
  const stale = [...table.keys()].filter((k) => !live.has(k));
  if (missing.length || stale.length) {
    for (const k of missing) console.error(`LIVE ROUTE NOT IN TABLE: ${k}`);
    for (const k of stale) console.error(`TABLE ENTRY NOT SERVED LIVE: ${k}`);
    console.error(`\n${missing.length} unmapped live route(s), ${stale.length} stale table entr(ies) — update OPS in this script.`);
    process.exit(1);
  }
  console.log(`live check ok — ${live.size} operations match the table`);
}

const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const today = new Date().toISOString().slice(0, 10);
const outDir = 'docs/api-reference/fluentaffiliate';
fs.mkdirSync(outDir, { recursive: true });
const existing = fs.existsSync(`${outDir}/endpoints.json`)
  ? JSON.parse(fs.readFileSync(`${outDir}/endpoints.json`, 'utf8'))
  : undefined;

const inventory = {
  product: 'fluentaffiliate',
  source: 'live REST route index (GET /wp-json/fluent-affiliate/v2, free + Pro), named from the free plugin route file (FluentAffiliate 1.8.0); FluentAffiliate publishes no REST reference',
  scraped: today,
  baseUrl: `https://{website}/wp-json/${NAMESPACE}`,
  namespace: NAMESPACE,
  count: OPS.length,
  endpoints: OPS.map(([method, path, group, slug, summary]) => ({
    group,
    slug,
    operationId: camel(slug),
    method,
    path,
    summary,
    security: ['ApplicationPasswords'],
    deprecated: false,
  })),
};
const unchanged =
  existing && JSON.stringify({ ...existing, scraped: '' }) === JSON.stringify({ ...inventory, scraped: '' });
if (unchanged) {
  console.log(`${outDir}/endpoints.json unchanged (${OPS.length} operations) — not restamped`);
} else {
  fs.writeFileSync(`${outDir}/endpoints.json`, JSON.stringify(inventory, null, 2) + '\n');
  console.log(`${outDir}/endpoints.json written (${OPS.length} operations)`);
}

const groups = [...new Set(OPS.map(([, , g]) => g))];
const lines = [
  '# FluentAffiliate REST API reference',
  '',
  '**Generated** by `scripts/gen-fluentaffiliate-docs.mjs` — do not edit by hand.',
  '',
  'FluentAffiliate publishes no REST reference, so this inventory is captured',
  `from the live route index (\`GET /wp-json/${NAMESPACE}\`, free + Pro) and named`,
  'from the free plugin\'s route file (FluentAffiliate 1.8.0). Request and',
  'response body shapes are not documented upstream: read a record first',
  '(`detail:"full"`) and mirror its shape.',
  '',
  `- Base URL: \`https://{website}/wp-json/${NAMESPACE}\``,
  '- Auth: WordPress Application Passwords over HTTP Basic, capability-checked',
  '  per route policy (administrators and affiliate managers). See',
  '  [`api-reference/auth.md`](../auth.md).',
  '- `portal/*` serves the affiliate portal (UserPolicy): it acts as the',
  '  signed-in user\'s own affiliate record, so under an administrator\'s',
  '  Application Password it returns that user\'s data (or an error if they are',
  '  not an affiliate). `settings/*` needs an administrator; `settings/migrations/wipe`',
  '  needs a super administrator.',
  '- Operations marked (Pro) need FluentAffiliate Pro (404 without it): affiliate',
  '  groups, creatives, PayPal payouts, managers, license, captcha, connected',
  '  sites, customer links and the Pro registration-field editor.',
  '',
];
for (const g of groups) {
  lines.push(`## ${g}`, '', '| Method | Path | Summary |', '|---|---|---|');
  for (const [method, path, group, , summary] of OPS) {
    if (group === g) lines.push(`| ${method} | \`${path}\` | ${summary.replace(/^(GET|POST|PUT|PATCH|DELETE)\s+/, '')} |`);
  }
  lines.push('');
}
fs.writeFileSync('docs/api-reference/fluentaffiliate.md', lines.join('\n'));
console.log('docs/api-reference/fluentaffiliate.md written');
