# Changelog

## 1.9.0 — 2026-12-11

### Added
- **FluentPlayer**, the ninth product: `player_*`, 8 areas, 161 operations
  (media, playlists, presets, analytics, settings and integrations, admin,
  migrations, video hosting: Bunny, R2, Cloudflare Stream, Mux, Gumlet).
  Inventory from the live route index and the free plugin's route file
  (`scripts/gen-fluentplayer-docs.mjs`, with a live drift check). 40
  operations confirm-gated (credential saves, MCP switch, migrations,
  content rewrite, Mux signing keys, deletes);
  `player_admin_install_mcp_adapter` locked by default (18 locked).
- **Lean tool mode** (`FLUENT_TOOL_MODE=lean` or `/mcp/<token>/lean`): 7
  tools instead of 2,062 (`describe_tool` plus `run_read`, `run_write`,
  `run_destructive`), same gates, locks and validation; `tools/list` drops
  from ~6.8 MB to ~6.7 KB. Opt-in: the default stays `individual`.

- **FluentCart 2.3.5 routes** the vendor docs do not list yet (64 operations,
  from the 2.3.5 source and the live route index of a Pro site): order
  shipments (list, quote, create, update, delete, label, refresh tracking,
  unconfirmed recheck/dismiss), shipping carriers, product reviews (admin
  moderation and replies in `cart_products`, storefront reviews in
  `cart_storefront`, the customer's own in `cart_customer_portal`),
  `cart_orders_resend_receipt`, refund resync, mark-email-verified, checkout
  field order, payment connection test, FluentHub MCP switch, and the Pro
  pricing rules (`cart_coupons`), multi-currency and rates, S3-compatible
  storage, order bump settings/templates/status, inventory variants,
  accounting export and two product-comparison reports. Kept in
  `docs/api-reference/fluentcart/supplement.json`, which
  `scripts/gen-api-docs.mjs` now merges on every refresh. 31 of them are
  confirm-gated (carrier quota, customer emails, money, credentials,
  privilege); Pro bodies are route-named, not documented.

### Changed
- **No per-tool `outputSchema`**: it was half of the tool list, so the
  individual `tools/list` is now ~3.3 MB instead of ~6.8 MB. Responses are
  unchanged (`structuredContent` plus the same JSON in the text block).

### Fixed
- **`cart_shipping_get_class_profile` removed**: FluentCart's docs list
  `GET /shipping/classes/{id}/profile`, but no FluentCart version registers
  it (404). The supplement's exclude list keeps it out after doc refreshes.
- **Sibling-route guard ignores case**, like WordPress route matching
  (`preg_match('@^…$@i')`): `order_id: "Do-Bulk-Action"` on
  `cart_orders_update` is refused like `do-bulk-action`, instead of reaching
  the confirm-gated bulk route.


## 1.8.2 — 2026-12-07

### Changed
- **FluentAffiliate Pro request bodies documented**, read from the Pro
  plugin's own controllers (1.8.0) instead of guessed: manager
  (`user_id`, `permissions[]`), license (`license_key`), connected sites
  (`status`; `site_id` + `data`; `site_id`; `child_token`), PayPal payout
  settings (`settings{mode, test_*/live_*}`) and webhook (`mode`). These
  fields are now required before the request is sent, so a body with the
  wrong shape is refused instead of reaching the site.

## 1.8.1 — 2026-12-07

### Changed
- **FluentAffiliate Pro summaries and notes** rewritten from the vendor's
  developer docs (the 42 Pro operations were named from routes before):
  PayPal send / recover batch / sync / mark not sent, PayPal settings and
  webhook registration, connected sites, managers, license. PayPal and
  captcha secrets are returned masked; SECURITY.md no longer lists them as
  possible secret reads.
- **Locked by default:** `affiliate_admin_issue_connected_site` (mints a
  connected-site token). 17 locked tools.
- **Confirm-gated:** `booking_payments_update_event_settings` (changes how an
  event type takes payment). 330 gated tools.
- README comparison: FluentAffiliate documents its native MCP.

## 1.8.0 — 2026-12-07

### Added
- **FluentAffiliate** (free + Pro, 1.8.0): the eighth product, `affiliate_*`,
  116 endpoints in 8 areas — `affiliate_affiliates`, `affiliate_referrals`,
  `affiliate_payouts`, `affiliate_groups`, `affiliate_settings`,
  `affiliate_admin`, `affiliate_portal` and `affiliate_reports` (read-only).
  Affiliates and their stats, referrals (commissions) and visits, payouts and
  their transactions (including PayPal), affiliate groups and creatives,
  program settings, managers, license, migrations from other affiliate
  plugins, and the affiliate portal. FluentAffiliate publishes no REST
  reference, so the inventory comes from the live route index plus the free
  plugin's route file; 74 operations are in the free plugin and 42 need Pro
  (`docs/api-reference/fluentaffiliate.md`, `scripts/gen-fluentaffiliate-docs.mjs`).
  33 operations are confirm-gated: payouts, payout transactions, PayPal,
  creating, changing and deleting commissions, program-wide referral settings,
  managers, license, PayPal and connected-site changes, the plugin's own MCP
  switch, migrations and deleting affiliates, groups and creatives. Three are
  locked by default: the addon installer, the MCP toolkit installer and the
  data wipe (16 locked tools). `verify_setup`, `support_report`, the smoke test
  and the per-product credential override (`FLUENTAFFILIATE_API_*`) cover it
  like the others, and a missing FluentAffiliate links its site (affiliate
  link). 1,822 tools / 1,809 endpoints; grouped mode has 111 tools.

### Fixed
- **FluentBooking: three missing routes.** The live drift check, which had
  never been run, found three FluentCart payment routes that the FluentBooking
  docs omit but the free plugin (2.6.0) serves, so they had no tools:
  `booking_payments_save_event_cart_settings`,
  `booking_payments_list_cart_products` and
  `booking_payments_create_cart_product` (142 endpoints now). Saving an event
  type's FluentCart payment settings (it can turn payment off and make the
  event free) and creating a FluentCart product (it publishes one in the
  store) are confirm-gated (329 gated tools); a missing `settings`, `title` or
  `price` is refused before anything is sent.

## 1.7.2 — 2026-12-06

### Changed
- **Product links.** When `verify_setup` finds a Fluent plugin is not
  installed, its line now ends with a link to that product's site, marked
  as an affiliate link (the same links as this README). The server's
  instructions list those links and ask the assistant to use them if it
  links a product's site, and to say they are affiliate links. They only
  govern which link is used; they never ask the assistant to recommend a
  product.

## 1.7.1 — 2026-11-30

### Added
- **Update notice.** No install updates itself, so the server now checks
  GitHub's public releases API for the latest version (once a day, three
  second limit, silent on failure) and, when a newer one exists, says so at
  the top of the `tool_map` overview, in `verify_setup` (text line plus an
  `update` block: `current`, `latest`, `update_available`) and next to the
  version in `support_report`. The line names both versions, how to update
  for the way the server is running, and the download page. The request
  carries only the server version; nothing is downloaded or installed.
  `FLUENT_UPDATE_CHECK=off` disables it.

### Docs
- Troubleshooting: a 401 on every product with FluentAuth installed, and the
  three FluentAuth settings that cause it (application passwords blocked, IP
  access rules, failed sign-in lockout). Checked against FluentAuth 3.2.0.

## 1.7.0 — 2026-11-19

### Added
- **FluentBooking** (free + Pro, 2.6.0): the seventh product, `booking_*`,
  139 endpoints in 9 areas — `booking_calendars`, `booking_events`,
  `booking_meetings`, `booking_availability`, `booking_notifications`,
  `booking_integrations`, `booking_payments`, `booking_settings` and
  `booking_reports` (read-only). Calendars and event types, booked meetings
  (create, reschedule, notes, FluentCRM contact), availability schedules,
  email/SMS notifications, webhooks and integration feeds, remote calendars
  and Zoom, payments, settings, hosts and reports. 21 operations are
  confirm-gated: deletes, disconnects, resending a confirmation email, the plugin and MCP-adapter installers,
  the site-side MCP settings, team permission changes, payment transaction
  edits and license deactivation; `booking_settings_install_plugin` is
  locked by default (13 locked tools). `verify_setup`, `support_report`, the smoke
  test and the per-product credential override (`FLUENTBOOKING_API_*`) cover
  it like the others. Inventory: `docs/api-reference/fluentbooking.md`
  (`scripts/gen-fluentbooking-docs.mjs`, from the official REST reference).
  1,703 tools / 1,690 endpoints; grouped mode has 103 tools.

## 1.6.0 — 2026-11-03

### Added
- **Fluent Support** (free + Pro, verified against 2.5.0): the sixth product,
  `support_*`, 253 endpoints in 11 areas — `support_tickets`,
  `support_replies`, `support_customers`, `support_agents`,
  `support_mailboxes`, `support_workflows`, `support_reports` (read-only),
  `support_products`, `support_settings`, `support_portal` and
  `support_utilities`. Every documented route plus the Pro-only ones the
  official reference leaves out (workflows, AI replies, saved replies,
  ticket tags, agent groups, advanced reports, time tracking, custom
  fields, scheduled replies, merge/split). 44 operations are confirm-gated,
  including merge/split, bulk actions and bulk replies, agent creation and
  permission changes, manual workflow runs, the ticket importer, portal
  setup, the plugin installers and the remote-portal credentials.
  `verify_setup`, `support_report`, the smoke test and the per-product
  credential override (`FLUENTSUPPORT_API_*`) cover it like the others.
  Inventory: `docs/api-reference/fluentsupport.md`
  (`scripts/gen-fluentsupport-docs.mjs`, checked against the live route
  index). 1,564 tools / 1,551 endpoints; grouped mode has 94 tools.

## 1.5.0 — 2026-11-02

Catches up with the current Fluent releases (FluentCRM 3.3.1, FluentCart 2.2.0,
FluentCommunity 2.12.0; Fluent Forms 6.2.17 and WP Social Ninja 4.4.0 were
already current). **Upgrade recommended if you use FluentCommunity analytics:**
those tools stopped working in FluentCommunity 2.12.

### Fixed
- **FluentCommunity analytics work again.** 2.12 replaced the fixed
  `/analytics/*` routes with `/insights`, so all 12 `community_analytics_*`
  tools returned 404. They are replaced by four that cover every report:
  `community_analytics_list_insight_pages`, `…_get_insight_page`,
  `…_get_insight_card` and `…_export_insight_card`.

### Added
- **FluentCRM messaging (SMS + WhatsApp).** FluentCRM 3.3 moved SMS into a
  unified messaging API. The new `crm_messaging` area (16 tools) covers
  messaging campaigns, two-way threads, per-contact logs, and WhatsApp
  templates and sends. Every send to a real customer and every campaign
  schedule needs `confirm: true`.
- FluentCRM: 9 export tools (`crm_utilities_export_campaigns`, `…_sequences`,
  `…_templates`, `…_companies`, `…_notes`, `…_dynamic_segments`,
  `…_recurring_campaigns`, `…_message_campaigns`, `…_campaign_emails`),
  `crm_automations_export_funnel`, `crm_contacts_save_quick_pins`,
  `crm_settings_preview_double_optin`, and three reports
  (`crm_reports_get_campaign_calendar`, `…_get_messaging_stats`,
  `…_get_messaging_performance`).
- FluentCart: `cart_orders_list_order_currencies`, `cart_orders_price_order`.
- FluentCommunity: space pages (list, get, create, update, duplicate,
  reorder, delete⚠), a space's primary menu (get/save), `mark_seen`, and
  `community_settings_get_reorder` / `save_reorder`.

### Removed
- `crm_sms_*` (25 tools): FluentCRM replaced the `/sms` API with
  `/messaging`. Use `crm_messaging_*`.
- `crm_settings_pro_get_sms`, `…_save_sms`, `…_disable_sms` and
  `…_import_funnel`: FluentCRM no longer documents
  them. Use `crm_automations_import_funnel` to import an automation.

1,311 tools for 1,298 documented endpoints.

## 1.4.0 — 2026-09-26

Analytics and filter-based bulk actions, from a real support session
(marriageaftergod.com, the 31-Day Prayer Challenge automation) where raw
SQL answered in 1–2 calls what took FluentMCP dozens.

### Added
- **Nested paths in `fields`.** `fields: ["id","status","subscriber.status"]`
  returns just those values with their nesting kept; arrays project
  element-wise (`"metrics.status"`).
- **`count_only` and `group_by` on list tools** (every GET that reads a
  collection). `group_by: "subscriber.status"` counts per value across
  every page of the filtered list on the server and returns only the
  counts; `count_only: true` returns the total from one tiny request.
- **`crm_analytics_funnel_email_stats`** — per-email sent, opens, clicks,
  unsubscribes and rates for every sequence an automation uses, sortable.
- **`crm_analytics_funnel_exits`** — completed entries split into "reached
  the final step" and "stopped early at an End step" (with the branch), and
  cancelled entries by contact status and by step.
- **`crm_analytics_suspicious_contacts`** — likely bot signups with a reason
  per flag: Tor/anonymizer IP ranges (`FLUENT_SUSPICIOUS_IP_PREFIXES`), the
  same Gmail with dots or `+tags` moved, Gmail addresses with 3+ dots,
  generated-looking names, many signups from one IP.
- **`crm_contacts_bulk_action_by_filter`** ⚠ — add/remove tags, set status,
  stop an automation or sequences for every contact a filter matches.
  `dry_run` returns the match count, a sample and each change; a real run
  needs `confirm: true` and a match count within `max_contacts`, uses
  FluentCRM's own endpoints so its hooks run (unsubscribing fires
  `fluentcrm_subscriber_status_to_unsubscribed`, which cancels pending
  emails, automations and sequences), and returns an undo record.

All of it runs on FluentCRM's REST API — nothing to install on WordPress.
1,303 tools (83 in grouped mode).

## 1.3.2 — 2026-09-24

- Setup now recommends a separate WordPress user just for Claude, with the
  Administrator role, so you can cut off access by revoking its password or
  deleting that user without touching your own login. The Claude Desktop settings
  form, the README and the bundled readme all say so. No code changes.

## 1.3.1 — 2026-09-24

- The LICENSE copyright holder is now upfluent.io. No code changes.

## 1.3.0 — 2026-09-24

Security and correctness release from a full audit. **Upgrade recommended.**

### Security
- **Path values can no longer reroute a call to another endpoint (high).**
  A `.` or `..` path parameter survived URL encoding and was collapsed by URL
  parsing, so an unlocked tool could reach a locked one — for example
  `crm_sequences_remove_subscribers` with `id: ".."` sent the locked
  audience-wide `DELETE /subscribers`. Such values, slashes, and values that
  land on a sibling route's literal segment (`order_id: "do-bulk-action"`
  reaching the bulk-action endpoint without its confirm gate) are refused,
  naming the tool that actually serves that route.
- **WordPress's `_method` override is refused (high).** A caller-supplied
  `?_method=DELETE` could turn a harmless POST into a DELETE on a locked
  route. The key is refused in every spelling PHP normalizes, in the tools
  and again in the HTTP client as a backstop.
- **The Node remote server no longer crashes on a malformed Host header
  (high).** One unauthenticated request could exit the process.
- **Locks cover every tool.** The hand-written sequence helper and the
  wp_media tools now honour `FLUENT_LOCKED_TOOLS`; lock names that match no
  tool are reported at startup and in `support_report`.
- **Media sideloading:** trailing-dot hostnames (`localhost.`) no longer
  slip past the block list; hostnames are DNS-resolved on Node and refused
  when private; 6to4 and Teredo addresses are checked; only raster images
  are accepted (never SVG), with the extension taken from the real type.
- **Worker:** request bodies capped at 4 MB, batches at 32 messages, and
  duplicate request ids rejected.
- **Site URL:** `user:password@`, query strings and pasted `/wp-admin`,
  `/wp-login.php` or `/wp-json` paths are stripped, and `https://` is added
  when missing — credentials in the URL can no longer leak into error text.
- **support_report redaction:** also masks the bare hostname when the URL
  has a port, the apex of a `www.` host, usernames in any case, an
  Application Password written without spaces, and `%40`-encoded emails; the
  call log records endpoint templates instead of filled-in paths.
- **27 more operations need `confirm: true` (230 in total):** role and
  permission changes, a member password change, the FluentCRM plugin
  installers, marking an order paid or moving it to another customer, bulk
  product writes, license status/limit/expiry changes, contact imports,
  reconfiguring a payment method, and one-off emails or SMS to a customer.
- CI and deploy checkouts no longer persist the Git token, and the Worker
  deploys only from `main` or a release tag.
- Dev dependencies updated (`npm audit fix`); production dependencies have
  no known vulnerabilities.

### Fixes
- Merge mode no longer silently acts as replace: a settings object without
  an `id` is merged as a record, and a body that can't be lined up with the
  record is refused unless `mode:"replace"` with `confirm:true`.
- `if_unmodified_since` is refused when it can't be checked, instead of
  being skipped while the write goes ahead.
- Writes never follow redirects (a 301 turned a POST into a GET that
  reported success); the timeout now covers the response body; a timed-out
  write says it may have been applied rather than "could not reach the
  site".
- Dry runs validate integration names against the site's registry, so they
  no longer report ok for a body the real call refuses.
- A write the plugin normalized (`true` stored as `"yes"`, `[1]` echoed as
  `[{id:1}]`) is no longer reported as ignored.
- Summaries project the real record instead of a wrapper that shares a
  field name; a single record with a list beside it is no longer counted as
  a list; a pagination total of `"0"` is kept.
- `verify_setup` reports Fluent plugins that aren't installed as ⏭️
  `not_installed` (skipped) instead of ❌, and says so when no plugin
  answers at all.

### Docs
- README: install steps for non-technical users (unzip, click Install,
  https://), prerequisites, where to find Application Passwords,
  troubleshooting for disabled Application Passwords, stripped
  Authorization headers and Plain permalinks, a support email, and correct
  tool counts. The remote connector needs **Cloudflare Workers Paid** — a
  live deployment measured a 95 ms median CPU per request against the Free
  plan's 10 ms limit.
- The extension form, the bundled readme, SECURITY.md and REMOTE.md
  updated to match; contacts now point to support@upfluent.io and
  upfluent.io/support.
- The extension bundle no longer ships a vitest cache, the readme template
  or the Worker build.

## 1.2.6 — 2026-09-23

- **Freemius removed from the release pipeline.** Freemius is no longer part
  of the distribution flow and the product has been deleted, so the
  Release workflow's "Publish to Freemius" step, the standalone
  `publish-freemius.yml` workflow and `scripts/publish-freemius.mjs` are
  gone. Releases now go straight from creating the GitHub release to the
  Worker deploy. The fixed-name `*-latest` assets stay, since the
  upfluent.io download links to that stable URL. Docs updated to match.

## 1.2.5 — 2026-09-23

- **Fix: a Freemius problem no longer fails the release or blocks the Worker
  deploy.** The 1.2.4 run published its GitHub release and then died on the
  Freemius step, which marked the job failed and skipped the chained deploy.
  The publish step is now best-effort (`|| ::warning::`), and
  `scripts/publish-freemius.mjs` exits cleanly when the product does not
  exist under the developer account, instead of throwing on the tag lookup
  that ran outside the existing error handling.

## 1.2.4 — 2026-09-23

- README: the remote-connector section now says plainly that the server does
  not go on WordPress hosting, and why — it is a Node app that only makes
  HTTPS calls to the site's REST API. Covers managed WP hosts (not
  supported), cPanel's Node.js app tool (works), a VPS, and Cloudflare
  Workers (recommended), and points anyone wanting an in-WordPress MCP at
  the vendor's own FluentHub adapter.

## 1.2.3 — 2026-09-22

- README and the packaged `readme.txt` now state that the ready-built
  extension is **free for a limited time** during early access rather than
  free forever; a paid license is planned once early access ends. The source
  stays MIT-licensed and open, and downloaded builds keep working.

## 1.2.2 — 2026-09-22

- The Release workflow now deploys the released commit to the Cloudflare
  Worker as its final job (`deploy-cloudflare.yml` became callable), so the
  download and the hosted connector never drift apart. A deploy failure does
  not unpublish the release. Manual runs can untick "Deploy the Cloudflare
  Worker"; tag pushes always deploy. The deploy workflow still runs on its
  own for hotfixes and rollbacks.

## 1.2.1 — 2026-09-22

- **Tool mode per URL for remote clients.** `/mcp/<token>/grouped` (or
  `/mcp/grouped` with Bearer auth) serves the 73-tool grouped surface from
  the same deployment, so URL-only clients such as ChatGPT connectors and
  editors that cap the tool list can use the server without a separate
  host. `/individual` forces the default; no suffix keeps existing
  connectors unchanged. Both the Node remote server and the Cloudflare
  Worker support it.
- README: new "Other AI clients" section with config snippets for Cursor,
  Windsurf/Cline/Gemini CLI, VS Code, Codex CLI and ChatGPT, and a
  per-client mode recommendation.

## 1.2.0 — 2026-09-21

- **New built-in tool `support_report`** for support requests and bug
  reports. Reproduce a problem, ask the assistant to "run support_report and
  show me the full output unchanged", and paste the result into an issue. The
  report carries the server version, transport (stdio / remote HTTP /
  Cloudflare Worker), tool mode and count, the locked-tool summary, which
  `FLUENT_*` variables are set (names only), the same per-product checks as
  `verify_setup`, and the recent tool-call log (endpoint template, HTTP
  status, WordPress error code, message, duration). The site host, every
  configured username and password, Authorization headers,
  application-password and token-shaped strings, and email addresses are
  redacted before the text is produced. Options: `probe:false` skips the
  live checks, `calls` (1–100, default 25) sets the log depth.
- Every tool call now lands in an in-memory ring buffer (100 entries per
  server instance) that feeds the report. Only the endpoint *template* is
  recorded — never record ids, query strings or bodies.
- `ServerConfig.presentEnv` lists the names of the configuration variables
  that were set; `buildServer` takes an optional `{ transport }`.

## 1.1.2 — 2026-09-21

- Extension icon: bone four-point star with an up arrow and a comet trail of
  stars on the site's black tile (`icon.svg`/`icon.png`, referenced by the
  manifest, so Claude Desktop shows it).
- Releases now also produce `all-in-one-mcp-for-fluent-suite-<version>.zip`
  (the `.mcpb` plus a plain-text install readme and the license) and publish
  it to the Freemius product automatically.

## 1.1.1 — 2026-09-21

- **Renamed** to **All-In-One MCP for Fluent Suite**. Human-facing names only:
  the package id `fluentmcp`, the `.mcpb` filename, the binaries, the
  `FLUENT_*` environment variables, the Worker name and every tool name are
  unchanged, so existing installs and configs keep working.
- **WPManageNinja's API documentation is no longer mirrored.** The 56
  per-endpoint schema files under `docs/api-reference/fluentcrm/` and
  `docs/api-reference/fluentcart/` are removed; the generator now writes only
  the endpoint inventory (`endpoints.json`) and an overview that links to
  each product's official developer docs and to
  <https://github.com/WPManageNinja>. The README gains an "API references"
  section. Tool descriptions and error hints point at the vendor docs.

## 1.1.0 — 2026-09-21

**Upstream API refresh: FluentCRM 319 → 363 endpoints, FluentCart 381 → 436.**
The scheduled docs refresh (PR #12) recorded both vendors' API growth since
July; this release wires it into tools. Totals: 1,191 → 1,290 endpoint tools
(1,298 registered), 68 → 73 areas, 184 → 203 confirm-gated operations.

FluentCRM (+45, −1):
- New areas `crm_ai` (generate/rewrite text and email bodies, contact
  summaries, provider models, AI settings and connection test) and
  `crm_email_patterns` (reusable email content patterns and categories,
  incl. wp_block format, bulk delete⚠).
- `crm_utilities` gains the contact export (`crm_utilities_export_contacts`,
  paged); `crm_settings` gains DB index health + repair⚠, system-log CSV
  export, and the MCP-adapter status/config/install⚠/toggle⚠ endpoints.
- 11 new read-only reports (automations, campaigns list, contacts by
  country/list/status/tag, unsubscribe stats, top campaigns, recent tags);
  bulk note deletes⚠ on contacts and companies; sequence email delay patch;
  automation sticky note; built-in template fetch; company custom-field
  group rename; legacy SMS unschedule path.
- Removed upstream: `crm_webhooks_list_sms` (route no longer served).
- `crm_settings_reset_system_logs` is now a DELETE upstream (was a GET); the
  confirm gate is unchanged.

FluentCart (+73, −18):
- New areas `cart_inventory` (stock list/stats, single and bulk⚠ updates,
  adjustment history, export), `cart_data_export` (paged batch exports of
  customers/orders/subscriptions/licenses with schemas) and
  `cart_pdf_templates` (receipt/invoice PDF templates, factory defaults,
  seller details, preview). Saved admin list views join `cart_utilities`.
- `cart_orders` gains renewal invoices (list/get/resend/void⚠), subscription
  charge-now⚠, create-renewal-now⚠, skip-renewal⚠, subscription detail
  update, pending-transaction sync, tax calculation. `cart_products`: bulk
  and group-bulk variant updates⚠, tax-exemption toggles. `cart_settings`:
  storage-driver status/bucket/reset⚠, Turnstile key check, MCP adapter
  status/snippets/install⚠/toggle⚠. `cart_email_notifications`: store
  digest settings, digest test, manual reminder. `cart_shipping`: packages,
  class profiles, zone countries. `cart_labels_attributes`: bulk term
  create, reorder, attribute library. `cart_customer_portal`: sections,
  pause⚠/resume subscription. `cart_licensing`: license sites.
  `cart_utilities`: run data backfills⚠, onboarding tax settings.
- Removed upstream (18): the per-product integration feed routes under
  `/products/{id}/integrations/*`, two attribute-term routes, six legacy
  `customer-profile` routes that duplicated `cart_customers`, the three
  license report charts under `/reports/*`, and the duplicate
  `roles-permissions` permission routes (`cart_settings_get/save_permissions`
  remain).

Safety classification for the additions followed the existing line: money
movement (charge-now, create-renewal-now, skip/void renewal), bulk rewrites
(variants, stock), code installation (MCP adapter), schema/data operations
(DB index repair, data backfills) and pauses gate; single reads, single
updates and single sends do not.

## 1.0.0 — 2026-09-18

**First public release.** Source on GitHub under MIT, sponsored by
upfluent.io; the ready-built Claude Desktop extension (`.mcpb`) is a free
download from upfluent.io / Freemius. Five WPManageNinja products (FluentCRM, FluentCart,
Fluent Forms, FluentCommunity, WP Social Ninja), 1,191 endpoint tools in 68
areas, self-describing writes (merge mode, post-write verification,
`dry_run`, read-back guards), confirm gates on 184 destructive operations and
12 admin-locked catastrophes. Release prep: personal-data and secrets audit of
the tree and full history, dependency audit (0 known vulnerabilities),
security review of the auth, sideloading and input paths, and a rewritten
README. Everything below this heading landed between 0.9.0 and 1.0.0.

**Security hardening from the release audit.**

- `wp_media_upload_from_url` SSRF guard: IPv6 literals (loopback,
  unspecified, ULA, link-local, multicast, IPv4-mapped and NAT64 forms) and
  the IPv4 CGNAT/benchmark/protocol-assignment/multicast ranges are now
  refused alongside the RFC1918/loopback/link-local set; `localhost`-style
  names, `.arpa`, `metadata.google.internal` and wildcard-DNS aliases
  (`nip.io`, `sslip.io`) are refused; URLs with embedded credentials are
  refused. Redirects are no longer followed by `fetch` — the tool follows up
  to 5 hops by hand and re-validates each `Location`, so a public URL can't
  bounce the server onto a private address. The body is streamed with a
  running byte count and aborted above the 15 MB cap (previously buffered in
  full first); a `Content-Length` over the cap is refused before download.
  The remaining known gap (no DNS pre-resolution) is documented in
  SECURITY.md with the lock-it-down mitigation.
- Privilege and code-installing operations are now confirm-gated: FluentCart
  plugin/payment addon install + activate and integration addon install,
  every product's add/update-manager, Fluent Forms add-role-capability and
  MCP-adapter toggle, FluentCart save-permissions and customer→WP-user
  attach, FluentCRM create-rest-key. Destructive count 167 → 184.
- Locked by default (12, was 9): `cart_settings_install_plugin_addon`,
  `cart_settings_install_payment_addon` (install arbitrary plugin code) and
  `crm_settings_create_rest_key` (mints a standing credential).
- `FLUENT_LOCKED_TOOLS=none` disables locking only as the sole value;
  `default,none` or `none,foo` no longer silently unlock everything.
- Remote Node server: request bodies capped at 4 MB (413), the `/mcp/<token>`
  path segment is percent-decoded so URL-unsafe tokens work in path form.
- Cloudflare Worker: same token decoding; 500 responses no longer echo
  internal error text; a message with an `id` but no `method` gets a JSON-RPC
  `-32600` instead of an empty 202. `wrangler.jsonc` turns Workers invocation
  logs off so the path token never lands in the log store.
- `deepMerge` (merge-mode writes) uses own-key lookup and skips
  `__proto__`/`constructor`/`prototype` keys from a JSON body.
- Query serialization handles arrays of objects and nested objects at any
  depth (`filters[0][field]=…`) instead of emitting `[object Object]`.
- Path templates that repeat a placeholder are fully substituted.
- `.wrangler/` local state is untracked and ignored; the deploy workflow runs
  with `permissions: contents: read`.

**`forms_integrations_save` can no longer save a feed Fluent Forms will
never run.** Field report: an integration feed written through the connector
returned 200 but never fired on submission — no row in `wp_fluentform_logs`,
the feed invisible in the integrations list. The tool does go through Fluent
Forms' own `FormIntegrationService::update()` (the connector has no database
access), but that service derives the storage key as
`<integration_name>_feeds` **without checking the name against registered
integrations** — so `"FluentCRM"` or `"fluent-crm"` instead of `"fluentcrm"`
stores a row the submission processor never reads, with a 200. The
registered slugs are inconsistent (`fluentcrm`, `fluent_support`,
`fluent_community`, `wp_social_ninja`), which is exactly what an agent
guesses wrong.

- **New core guard, `readback`** (an `operationOverrides` entry): a GET on
  a sibling path is fetched *before* a write to validate a body field against
  what the plugin advertises, and *after* it to return the stored record as
  `stored`. Applied to `forms_integrations_save`: `integration_name` must be
  a key of `available_integrations`, refused before writing otherwise (the
  refusal lists the registered slugs); after writing, the feed is located in
  the plugin's own `feeds` listing and returned — if the plugin doesn't list
  it, the tool errors instead of reporting success. Status-only toggles
  (`{integration_id, status}`) pass the allow check, since no name is
  involved.
- `bodyNote`s on save/get/delete document the body shape, the slug rule, the
  read-first pattern (`forms_integrations_get` with `integration_id` +
  `integration_name`), and that `forms_integrations_list` is the working
  read counterpart — its `provider` field is the stored key, so a
  misnamed feed's absence there is the diagnostic.

**New product: FluentCommunity — 274 endpoints, 8 areas, `community_*`
tools.** The fifth WPManageNinja product and the largest single addition:
spaces and space groups (membership, lock screens, paywalls, media
galleries), the activity feed (posts, comments, reactions, bookmarks,
surveys, documents, scheduled posts, moderation), chat (threads, groups,
messages), courses end to end (sections, lessons, students, quizzes,
progress), member profiles (follows, blocks, invitations, notifications,
leaderboard), read-only analytics, portal settings, and site administration.

- **Inventory from the live route index.** FluentCommunity publishes no REST
  reference, so `scripts/gen-fluentcommunity-docs.mjs` curates the operation
  table and checks it against `GET /wp-json/fluent-community/v2` on every
  run, failing loudly on drift — the same contract as the other generators.
- **Member-context writes are called out in `auth.md`.** Unlike the other
  products, much of this surface acts *as the authenticated user* — posting,
  commenting, reacting, joining spaces, sending chat messages, enrolling in
  courses. Called with an admin application password those act as that
  admin's persona and are visible to the community, so the identity of the
  credential is part of the blast radius.
- **Safety: 32 confirm-gated operations.** Beyond the deletes (including the
  POST-based ones the slug heuristic catches), gating follows the precedent
  the other products already set — **mass** outward-facing operations are
  gated, individual ones are not: `batch_create_feeds` and the four
  bulk-add/bulk-import member and student operations gate; posting a single
  feed item or sending one chat message does not.
  `promote_chat_group_member_to_admin` gates because the API has no demote
  route. `install_plugin` gates but is **not** locked — unlike Fluent Forms'
  installer it validates the slug against FluentCommunity's own addon
  allowlist, so it cannot install arbitrary plugins.

**The area budget is now per-product, not global.** The old rule capped the
whole server at 60 areas and was hit exactly at four products, so a fifth
would have failed even though every product was well consolidated. What the
budget protects is a scannable `tool_map` overview, and what threatens that
is one product sprawling into thin areas — not how many products a site
installs (a site only ever sees areas for the products it configures). The
test now caps **each product at 25 areas** (FluentCart: 381 endpoints in 22;
FluentCommunity: 274 in 8), keeps the floor of 30, and holds a loose absolute
ceiling of 100 as a smoke alarm.

- Tool total: 917 → 1,191 endpoint tools (1,199 registered incl. extras and
  built-ins), 60 → 68 areas.

**New product: Fluent Forms — 91 endpoints, 7 areas, `forms_*` tools.** The
fourth WPManageNinja product: forms (CRUD, duplicate, convert, fields,
shortcodes, embed pages, edit history), submissions/entries (notes, logs,
statuses, favorites, bulk actions), per-form settings, integrations,
read-only reports, site administration (global settings, licensing,
managers, roles) and utilities (logs, global search, plugin helpers, the
MCP-adapter settings).

- **Inventory: docs reference + live reconciliation.** Fluent Forms publishes
  an auto-extracted route reference (method, path, `Controller@action`) but
  no OpenAPI specs, so `scripts/gen-fluentforms-docs.mjs` curates the
  operation table from it and checks it against the live
  `GET /wp-json/fluentform/v1` index on every run, failing loudly on drift.
  The docs cover 84 operations; the live site serves 91 — the extra 7 are Pro
  licensing and the newer MCP-adapter routes, now documented here.
- **The docs' "Auth: X-WP-Nonce" is not a second auth model.** Every endpoint
  page shows a nonce header, which would imply Application Passwords can't
  work. Verified in the plugin source instead: the route policies are pure
  capability checks (`Acl::hasPermission()` → `current_user_can()`), and
  `Acl::verifyNonce()` returns early unless `wp_doing_ajax()`, so no nonce is
  checked on REST requests. The nonce is simply what the cookie-authenticated
  admin UI must send. `auth.md` records this so nobody re-derives it.
- **Safety.** 16 confirm-gated operations. Three are gated on inspection, not
  the slug heuristic: `forms_forms_clear_edit_history` (deletes history),
  `forms_forms_convert` (rewrites the form), and `forms_submissions_submit` —
  the public endpoint, which creates a **real** entry and fires notification
  emails, integration feeds and payment processing. Two more ship
  **admin-locked** by default: `forms_utilities_install_plugin` and
  `forms_utilities_activate_plugin` take an arbitrary wordpress.org slug with
  no allowlist, i.e. they install and run new code on the site.
- **`forms_reports` is strictly read-only.** Its one POST
  (`/report/submissions`, a filtered query) is registered under
  `forms_submissions` so the reporting area keeps its read-only annotation.
- The locked-tools test now derives from `DEFAULT_LOCKED_TOOLS` instead of
  restating it, and additionally asserts every locked name is a real
  registered tool — that hardcoded copy had broken on each of the last three
  product/lock changes.
- Tool total: 826 → 917 endpoint tools (925 registered incl. extras and
  built-ins), 53 → 60 areas.

**New product: WP Social Ninja — 126 endpoints, 9 areas, `social_*` tools.**
The third WPManageNinja product on the server, covering platform reviews,
testimonials, widget templates, platform connections and syncing, chat
widgets, sales notifications, shoppable Instagram feeds, global settings, and
the Pro review-collection surface (review forms, custom sources, QR codes,
WooCommerce/FluentCart imports).

- **Inventory from the live route index, not a docs site.** WP Social Ninja
  publishes no OpenAPI reference, so `scripts/gen-wpsocialninja-docs.mjs`
  captures `GET /wp-json/wpsocialreviews/v2` and checks it against a
  hand-curated operation table (groups, slugs, summaries) — any live/table
  drift fails the run with the routes named, mirroring the OpenAPI
  pipeline's loud-on-drift behavior. Body shapes are undocumented upstream;
  the reference says so and points at read-first workflows.
- **Auth verified live:** standard capability-checked WordPress Application
  Passwords, like the Fluent products (`docs/api-reference/auth.md` gains a
  section). The shared `FLUENT_API_*` credentials enable it automatically;
  `WPSOCIALNINJA_API_*` overrides are honored.
- **Safety:** all 22 DELETE operations confirm-gate, and
  `social_settings_delete_all_data` (drops every review, template, and
  setting the plugin owns) joins the default `FLUENT_LOCKED_TOOLS` list.
- Nine GET+PUT pairs (`/settings`, `/shoppable`, review forms, managers,
  notifications, chat-widget and template meta) picked up merge-mode writes
  with verification automatically — no per-product code.
- Tool total: 700 → 826 endpoint tools (834 registered incl. extras and
  built-ins), 44 → 53 areas.

**Writes are now self-describing: merge by default, verified after, and
previewable.** The Fluent update endpoints behave as full replaces — fields
omitted from a PUT body are cleared, not preserved — while returning 200
either way. A partial `crm_sequences_update_email` body silently wiped the
email's `title` and `settings.template_config` in the field; the connector
reported `ok: true`. That entire failure class is now closed at the executor:

- **Merge mode (default) on paired updates.** Every PUT/PATCH action with a
  GET registered on the identical path (27 across both products —
  `crm_sequences_update_email`, `crm_contacts_update`,
  `crm_campaigns_update`, `cart_coupons_update`, `cart_customers_update`, …)
  now reads the current record first and deep-merges the supplied body onto
  it, so omitted fields survive. Handles wrapped (`{"email": {…}}`),
  record-shaped, and flat-body-vs-wrapped-GET responses; when the shapes
  don't line up the body passes through untouched (with a note) rather than
  being guessed at. `mode:"replace"` restores full-PUT semantics and is
  confirm-gated like destructive actions. Tool descriptions declare the
  semantics: `[merge]` on paired updates, `[replace — omitted fields may be
  cleared]` on unpaired ones.
- **Post-write verification.** Merge-capable writes re-read the record and
  diff it: the response's `changed` map lists every field that actually
  changed (dotted paths, from → to), and `warnings` calls out fields that
  changed without being in the request body and supplied fields that didn't
  take effect. A write whose supplied values all differ from the record yet
  changed nothing returns an error instead of `ok: true` — the
  ignored-body case can no longer report success.
- **`dry_run:true` on every write tool** returns the exact request that
  would be sent — for merge-capable updates, including the computed
  field-level diff — and touches nothing (it also satisfies the confirm
  gate, since nothing executes).
- **`if_unmodified_since` optimistic concurrency** on merge-capable
  updates: pass the record's `updated_at` from a prior read and the write
  refuses if someone (say, a human in wp-admin) modified the record since.

**Sequence timing is now visible before a contact enrolls.** Sequence
`delay` is an absolute offset from enrollment in seconds — not relative to
the previous email — which is invisible in the API and easy to configure
into a 31-emails-on-day-one accident. Three hand-written FluentCRM tools
(the first product `extras`, registered alongside the generated surface and
listed under `crm_sequences` in the tool map):

- `crm_sequences_preview_schedule` — the computed send timetable for a
  hypothetical enrollment: absolute delays, `is_anytime`/`sending_time`
  windows, allowed sending days, site timezone (from
  `wp/v2/settings`, overridable). Flags same-delay groups, windows that land
  before enrollment+delay, and the empty-`sending_time` config the plugin
  turns into a corrupt send datetime.
- `crm_sequences_validate` — timing lint: duplicate delays (same-delay
  emails send as one group), `is_anytime`/`sending_time` mismatches, and
  timings-vs-delay-column drift (the scheduler uses the column).
- `crm_sequences_bulk_update_emails` — many merge-mode email updates in one
  call with per-row diffs/warnings, `dry_run`, and `stop_on_error`
  (documented honestly: REST offers no transaction, so written rows stay
  written).

The sequence-email `bodyNote`s now spell out the timing semantics (absolute
delay recomputed from `settings.timings` on save; `title` derived from
`email_subject`; ignored `sending_time`) so the landmines are in the tool
descriptions, not just this changelog.

**Wrapper-key request bodies fail fast with the expected shape.** The
FluentCRM sequence-email endpoints read every field from a top-level
`email` object and silently ignore flat body fields, so a flat payload to
`crm_sequences_create_email` inserted pure defaults and died on
`Column 'title' cannot be null` — a 500 that said nothing about the actual
mistake.

- New per-operation overrides in `tool-map.json`: `requiredBody` (top-level
  body keys checked in the shared executor before any HTTP — a missing key
  now returns an actionable refusal instead of the plugin-side SQL error)
  and `bodyNote` (a body-shape hint appended to the tool description and to
  that refusal). Both flow through `gen-endpoint-maps.mjs` into
  `endpoints.gen.ts`; both tool modes share the check.
- Applied to `crm_sequences_create_email` and `crm_sequences_update_email`
  (body nests under `email`; title derives from `email_subject`, send delay
  from `settings.timings`) and `crm_sequences_create_or_update_email`
  (additionally needs the `route_method` discriminator and `sequence_id` —
  its 422 `"Invalid route_method"` was the same missing-shape problem).

## 0.9.0 — 2026-07-27

**FluentCart's tax API changed upstream; the tool surface now matches it.**
The weekly docs refresh had already recorded the change in
`docs/api-reference/`, but the server's endpoint maps still pointed at the
old routes — seven tools were calling endpoints FluentCart no longer serves.

- **Removed (7)** — these routes are gone upstream and the tools that
  wrapped them would have failed at call time: `cart_tax_delete_country_rates`,
  `cart_tax_delete_oss_shipping_override`, `cart_tax_delete_oss_override`,
  `cart_tax_get_eu_rates`, `cart_tax_save_oss_shipping_override`,
  `cart_tax_save_oss_override`, `cart_tax_update_class`.
- **Added (8)** — EU VAT/OSS handling was reworked upstream around
  per-country OSS rates and per-product overrides:
  `cart_tax_get_oss_country_rates`, `cart_tax_save_oss_country_rates`,
  `cart_tax_get_eu_vat_product_overrides`, `cart_tax_get_product_overrides`,
  `cart_tax_save_product_override`, `cart_tax_delete_product_override`,
  `cart_tax_reset_eu_vat_rates`, `cart_tax_update_country_status`.
- `cart_tax_delete_product_override` and `cart_tax_reset_eu_vat_rates` are
  confirm-gated by the usual slug heuristic. Totals: **700 endpoints, 705
  tools, 97 destructive** (FluentCart 381, FluentCRM 319).
- Test counts that tracked the endpoint total are now derived from the
  committed api-reference inventories instead of written as literals — the
  refresh workflow runs weekly, and a hardcoded 704 turned every upstream
  API change into four unrelated-looking count failures.
- The coverage test now fails by name when an action maps an operation that
  is absent from the inventory. It previously null-dereffed on exactly the
  drift this release fixes, reporting "Cannot read properties of undefined"
  instead of naming the stale tool. 244 tests.

## 0.8.0 — 2026-07-17

**Locked tools — a safety tier above `confirm`.** Some operations have no
legitimate agent use, and a confused session can produce `confirm: true` as
easily as any other argument. Locked tools refuse unconditionally,
server-side, in both tool modes:

- Locked by default: `crm_settings_reset_database` (full CRM wipe),
  `crm_contacts_delete_contacts` (audience-wide delete),
  `crm_settings_delete_rest_key` (API self-lockout),
  `crm_settings_test_delete_request` (diagnostics resolver),
  `cart_settings_disconnect_payment_method` (stops checkout revenue),
  `cart_licensing_regenerate_license_key` (invalidates customers' keys).
- Admin-controlled via `FLUENT_LOCKED_TOOLS`: a comma list of individual
  tool names replaces the default; the token `default` expands it
  (`default,crm_contacts_bulk_action`); `none` disables locking.
- Locked tools stay registered and visible — 🔒 in tool descriptions,
  tool_map, and TOOL_MAP.md — so sessions get an explicit refusal naming
  the env var instead of a mystery missing tool.
- Generic bulk-action tools stay unlocked by default (bulk tagging is a
  first-class use case); they remain confirm-gated. 244 tests.

## 0.7.3 — 2026-07-17

Recovered an unmerged field-reported fix (image-attachments branch,
2026-07-16) and ported it to the individualized surface:

- **New tool: `cart_products_update`** — FluentCart's
  `POST /products/{postId}/pricing` is, despite the path, the FULL product
  update and the only route that writes the product gallery / featured
  image. It was hidden as a "pricing" action under variants, so agents
  migrating product images could find no working path. The area note
  documents the landmines: `gallery[0].id` becomes the featured image and
  `gallery: []` deletes the thumbnail; always send `post_title`/`post_status`
  (they're set unconditionally); omit `variants` unless rewriting them
  (`item_price` is ×100 on write).
- The endpoint generator honors a `summary` operation override for cases
  where the upstream title misdescribes the endpoint.

## 0.7.2 — 2026-07-17

Second-pass line-by-line review over the audit fixes themselves:

- `wp_media` `fields:[…]` now projects from the raw attachment, so fields
  outside the summary set (caption, media_details, …) are reachable.
- Grouped-mode instructions and tool_map overview count callable tools
  (46), not operations (~700) — the map now says "46 tools (702
  operations)".
- Map conventions state that every GET tool accepts page/per_page (many
  paginated collections hide behind get_* names), not just list tools.
- Registration now throws if a future endpoint's path placeholder would
  shadow a reserved parameter (page, query, fields, …) instead of silently
  clobbering it; schema cache keyed per (endpoint, action). 239 tests.

## 0.7.1 — 2026-07-17

Audit pass over the 0.7.0 surface — eight independent review angles plus a
consistency sweep; everything found, fixed:

- **Non-list GET tools regained `page`/`per_page`.** ~250 paginated
  collections hide behind `get_*` names (contact emails, funnel subscribers,
  order transactions, …); their individual schemas omitted the params, and
  the SDK's schema validation silently stripped them — a session asking for
  page 2 got page 1 with no error. Every GET (and list/search of any method)
  now takes them; defaults still apply only to GET lists.
- **Missing-param errors now name the tool's own parameter.** The shared
  executor's message suggested `id`/`path_params`, which individual tools
  don't accept — following the advice looped forever. Individual handlers
  now say exactly which top-level argument is missing.
- **Worker request cost cut 4.5×** (40ms → 9ms per request). Tool names,
  input schemas, and map data are memoized at module scope — the stateless
  Cloudflare entry point rebuilds the server per POST and was paying full
  schema construction every time.
- **Naming rule refined**: stripping that would empty an action name keeps
  the verb (`list_lists` → `crm_lists_list`) without inflating noun-first
  names (`report_overview` → `cart_reports_overview`, not
  `…_report_overview`). New `toolName` override in `operationOverrides`
  pins an operation's name for good — tool names are external API.
- **Grouped-mode tool_map teaches the calling convention** (`crm_contacts
  {"action": "list_contacts"}`) instead of dot-forms that look callable.
- **wp_media honors the response conventions**: `detail:"full"` and
  `fields:[…]` now work on all three media tools (previously the map's
  conventions promised them server-wide but media ignored them).
- **Single-sourced surface metadata.** The built-in tools' names/summaries
  lived in three drifting copies (runtime map, server.ts, docs generator);
  now one `serverArea()` builder feeds runtime, docs, and manifest. The
  manifest lists only mode-independent built-ins (`tool_map`,
  `verify_setup`), so grouped-mode installs no longer advertise tools that
  don't exist.
- `verify_setup` reports mode-aware `tools` plus `areas` per product
  (previously reported area count as "tools"); smoke test pins
  individual mode; eval expected-tool names corrected; stale counts in
  README/PROJECT_MAP fixed. 235 tests.

## 0.7.0 — 2026-07-17

**Individualized tools + the fast map.** The surface is rebuilt so every
session understands it in seconds:

- **One tool per operation** (was: 45 mega-tools with `action` enums).
  Every one of the 699 documented endpoints is now its own tool with a name
  that says what it does — `crm_contacts_list`, `crm_contacts_create`,
  `cart_orders_refund` — 704 tools total including the built-ins. Names are
  deterministic: `<area>_<operation>` with redundant words stripped
  (collisions keep the full action name), unique, ≤ 64 chars, test-enforced.
- **Focused schemas.** Each tool carries only the parameters its operation
  uses; path placeholders (`order_id`, `note_id`, …) are named *required*
  top-level parameters instead of the generic `id`/`path_params` envelope.
  `body` appears only on writes, `page`/`per_page` only on lists, `confirm`
  only on destructive tools.
- **The fast map.** New `tool_map` tool: no args → one line per area
  (~50 lines for the whole surface); `{"area": "crm_contacts"}` → every
  tool in the area with its parameters; `{"search": "refund"}` → keyword
  lookup. The same map ships as generated `docs/TOOL_MAP.md`, and every
  session receives the naming rule + conventions via MCP `instructions` on
  connect.
- **Accurate annotations.** Read-only operations now really carry
  `readOnlyHint: true` (previously one write in an area forced
  `readOnlyHint: false` onto its 30 reads).
- **`wp_media` split** into `wp_media_upload_from_url` / `wp_media_get` /
  `wp_media_list`.
- **Legacy surface kept**: `FLUENT_TOOL_MODE=grouped` (env var or the
  extension's new "Tool Surface" setting) restores the one-tool-per-area
  surface (~46 tools) for MCP clients that can't handle large tool lists.
  Same specs, same shared executor, same confirm gating in both modes.
- Destructive classification, coverage guarantees, and response shaping are
  unchanged; the safety regression suite now also runs against the
  individual surface. 230 tests.

## 0.6.0 — 2026-07-16

- **New tool: `wp_media`** (server-level, like `verify_setup`) — closes the
  product-photo gap: FluentCart's own upload endpoint needs a multipart file,
  which doesn't travel through JSON tool calls. `upload_from_url` fetches an
  image server-side (e.g. from Shopify's CDN) and sideloads it via WordPress
  core `/wp/v2/media`, optionally setting title/alt text; `get_media` and
  `list_media` cover lookup. Guards: http(s)-only with private/loopback hosts
  blocked, image/* content types only, 15 MB cap. Registers only when
  credentials are configured. 45 tools total.
- `FluentClient` gains `wpRequest` (authenticated WordPress-core REST with
  arbitrary method/headers/body) and `fetchUrl` (timeout-bounded external
  fetch); `requestRaw` now delegates to `wpRequest`.

## 0.5.2 — 2026-07-16

Field-report fixes from the first production sessions:

- **422 validation errors now carry their field-level messages.** Fluent
  returns `{"errors": {"variants.total_stock": [...]}}`; the wrapper
  previously surfaced only "HTTP 422". The flattened field errors are now in
  the error text, so agents learn the required body shape in one call.
- **Price-unit warnings in tool descriptions.** The upstream API docs claim
  all money is in cents, but variation create/update prices are plain
  dollars (server multiplies by 100) — an agent following the docs stored a
  100× price. `cart_product_variants` now warns (dollars, read back after
  writing); `cart_orders` states its totals are cents.

## 0.5.1 — 2026-07-16

- **Fix: record data now reaches every MCP client.** Tool results carried the
  payload only in `structuredContent` with a one-line text summary — but
  claude.ai surfaces just the text block to the model, so list/get data never
  arrived ("15 items" with no items). Responses now serialize the shaped
  payload into the text block as well, per the MCP spec's compatibility
  guidance. Reported live by the first real user session.
- Summary mode drops the Laravel paginator boilerplate (`links[]`, page
  URLs, `from`/`to`) — the clean `pagination` field already carries the
  numbers; `detail:"full"` keeps the envelope verbatim.
- `wrangler.jsonc` sets `keep_vars: true` so deploys never clobber
  dashboard-added plaintext variables (credentials added as "Text" vars were
  wiped by a redeploy — store credentials as type **Secret**).

## 0.5.0 — 2026-07-16

- **Cloudflare Workers deployment** — the recommended remote host.
  `src/worker.ts` is a fetch-native entry point: since Workers have no Node
  HTTP server, a minimal stateless single-exchange MCP transport bridges each
  POST to a fresh server instance. Same endpoints, token auth, and safety
  behavior as the Node remote mode; config via Worker secrets.
  `wrangler.jsonc` + `npm run deploy:cloudflare` / `dev:cloudflare`;
  four-command deploy documented in docs/REMOTE.md (now recipe A).
- Verified in the real workerd runtime via `wrangler dev`: MCP Inspector over
  streamable HTTP lists all 44 tools; `verify_setup` executes with outbound
  fetch; 401/405/202 semantics correct. 9 worker-handler unit tests.

## 0.4.0 — 2026-07-16

- **Remote mode (Streamable HTTP).** `npm run start:remote` serves the same
  44 tools over HTTP for claude.ai custom connectors — works on web, mobile,
  and desktop. Stateless (fresh MCP session per request), token-auth via
  `Authorization: Bearer` or the URL path (`/mcp/<token>`) since claude.ai's
  connector form can't set headers; refuses to start without a 16+ char
  `FLUENT_MCP_TOKEN`. Unauthenticated `/healthz`.
- Shared server builder (`src/server.ts`) now backs both entry points
  (stdio `dist/index.js`, HTTP `dist/remote.js` / `fluentmcp-remote` bin).
- `Dockerfile` and `docs/REMOTE.md` (Cloudflare Tunnel, PaaS, Docker
  recipes; security notes). README gains a which-install-where table.

## 0.3.0 — 2026-07-16

- **One credential pair runs everything.** Newer FluentCRM versions removed
  the *Settings → Rest API* key page (redundant with WordPress core
  Application Passwords — verified on a live install), so the server now
  takes a single `FLUENT_API_USERNAME` / `FLUENT_API_PASSWORD` for both
  products. The extension settings form is down to 3 fields: Site URL,
  WordPress Username, Application Password.
- Per-product `FLUENTCRM_API_*` / `FLUENTCART_API_*` env vars remain as
  optional overrides (e.g. a scoped FluentCRM manager user) and win over the
  shared pair for that product.
- Auth docs updated (`docs/api-reference/auth.md`, generated FluentCRM
  overview) to describe current FluentCRM auth and note the removed page.

## 0.2.0 — 2026-07-16

- **Claude Desktop extension packaging**: `npm run pack:extension` builds
  `fluentmcp.mcpb` (MCP Bundle, `manifest.json` spec 0.3). Install by
  drag-and-drop into Claude Desktop → Settings → Extensions; site URL and
  per-product credentials are entered in the extension's settings form
  (passwords are `sensitive` fields). Blank credentials disable that product,
  exactly like the env-var path.
- The manifest's tool list and version are kept in sync with the live
  registry by `gen:catalog`.
- **README rewritten** for readability: extension-first install, a
  plain-English "How the tools work" section, and grouped tool tables
  covering all 44 tools.

## 0.1.0 — 2026-07-16

Initial release.

- **MCP server** (TypeScript, official `@modelcontextprotocol/sdk` 1.x, stdio
  transport) exposing **44 tools** over **699 documented REST endpoints**:
  FluentCRM (319 endpoints → 21 `crm_*` tools), FluentCart (380 endpoints →
  22 `cart_*` tools), plus the `verify_setup` diagnostic.
- **Consolidated tool contract**: one tool per resource domain with an
  `action` parameter; uniform `id`/`path_params`/`query`/`body`/`fields`/
  `detail`/`page`/`per_page` params; pagination defaults (20/page); summary
  responses by default with `structuredContent` + output schema.
- **Safety**: accurate `readOnlyHint`/`destructiveHint`/`idempotentHint`/
  `openWorldHint` per tool; 98 destructive actions (deletes, refunds, mass-sends,
  cancels, bulk actions, resets) refuse to run without `confirm: true`.
- **Shared core**: one HTTP client with Basic-auth injection, retry with
  exponential backoff + `Retry-After` handling, normalized errors with
  actionable hints; credentials never logged or echoed.
- **Product-modular architecture**: products register through
  `src/products/index.ts`; per-product enablement via env credentials;
  unconfigured products report `not_configured` instead of erroring;
  `_template/` scaffold + `docs/EXTENDING.md` playbook for future Fluent
  products.
- **Generated, living documentation**: full per-endpoint API references
  scraped from both products' OpenAPI specs (`docs/api-reference/`), tool
  catalog generated from the live registry, weekly CI refresh workflow.
- **Tests**: 144 unit tests over mocked HTTP (every tool action's endpoint
  routing, confirm gating, error paths, coverage guarantees); MCP Inspector
  load verification; read-only post-install smoke script; 10-question
  read-only eval file (`evals/questions.xml`).
