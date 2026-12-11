# Decision log

Non-obvious decisions made while building the FluentCRM + FluentCart MCP server.
Newest entries at the bottom. Each entry: what was decided, why, and what it
affects. A future session should be able to reconstruct the project's shape
from this file plus `PROJECT_MAP.md`.

---


## 2026-07-16 — Phase 0: repo audit

**State found:** the repo contained only the FluentCart Dev Kit bootstrap
committed earlier the same day (`15d13ed`, `3e1055e`): the dev kit markdown,
a generated 380-endpoint FluentCart REST reference (`docs/api/`), the
generator (`scripts/gen-api-docs.mjs`), a weekly refresh workflow, and
WordPress-plugin-oriented `README.md`/`.gitattributes`. **No application code,
no package.json — greenfield for the server itself.**

| Existing asset | Verdict | Why |
|---|---|---|
| `docs/api/*.md` (20 groups, 380 endpoints) | **Reuse** — becomes `docs/api-reference/fluentcart/` | Complete, freshly generated from FluentCart's own OpenAPI specs; exactly the Phase 1 deliverable for FluentCart |
| `scripts/gen-api-docs.mjs` | **Refactor** — generalize to multi-product | FluentCRM's docs site (developers.fluentcrm.com) runs the *same* VitePress + per-operation OpenAPI infrastructure; one parameterized generator covers both products and any future Fluent product |
| `scripts/api-operations.txt` | **Reuse** — renamed per-product (`fluentcart-operations.txt`) | Operation inventory doubles as the coverage checklist for tool design |
| `.github/workflows/refresh-api-docs.yml` | **Refactor** — regenerate all products' references | Same weekly-refresh value, now for every product module's docs |
| `FLUENTCART_DEV_KIT.md` | **Keep as reference** (removed 2026-09-18 for the public release — an internal plugin-dev starter unrelated to the server; still in git history) | Its integration gotchas (status-update fragility, hook context arrays, list filtering params) directly inform tool implementations; its PHP snippets are WP-plugin-side and not used by the server |
| `README.md`, `.gitattributes` | **Replace** | Written for a WordPress plugin repo; this is now an npm/MCP-server repo |
| `docs/fluentcart-api-reference.md` | **Supersede** | Its hand-curated REST overview is regenerated mechanically into `docs/api-reference/fluentcart.md`; the architecture/hooks/models content stays available inside `FLUENTCART_DEV_KIT.md` |

**Stack (greenfield):** TypeScript, official `@modelcontextprotocol/sdk`,
stdio transport, Zod input validation, Vitest with mocked HTTP. Node 20+.

## 2026-07-16 — Both products authenticate with WordPress Application Passwords

Confirmed from the docs (not guessed):

- **FluentCRM** (`/raw/rest-api/authentication.md`): credentials are created
  under *FluentCRM → Settings → Rest API* (backed by a dedicated FluentCRM
  Manager account — the docs explicitly warn against using an Administrator),
  then used as HTTP Basic `username:application_password` against
  `wp-json/fluent-crm/v2`.
- **FluentCart** (generated API index): WordPress Application Passwords
  (HTTP Basic) for the admin API against `wp-json/fluent-cart/v2`; the
  `/public/*` endpoints need no auth; `/customer-profile/*` + `/checkout/*`
  use WordPress cookie+nonce (browser session) and are **not usable** with
  Application Passwords.

Consequence: the server takes one site URL plus per-product Basic credentials
via env vars. Details in `docs/api-reference/auth.md`.

## 2026-07-16 — One parameterized docs generator for all Fluent products

`developers.fluentcrm.com` exposes the same machinery as `dev.fluentcart.com`:
sidebar links matching `operations/<group>/<slug>`, per-operation OpenAPI 3
specs (FluentCRM at `/openapi/<group>/<slug>.json`, FluentCart at
`/openapi/public/<group>/<slug>.json`), and — on FluentCRM — raw markdown at
`/raw/...`. `scripts/gen-api-docs.mjs` therefore becomes a product-config
table + shared pipeline. Each product's config: docs host, spec base path,
discovery URLs, REST namespace, output dir, operations file.

The generator also emits `<outDir>/endpoints.json` (machine-readable:
group/slug/operationId/method/path/summary per endpoint). That file is the
backbone for: the overview tables in `docs/api-reference/<product>.md`, the
Phase 2 endpoint→tool coverage map, and an automated coverage test asserting
every documented endpoint is reachable through some tool.

## 2026-07-16 — FluentCRM inventory snapshot

319 endpoints across 28 groups (includes FluentCampaign Pro groups such as
`recurring-campaigns`, `campaigns-pro`, `sms`, `abandon-carts`,
`commerce-reports`, `pro-settings`). Largest groups: settings (38),
campaigns (32), funnels (31), contacts (31), sms (24).

## 2026-07-16 — SDK v1.29 (not the v2 beta)

The `main` branch of the TypeScript SDK is the v2 beta (split
`@modelcontextprotocol/server` packages). Production guidance from the SDK's
own README: stay on `@modelcontextprotocol/sdk` 1.x. We pin `^1.29.0`, Zod
`^3.25` (the SDK's required peer range), `registerTool` (the `tool()` method
is deprecated), and `moduleResolution: NodeNext` with `.js` deep imports.

## 2026-07-16 — Action names are full operation slugs

`list_orders`, not `list`. Slightly more tokens per enum, but: zero collisions
when tools merge docs groups, a 1:1 lexical match with the generated API
reference and the docs site, and self-describing tool calls in client logs.

## 2026-07-16 — Open-shaped `body`/`query`; envelope-only Zod

Fully modeling 700 request bodies in Zod would be huge and drift-prone, and
WordPress validates server-side anyway. Zod validates the envelope (action
enum, param types, pagination bounds, confirm), tool descriptions link to the
generated per-endpoint schemas, and `outputSchema` kept `data` open-shaped
for the same reason (the per-tool `outputSchema` was dropped in 1.9.0; see
2026-12-11 (later)).

## 2026-07-16 — Destructive gating: what counts

`confirm: true` is required for hard-to-undo operations only
(DELETE-method + delete/remove/detach/cancel/refund/deactivate/reset/
disconnect/regenerate/bulk slugs on writes; GETs never gate). Routine writes
(pause/resume/schedule/update) are not gated — over-gating trains users to
click through confirmations. Review pass caught two things the first
heuristic got wrong: report GETs with "refund" in the slug were gated
(fixed: reads never gate), and FluentCRM's `settings/reset-database` — a
full CRM wipe — wasn't (fixed: `reset` added). `reports/delete-report-emails`
was moved into `crm_settings` so `crm_reports` stays strictly read-only.

## 2026-07-16 — Customer-session tools ship anyway

`cart_checkout` / `cart_customer_portal` need WP cookie+nonce sessions and
will mostly 401 under Application Passwords. They exist for full endpoint
coverage (a hard requirement) with the limitation stated in their own
descriptions and in auth.md, rather than silently dropping 28 documented
endpoints.

## 2026-07-16 — Template ships as .tpl files

`src/products/_template/` uses `.ts.tpl` / `tool-map.template.json` names so
tsc, the map generator, and the registry all ignore it until a real module is
copied from it. The generator discovers products by the presence of
`tool-map.json`, so the template can never half-register.

## 2026-07-16 — Final verification outcome (19-agent adversarial review)

A five-dimension review (correctness, safety, DoD audit, docs consistency,
live stdio probing) confirmed 12 findings; all are fixed:

- **Summary shaping bug (high):** both APIs wrap single records one level
  down (`{subscriber: {...}}`); summary/field projection hit the wrapper and
  returned `{}` for every wrapped get/create/update. `shapeResponse` now
  projects the inner record (preserving the wrapper key) and falls back to
  pruning instead of ever emptying a response. Projected fields are pruned
  too, so the documented "truncates long values" claim holds.
- **`reset_system_logs` (high):** FluentCRM deletes all system logs via a
  GET. Force-gated destructive by override, and destructive actions now set
  `noRetry` so the HTTP client never auto-retries a mutating GET.
- **Mass-send gating:** sending to a whole audience is as irreversible as a
  delete. `schedule_campaign`, `resume_campaign`, `resend_*` (3), and the SMS
  schedule/resume equivalents now require `confirm: true`. Single-recipient
  sends stay ungated. (The safety-audit agent covering this died on API
  overload; the gating decision was made conservatively without it.)
  Destructive actions: 97 of 700.
- **`idempotentHint`** is now a real per-tool opt-in in the tool map
  (currently `crm_custom_fields` only) instead of documented-but-hardcoded
  false.
- **Smaller fixes:** `FLUENT_HTTP_MAX_RETRIES=0` now disables retries;
  `requestRaw` (verify_setup's probe) respects the configured timeout;
  `engines` bumped to `>=20.6` (`--env-file` requires it, README says so);
  tool-catalog examples avoid customer-session endpoints that would 401 under
  Application Passwords; TOOL_DESIGN inventory table synced to the generated
  surface (licensing 27, roles 9, products 27/23/9 split, three class cells).

## 2026-07-16 — Claude Desktop extension packaging (MCPB)

Packaged the server as an MCP Bundle (`fluentmcp.mcpb`, manifest spec 0.3,
built with `@anthropic-ai/mcpb`) so installation is drag-and-drop and
credentials live in Claude Desktop's extension settings UI instead of a
`.env` file. Decisions:

- **user_config → env mapping.** The manifest's `user_config` fields map to
  the same `FLUENT_*` env vars the server already reads — no second config
  path in code. Passwords are `sensitive: true`; optional fields default to
  `""`, which `loadConfig` already treats as "not configured", so per-product
  enablement behaves identically in both install modes.
- **Bundle contents.** `.mcpbignore` ships only `manifest.json`, `dist/`,
  production `node_modules/`, `package.json`, README, LICENSE (2.5 MB).
  `pack:extension` prunes dev deps before packing and restores them after.
- **No drift.** `gen:catalog` now also syncs the manifest's `tools` array
  (shown in the extension UI) and version from the live registry/package.json.
- The `.mcpb` artifact is gitignored; users build it with
  `npm run pack:extension` or take it from a release.

## 2026-07-16 — Single shared credential pair (user-verified FluentCRM change)

User report from a live install: current FluentCRM has **no Settings → Rest
API page** — the feature was removed as redundant because it only generated
WordPress core Application Passwords. The official docs still describe the
old flow; the live product wins. Consequence: `FLUENT_API_USERNAME` /
`FLUENT_API_PASSWORD` now configure every product (one WP Application
Password runs the whole server), the extension form is 3 fields, and
per-product `<PREFIX>_API_*` vars remain as optional overrides for scoped
setups (resolved override-first in `loadConfig`). auth.md and the generator's
FluentCRM auth note document both the current behavior and the legacy page.

## 2026-07-16 — Remote mode: token-in-URL over OAuth, stateless over sessions

The Desktop extension only exists inside the Desktop app's own conversations;
the user works across claude.ai surfaces, so remote (Streamable HTTP) is the
primary deployment now. Two shortcuts taken deliberately:

- **Shared-secret auth instead of OAuth.** claude.ai custom connectors accept
  a bare URL; a full OAuth 2.1 authorization server (DCR, consent, tokens) is
  heavy for a single-owner personal server. A ≥16-char token — accepted as a
  Bearer header or as a URL path segment (`/mcp/<token>`, because the
  connector form can't set headers) — with timing-safe comparison and an
  HTTPS-only rule documented in REMOTE.md is proportionate. Revisit OAuth if
  this ever serves more than one user.
- **Stateless transport.** `sessionIdGenerator: undefined`; a fresh
  McpServer + transport per request (~44 registrations, trivially cheap).
  No session store, restart-transparent, horizontally scalable, and immune to
  the SSE-resumability complexity of stateful mode.

## 2026-07-16 — Cloudflare Workers: fetch-native bridge, not McpAgent

Deployed target is the user's Cloudflare account (they already run one).
Workers have no `node:http`, and the SDK's StreamableHTTPServerTransport is
built around Node req/res. Rather than adopting Cloudflare's Durable-Object
McpAgent stack (extra deps, platform lock, session state we don't need), the
worker entry implements a ~60-line stateless single-exchange Transport: feed
the POST body's JSON-RPC message(s) to a fresh McpServer, collect the
response(s), reply as JSON (202 for notification-only bodies). Server-
initiated messages are dropped — correct for stateless streamable HTTP.
`loadConfig(prefixes, env)` accepting an env record (originally for tests)
made Worker vars/secrets a drop-in. `nodejs_compat` covers Buffer in the
shared HTTP client. The MCP tools available in this session could read but
not deploy Workers, and no API token was present — deployment is the user's
`wrangler login` + `npm run deploy:cloudflare`; the Worker was verified here
in local workerd via `wrangler dev` with Inspector + curl.

## 2026-07-16 — Field reports beat reference docs

Two production findings from the first live agent sessions, both now
encoded in the server:

- **FluentCart's money units are inconsistent** with its own docs: order
  totals are cents (BIGINT), but variation prices (`item_price`,
  `compare_price` — DOUBLE columns) are dollars on create/update, multiplied
  by 100 server-side. The docs' blanket "all monetary values in cents" caused
  a live 100× price write. Tool descriptions now state the units per tool;
  the generated reference inherits upstream's claim, so the tool description
  is the authoritative warning layer.
- **Validation errors must pass through verbatim.** parseWpError now
  flattens Laravel-style `errors` maps into the error message (capped at
  600 chars). The agent that hit this burned ~10 calls reverse-engineering
  ProductVariationRequest.php; one good error message replaces all of that.

## 2026-07-16 — wp_media: server-side sideloading instead of multipart passthrough

Product photos couldn't get into WordPress through the tool surface:
FluentCart's own `/upload-editor-file` needs a multipart file, and raw binary
doesn't travel through JSON tool calls. The fix is a server-level `wp_media`
tool (like verify_setup — WordPress core `/wp/v2/media` is outside both
Fluent namespaces, so it stays out of the generated product maps and the
coverage test): `upload_from_url` fetches an image server-side and sideloads
it, then optionally sets title/alt. Guards: http(s)-only with
private/loopback hosts refused (the fetch runs with the Worker's network
position), image/* content types only, 15 MB cap. Registers only when
credentials exist. Verified live: migrated the Lilly print photo from
Shopify's CDN into the production media library (attachment 92413) in one
tool call.

## 2026-07-17 — Individualized tools + the fast map (0.7.0)

The 45 action mega-tools were slow for sessions to learn: picking one
operation meant parsing a 30-signature `action` enum description, and the
generic `id`/`path_params` envelope hid what each call actually needed.
Requirement: every tool individualized (fast to find, fast to use) plus a
fast map explaining the whole surface.

- **One tool per operation** (default; `FLUENT_TOOL_MODE=grouped` restores
  the legacy surface for clients that can't handle ~700 tools). Names are
  `<area>_<operation>` with words the area already carries stripped via
  crude stemming (`crm_contacts_create`, `cart_orders_refund`); colliders
  keep their full action name (`crm_contacts_delete_contact` vs
  `crm_contacts_delete_contacts`). Deterministic, unique (proof sketch in
  `individualNamesFor`), ≤ 64 chars — all test-enforced. Schemas carry only
  what the operation uses; path placeholders become named *required*
  params; annotations became accurate per operation (reads really say
  `readOnlyHint: true` now).
- **The fast map is three layers**: MCP `instructions` (naming rule +
  conventions, read at connect), the `tool_map` tool (~50-line area
  overview → per-area drill-down → keyword search, registered even when
  nothing is configured), and generated `docs/TOOL_MAP.md`. Rationale: an
  index a session can *call* beats 700 descriptions it would have to read.
- **Shared executor, two registrations.** `makeHandler` (grouped) and
  `makeActionHandler` (individual) both funnel into one `executeAction` —
  gating, path substitution, pagination, shaping stay single-sourced, and
  the grouped surface costs nothing extra to keep.
- `wp_media` split the same way (`wp_media_upload_from_url` / `_get` /
  `_list`); `verify_setup` was already individual. The .mcpb manifest lists
  only the always-present built-ins (`tools_generated: true` covers the
  product tools) and gains a Tool Surface user-config option.

## 2026-07-17 — 0.7.1 audit: what the review caught

Eight independent review angles (line-by-line, removed-behavior,
cross-file, reuse, simplification, efficiency, altitude, conventions) over
the 0.7.0 diff. Lessons worth keeping:

- **Schema-validated surfaces fail silently.** The SDK strips undeclared
  arguments, so dropping `page`/`per_page` from non-list GETs didn't error —
  it returned page 1 as if it were page 2. When narrowing a schema, grep for
  what the old surface accepted and prove each removal harmless.
- **Error advice is part of the contract.** The shared executor's
  "pass id/path_params" recovery text survived into a surface with neither
  parameter — an unfollowable instruction is a retry loop. Recovery text
  must be generated from the same schema the caller sees.
- **Stateless entry points make startup cost a per-request cost.** The
  Workers bridge rebuilds the McpServer per POST; 705 registrations cost
  40ms until names/schemas/map data were memoized at module scope (9ms
  after). Anything computed from module-lifetime singletons should be
  cached as such.
- **Names are external API.** The stemmer is a heuristic; a heuristic tweak
  is a global rename. Mitigations shipped: `toolName` operationOverride to
  pin names, and the committed generated TOOL_MAP.md making renames
  diff-visible.
- **Copies drift immediately.** The built-ins' metadata existed in three
  places for less than a day and already disagreed. The map data now has
  one builder (`serverArea`/`mapAreasOf`) consumed by runtime, docs
  generator, and manifest.

## 2026-07-17 — Locked tools: a safety tier above confirm (0.8.0)

Field request after reviewing the 98 confirm-gated tools: `confirm: true`
is a speed bump, not a wall — a confused session produces it as easily as
any other argument. Added server-side locks that refuse unconditionally in
both tool modes (grouped mode matches by each action's canonical
individual name via `ToolRuntime.canonicalNames`, avoiding an import
cycle).

- **Default lock list** (six, chosen for zero legitimate agent use):
  `crm_settings_reset_database` (full CRM wipe),
  `crm_contacts_delete_contacts` (audience-wide delete),
  `crm_settings_delete_rest_key` (self-lockout),
  `crm_settings_test_delete_request` (diagnostics resolver),
  `cart_settings_disconnect_payment_method` (stops checkout revenue),
  `cart_licensing_regenerate_license_key` (breaks customers' activations).
- **Deliberately NOT locked**: the generic bulk-action tools
  (`crm_contacts_bulk_action`, `cart_products_do_bulk_action`, …) — bulk
  tagging is a flagship use case ("tag everyone who bought X") and runs
  through exactly those tools. They stay confirm-gated; locking them is
  one env edit away.
- **Visible, not hidden**: locked tools stay registered with 🔒 in
  descriptions/tool_map/TOOL_MAP.md so a session gets an explicit refusal
  naming FLUENT_LOCKED_TOOLS rather than a mystery missing tool.
- `FLUENT_LOCKED_TOOLS` semantics: comma list REPLACES the default;
  `default` token expands it; `none` disables. Unset = default six.

## 2026-07-24 — WordPress snippets live in the repo but outside the product

Request: put the live FluentCRM subscriber count into Elementor so the
site's vanity number stops being hardcoded. The natural home for that code
is WordPress, not this server — it needs FluentCRM's PHP models and
Elementor's dynamic-tag API in-process, and going through the REST surface
this server wraps would be a network round trip to reach data already
sitting in the same database.

So `snippets/` is a deliberate exception to "this repo is the MCP server":
version-controlled and reviewable here, executed on the WordPress site.

- **Excluded everywhere the product is assembled**: outside `tsconfig`'s
  `src/**/*.ts`, ignored by the generators, and added to `.mcpbignore` so
  it can't land in the shipped extension.
- **Snippet, not plugin.** A plugin would need packaging, a zip, and an
  update path. Snippet managers (WPCode, Code Snippets) are already how
  this site carries custom PHP, and a single file is reviewable in one
  screen.
- **The dynamic-tag class is declared inside the
  `elementor/dynamic_tags/register` callback**, not at file scope. It
  extends `\Elementor\Core\DynamicTags\Tag`, which doesn't exist until
  Elementor loads — a top-level `extends` fatals the whole site the moment
  Elementor is deactivated or mid-update. The `class_exists` guard around
  it covers snippet managers re-evaluating the code on save.
- **Rounds down by default** (86,362 → `86.3K`, not `86.4K`): a marketing
  number should never claim more than the CRM actually holds.
- **Never caches a zero.** A transient hiccup or half-loaded FluentCRM
  would otherwise pin the site to "0 subscribers" for the full hour TTL.
- **Tested by harness, not by `npm test`.** There's no PHP test runner
  here and pulling one in for ~150 lines isn't worth it. `snippets/tests/`
  holds two plain-PHP harnesses that stub WordPress, Elementor and
  FluentCRM — 63 assertions covering every format/rounding combination,
  graceful degradation when either plugin is absent, and re-registration
  on snippet save. Run them with `php snippets/tests/*.php`; they need
  nothing installed.

## 2026-07-24 — Emails-sent stat forced a stale-while-revalidate cache

Adding "Total Emails Sent" to the Elementor snippet looked like a copy of the
subscriber tag until the numbers were checked. FluentCRM computes both the
same way — `Stats::getCounts()` runs `Subscriber::where('status',
'subscribed')->count()` and `CampaignEmail::where('status', 'sent')->count()`
— but on this site those are 86k rows and **15.5M** rows. FluentCRM's own
dashboard warns once `fc_campaign_emails` passes 400,000; we're at 38x that.
The table has a `(status, scheduled_at)` index, so the count uses it, but it
still walks 15.5M index entries. Seconds, not milliseconds.

A one-hour transient would therefore hand one unlucky visitor an
outright slow page every hour. So the cache was reworked rather than copied:

- **Values live in an autoloaded option, not a transient.** Read on nearly
  every render, two integers — cheaper as part of the autoload query than as
  its own lookup, and it survives object-cache flushes so there is always
  something to serve.
- **Stale serves the old number and schedules a cron refresh.** The only
  inline recount is the first one ever. An `admin_init` primer usually
  absorbs even that, so it lands on a logged-in admin rather than a visitor.
- **Past 4x the TTL we recompute inline anyway** — the safety net for sites
  running `DISABLE_WP_CRON` with nothing replacing it, where the background
  refresh would otherwise never fire and the number would freeze forever.
- **Invalidation marks stale instead of deleting.** Deleting would force the
  next visitor to pay for the recount; flagging keeps the old value on screen
  while cron does the work. The flag is only written when not already set, so
  importing 10,000 contacts writes the option once, not 10,000 times.
- **Emails-sent is deliberately not hooked to a send event.** That would fire
  once per recipient mid-campaign. It rides its 6-hour TTL instead.
- **Registry-driven.** `mag_fcrm_stats()` maps key to TTL and callback; one
  abstract `MAG_FCRM_Count_Tag` carries every control. A third stat is a
  registry entry plus an 8-line subclass.

Harnesses grew to 112 assertions, the new ones asserting the thing that
actually matters: that a request which *could* serve a stale number never
runs the query. They count callback invocations to prove it.

## 2026-07-29 — The refresh pipeline shipped docs without shipping code (0.9.0)

A scheduled "Refresh API docs" run failed and mailed a red build. The failure
in the email was the least interesting thing in it. Unpicking the run turned
up four independent breakages stacked on one pipeline, and one design flaw
that is still open.

**What actually broke, innermost first.**

- **The refresh only ever regenerated *docs*.** `gen-api-docs.mjs` rewrites
  `docs/api-reference/`; `gen-endpoint-maps.mjs` turns that into
  `endpoints.gen.ts`. The workflow ran the first and never the second, and
  nothing tied them together. When FluentCart reworked its tax API — 7
  operations dropped, 8 added around per-country OSS rates and per-product
  overrides — the docs recorded it and the server did not. Seven tools went
  on advertising routes upstream no longer serves. Regenerating fixed it (the
  `tax` group needed no override edits); 700 endpoints, 705 tools, 97
  destructive.
- **`gh pr create --base main` in a repo whose default branch was not
  `main`.** It had never succeeded, so nobody had learned it was wrong. The
  base now comes from `github.event.repository.default_branch` — which is
  what let the same workflow keep working through the rename to `main` an
  hour later, verified by a dispatch that read `BASE_BRANCH: main`.
- **Actions could not open PRs at all.** "Allow GitHub Actions to create and
  approve pull requests" is off by default on new repos. Repo setting, not
  code — so the step now fails naming the setting and linking a compare URL,
  and says the docs are already pushed. A workflow that cannot fix its own
  blocker should at least explain it.
- **The deploy workflow pinned Node 20; wrangler v4 requires 22.** It got
  through install and 244 tests, then died in one second. `package.json`'s
  `engines` floor (`>=20.6`) describes the server, not the deploy toolchain —
  the pin now carries a comment saying not to "correct" it back.

**Two guards failed at their own job, both worth more than the fixes.**

- **The coverage test null-dereffed on exactly the drift it exists to
  catch.** `byOp.get(def.op)!` on a dropped operation reported "Cannot read
  properties of undefined" — no tool, no operation, nothing actionable. It
  now fails with `cart_tax.get_oss_country_rates maps tax/get-eu-tax-rates,
  absent from the documented inventory`. Verified by reintroducing the drift
  deliberately.
- **A hardcoded `704` across four test files.** Six of eight failures were
  that one number. Those tests assert *one tool per operation plus built-ins*
  — a relationship — written as a literal that a weekly upstream refresh
  invalidates. Now derived from the committed inventories. Still a real
  assertion: `endpoints.json` and `endpoints.gen.ts` are separately
  committed, so a stale generated file fails. It just no longer breaks four
  unrelated files whenever Fluent ships an API change.

**The refresh used to open a PR when nothing had changed — now fixed.**
Change detection is `git status --porcelain`, and every regeneration rewrote
a `scraped:` datestamp. PR #9 was exactly that: dates moved 07-27 → 07-29,
counts identical at 381/319, not one operation different. Left as a weekly
no-op PR it would have been worse than clutter — noise trains you to
rubber-stamp the diff, which is the failure mode that let the tax drift sit
unnoticed above.

`gen-api-docs.mjs` now writes a stamped file only when today's run would
change something other than the stamp. The test is exact rather than a
date-shaped regex over the diff: re-render with the date already committed,
and if that reproduces the file byte-for-byte, the stamp was the only thing
that would have moved, so leave the file alone. Judged per file — a run can
restamp `endpoints.json` while the overview keeps its old date, because the
question is only ever "did *this* file's content move".

That also makes the field honest. `scraped:` now means the date the content
was actually captured; a later run returning identical bytes recaptured
nothing and has no business claiming otherwise.

Verified against live upstream both ways: a stale stamp over unchanged
content leaves the files untouched, and a doctored inventory is rewritten
*and* restamped.

## 2026-08-16 — Writes that describe what they did (merge mode + verification)

A field report from building two 37-email sequences on the live site: a
partial `crm_sequences_update_email` body — just new timings — returned
`{"ok": true, "status": 200}` and wiped the email's `title` and
`settings.template_config`. The Fluent update endpoints are full replaces
that report 200 either way, and an agent reasonably assumes MCP write tools
merge. The response even contained the evidence (`"title": ""`) and the
connector still said success. The report's framing is the design principle
adopted here: *make writes self-describing, so the caller can tell what it
just did to the data.*

**Merge is the default, and pairing is structural, not configured.** A
PUT/PATCH merges when the same spec registers a GET on the identical path —
no per-endpoint opt-in list to maintain, and the rule is honest by
construction: merging requires reading the current record, so it exists
exactly where a read exists (27 actions across both products). The executor
reads, deep-merges the partial body onto the record, writes, re-reads, and
diffs. Body-shape alignment is inferred, not guessed: wrapped
(`{"email": {…}}` on both sides), record-shaped (top-level `id`), and
flat-body-vs-wrapped-GET each hydrate differently, and anything else passes
through untouched with a note — degrading to today's behavior plus
verification, never to invented shape.

**Verification separates intent from effect.** The diff is classified
against the caller's *original* body, not the merged one: changes outside it
become warnings ("field was not in your request body"), supplied values that
didn't land become warnings, and a write whose supplied values all differ
from the record yet changed nothing is an error — the
`create_sequence_email`-class ignored-body bug can no longer return
`ok: true`. Derived-column recomputes (sequence `delay` from
`settings.timings`) intentionally warn: the noise is the confirmation.

**Costs accepted.** A merge-capable write is now three HTTP round trips
(read, write, verify-read). The report that motivated this spent hours
undoing one silent replace and fell back to raw SQL over SSH; two extra
GETs per write is cheap against that. `mode:"replace"` keeps full-PUT
semantics available but confirm-gated — the dangerous default became the
explicit choice. `dry_run` and `if_unmodified_since` fell out of the same
read-before-write machinery nearly for free.

**Sequence timing got its own tools instead of more prose.** `delay` being
absolute-from-enrollment (not relative to the previous email) was only
discoverable by reading FluentCampaign Pro's source over SSH. The bodyNotes
now state it, but the real fix is `crm_sequences_preview_schedule` /
`crm_sequences_validate` — a computed timetable and a timing linter, the
first hand-written product `extras` beside the generated surface. They are
connector-side models of the Pro scheduler (its source is not
redistributable), so they are labeled as computed and kept conservative:
they flag configs the plugin provably mishandles (empty `sending_time`
with `is_anytime: "no"`) rather than trying to emulate every branch.

## 2026-09-10 — WP Social Ninja: a product with no docs site (126 endpoints)

Third product on the server, first one outside the Fluent line — and the
first without a developer docs site, which broke the assumption the whole
docs pipeline was built on. What the playbook in EXTENDING.md calls "scrape
the API reference" had no reference to scrape.

**The live route index replaced the OpenAPI specs — with the same
loud-on-drift contract.** WordPress serves an authoritative machine-readable
inventory at `GET /wp-json/wpsocialreviews/v2` (every route, every method).
What it cannot supply is editorial: group assignments, stable slugs, human
summaries. `gen-wpsocialninja-docs.mjs` therefore carries a hand-curated
126-row operation table and *checks* it against the live index on every run —
an unmapped live route or a stale table entry fails the run with the exact
routes named, which is the same failure mode `gen-api-docs.mjs` has when a
Fluent product drifts. The table is the curation; the site is the truth.

**What the route index cannot tell you is stated, not papered over.**
Request/response body shapes are undocumented upstream (the index carries no
schemas, and the plugin source isn't reachable from this repo). The generated
reference says exactly that and prescribes the read-first workflow: fetch a
record with `detail:"full"`, mirror its shape. Nine GET+PUT path pairs
(settings, shoppable feed, review forms, managers, notifications, chat-widget
and template meta) get merge-mode writes with post-write verification for
free from the pairing rule — which matters *more* here than for the Fluent
products, precisely because nobody documented which fields a partial PUT
would clear.

**Auth was verified live, not guessed:** anonymous calls to admin routes
return WordPress's standard capability-check `rest_forbidden` 401, so
Application Passwords work exactly as they do for FluentCRM/FluentCart, and
the shared `FLUENT_API_*` pair enables the product with zero new
configuration.

**One new default lock:** `social_settings_delete_all_data` erases every
review, testimonial, template, and setting the plugin owns — the same
no-agent-use class as `crm_settings_reset_database`, so it ships locked.

**Costs accepted.** The operation table is 126 rows of hand-maintained
editorial that the Fluent products get from their spec scrapes; the weekly
docs refresh does not cover it (refreshing requires a live site, so it stays
a manual `node scripts/gen-wpsocialninja-docs.mjs` run). Summary-field lists
are best-effort guesses that degrade to generic pruning when a field name is
wrong, because no schema exists to check them against.

## 2026-09-10 — Fluent Forms: the docs said nonce, the source said capability

Fourth product, 91 endpoints in 7 areas. Two things made it different from
the three before it.

**The docs claimed an auth model the plugin does not implement.** Every page
of Fluent Forms' endpoint reference states `Auth: X-WP-Nonce header` and
shows `curl -H 'X-WP-Nonce: <nonce>'`. Taken at face value that kills the
integration outright — a server holding an Application Password cannot mint a
WordPress nonce, so every one of the 91 tools would 401. Rather than trust it
or guess around it, the claim was checked against the plugin source: routes
attach policy classes, every policy resolves to `Acl::hasPermission()` →
`current_user_can()`, and `Acl::verifyNonce()` opens with
`if (!wp_doing_ajax()) return;`. No nonce is ever evaluated on a REST
request. The docs are describing their own admin UI, which is
cookie-authenticated and therefore *needs* a nonce — the same
docs-describe-the-UI confusion that made FluentCRM's "create an API key" page
look mandatory in July. `auth.md` now records the finding with the file
references so the next reader doesn't re-derive it. The general rule this is
the second instance of: **a docs page describing how the vendor's own
JavaScript calls an API is not a statement about the API's auth model.**

**Inventory came from two sources because neither alone is complete.** The
docs site publishes an auto-extracted route reference (method, path,
`Controller@action`) — real editorial the WP Social Ninja route index could
not supply, and the source of every slug and summary here. But it is
generated from a released tag: it lists 84 operations while the live site
serves 91, the extra 7 being Pro licensing and the newer MCP-adapter routes.
So the docs supply the names and the live index supplies the truth, and
`gen-fluentforms-docs.mjs` fails loudly when they diverge from the committed
table.

**Two endpoints are locked, not merely gated.**
`POST /suggested-plugins/install-plugin` reads `plugin_slug` straight from
the request, passes it to `plugins_api()` and installs the result — an
arbitrary plugin from wordpress.org, with no allowlist restricting it to the
"suggested" set the name implies. With `activate-plugin` beside it, that is
install-and-execute-new-code on the site, which belongs in the same
no-agent-use tier as `crm_settings_reset_database` rather than behind a
confirm an agent can satisfy on its own.

**`POST /form-submit` is gated despite being neither a delete nor a reset.**
It is the public front-end submission endpoint: calling it creates a genuine
entry and fires notification emails, integration feeds and payment
processing. "Hard to undo" is about consequences reaching the outside world,
not about SQL, so it takes `confirm: true` like a refund does.

**The area budget bound the design.** 53 areas existed; the coverage test
caps the surface at 60. Seven areas for 91 endpoints was the constraint's
answer, not a coincidence — `managers` and `roles` merged into
`forms_admin` with global settings and licensing, and five small groups
(logs, search, notices, plugin helpers, MCP settings) merged into
`forms_utilities`. The cap is now exactly met, so product five forces a real
decision: consolidate further, or raise a ceiling that was set when the
server had two products. That decision was deliberately left to the session
that actually needs it, with the reasoning recorded here rather than
pre-empted by quietly widening the bound now.

## 2026-09-10 — FluentCommunity (274 endpoints), and retiring the global area cap

Fifth product, and the one that made the area budget's flaw concrete.

**The cap measured the wrong thing.** `coverage.test.ts` capped the whole
server at 60 areas. Four products landed on exactly 60, so FluentCommunity
could not be added at any level of consolidation — even collapsing it into a
single 274-endpoint area would have failed. That is a cap that fails on
breadth rather than on sloppiness. Per TOOL_DESIGN principle 2 the budget
exists so the `tool_map` overview stays scannable in one read, and the thing
that actually threatens that is one product fragmenting into thin areas. A
site also only ever sees areas for the products it has configured, so the
global total was never what a session faced. The rule is now **per product
(≤ 25 areas)** — the discipline that bites: FluentCart fits 381 endpoints
into 22, FluentCommunity 274 into 8 — with the floor of 30 kept and a loose
absolute ceiling of 100 as a smoke alarm. The previous session deliberately
left this decision rather than widening the bound pre-emptively; this is that
decision, made with the reasoning attached rather than as a number bump.

**274 operations were named by derivation, not by hand.** Hand-writing 274
slugs and summaries invites transcription errors, so the table was derived
from the live route index with rules (tail tokens that are really verbs —
`join`, `leave`, `react`, `duplicate`, `bulk-import` — become the verb;
collection vs item decides list/get and create/save; item paths singularize
the resource), then a review pass fixed the ~90 that still read badly
(`create-auth-settings` → `save-auth-settings`, `save-chat-groups-delete` →
`delete-chat-group`). Two names are pinned via `toolName` where the stemmer's
output was unreadable. Zero collisions, and the generator's live check makes
the whole table falsifiable.

**Member-context writes are a category the other products don't have.**
FluentCRM and FluentCart write *about* people; FluentCommunity writes *as*
one. Creating a post, commenting, reacting, joining a space, sending a chat
message and enrolling in a course all act as the authenticated user, so an
admin application password does not merely grant permission — it lends the
admin's persona to whatever the agent does, publicly. That is recorded in
`auth.md` as part of the auth model rather than buried in tool descriptions,
because it changes what a credential *means* here.

**Gating followed precedent instead of instinct.** The instinct was to gate
chat messages and invitations as outward-facing. The existing overrides say
otherwise: FluentCRM gates campaign sends and mass resends but leaves
`send_contact_custom_email` open. The consistent line is **mass** versus
**individual**, so `batch_create_feeds` and the four bulk member/student
imports gate, while a single post or DM does not. Checking the precedent
changed the answer, which is the point of having one.

**One safety difference from Fluent Forms worth naming.** Both products
expose a plugin installer. Fluent Forms' takes an arbitrary wordpress.org
slug and is therefore locked; FluentCommunity's validates the slug against
its own addon allowlist (`if (!isset($addons[$pluginSlug]))`), so it is
merely confirm-gated. Same-looking endpoint, different blast radius —
verified in `SettingController::installPlugin` rather than assumed from the
name.

## 2026-09-18 — Release audit: privilege changes are destructive; installers are locked

**Decision.** "Destructive" now also means *privilege- or code-changing*, not
only *data-losing*. Every operation that installs or activates plugin code,
grants a user manager rights or rewrites permissions, mints an API key, or
attaches a customer record to a WordPress login is confirm-gated. The two
FluentCart installers that fetch code by slug join the Fluent Forms ones in
the default locked list, as does FluentCRM's REST-key creation.

**Why.** The security audit's threat model is prompt injection: the content
these tools read back (notes, descriptions, submissions, posts) is written by
strangers and reaches the assistant's context. A silent "add me as manager"
or "create a REST key" is a persistence foothold, which is worse than most
deletes — a delete is visible, a standing credential is not. The confirm
gate is the same lever the client's approval prompt hangs on, so gating is
free; locking is reserved for what no session has a legitimate reason to do
through an agent.

**Also decided.** The `wp_media_upload_from_url` guard validates IP literals
by range (v4 and v6, including mapped/NAT64 forms) and re-validates every
redirect hop, but does *not* pre-resolve DNS — doing that portably across
Node and the Worker would need a resolver hook and a pinned connection, and
the honest mitigation (lock the tool or restrict egress) is documented in
SECURITY.md instead of a half-measure that claims more than it checks.

## 1.3.0 — security and correctness audit

- **Path values can no longer steer a call to another endpoint.** `.`/`..`
  path parameters were collapsed by URL parsing, so an unlocked tool could
  reach a locked one (`crm_sequences_remove_subscribers` with `id: ".."`
  sent the locked audience-wide `DELETE /subscribers`). A value equal to a
  sibling route's literal segment (`order_id: "do-bulk-action"`) reached
  that route without its confirm gate. Both are refused now, a `_method`
  query key (WordPress's method override) is refused everywhere, and the
  HTTP client refuses dot segments as a backstop for hand-written paths.
- **Locks cover every tool.** Product extras and the wp_media tools now
  honour `FLUENT_LOCKED_TOOLS`, and lock names that match no tool are
  reported at startup and in `support_report` instead of silently locking
  nothing.
- **Gating widened by 27 operations to 230.** Role and permission changes,
  a member password change, the seven FluentCRM plugin installers, marking
  an order paid or moving it to another customer, bulk product writes,
  license status/limit/expiry changes, contact imports, reconfiguring a
  live payment method, and one-off messages to real customers. This
  revises the earlier "single-recipient sends stay ungated" call (made
  without the safety review that was meant to inform it): a message to a
  customer can't be recalled, and a prompt-injected note could otherwise
  have the assistant send many from the store's own address. Test sends to
  the admin stay ungated; community chat messages stay ungated because
  gating every reply would make the chat tools unusable.
- **Merge never silently becomes replace.** A flat record without an `id`
  (a settings object) is merged as a record instead of passing the partial
  body through; when the body can't be lined up with the record's shape,
  the write is refused unless `mode:"replace"` with `confirm:true`.
- **Writes never follow redirects**, the timeout covers the response body,
  and a timed-out write says it may have been applied instead of "could not
  reach the site".


## 2026-10-10 — Developed in the UpFluent main repository, published here

Development moved into the maintainer's main UpFluent repository, alongside
the other UpFluent products, with this project's full history. This
repository stays the public home: issues, pull requests, releases, the
`latest` download that upfluent.io links to, and the Cloudflare Worker
deploy. Each publish pushes one snapshot commit (as `upfluent-bot`) and, for
a release, the `v<version>` tag that starts the Release workflow here. The
weekly API-docs refresh now runs in the main repository, so its PRs land
where the work happens. Accepted pull requests here are applied there and
arrive with the next publish.


## 2026-11-02 — Following upstream renames (1.5.0)

FluentCRM 3.3 replaced `/sms/*` with `/messaging/*` + `/whatsapp/*`, and
FluentCommunity 2.12 replaced `/analytics/*` with `/insights/*`. The old
tools are removed, not kept as aliases: they point at routes the current
plugins no longer serve, and a tool that always 404s is worse than a missing
one. The new SMS area is `crm_messaging` (not `crm_sms`) because it now
covers WhatsApp too.

FluentCommunity's insights route names its placeholder `{page}`, which
collides with the reserved pagination parameter. The route table calls it
`{pageKey}` and the live check maps the name across; only the value reaches
the URL, so nothing on the wire changes.


## 2026-11-03 — Fluent Support (253 endpoints): the docs cover a subset, the route index is the source

Sixth product. Fluent Support publishes a REST reference
(<https://fluentsupport.com/rest-api/>), but it is a single hand-written page
listing about sixty routes — tickets, customers, reports, saved replies,
mailboxes, workflows, settings, tags, products, agents — with no OpenAPI
specs. The live route index (`GET /wp-json/fluent-support/v2`) of a 2.5.0
free + Pro install serves 253 method+path pairs. Following the FluentCommunity
precedent, the inventory is the live index, curated into a table and named
from the plugin's own route files (`app/Http/Routes/api.php` and
`app/Modules/*/routes.php` give controller and method names for the free
routes; the Pro-only modules are named from their paths). The official page
is cited for auth and as the body-shape reference for the routes it covers.

**Three auth contexts, one credential.** Most routes are agent or admin
policies and behave like the other products. Two groups do not. The
customer-portal routes (`customer-portal/*`, `me`, `ticket_file_upload`,
`options/countries`, and the `auth` group) run under `PortalPolicy`: they act
as the signed-in *customer*, so an admin credential does not pick a customer —
it is whoever that WordPress user is in the customers table — and the portal
login routes check the portal's own nonce. The public receivers (`public/*`,
`mail-piping/*/push/{token}`) authenticate by per-integration token and exist
for Telegram, Slack, Twilio, Help Scout, Dropbox, Google and mail piping to
call. Both are kept in the surface for completeness (the coverage contract is
every live route), gathered into `support_portal` and `support_utilities`, and
recorded in `auth.md` rather than in tool descriptions, as with
FluentCommunity's member context.

**Gating followed the two existing lines.** *Mass versus individual*: bulk
ticket actions, bulk replies, the mailbox ticket move, manual workflow runs
and the ticket importer gate; a single reply, close or re-open does not.
*Privilege or code change*: creating an agent and updating one (role and
permissions live on the same route) gate, as do the FluentCRM and MCP-adapter
installers, the MCP toggle, and the two remote-portal credential routes
(connection key, token rotation). Merge and split gate as irreversible data
moves. Nothing new is locked by default: the two installers install a fixed
plugin (fluent-crm, the MCP adapter) rather than an arbitrary slug, which is
the line the lock list draws.

**`rest-test` and mail piping are `any`-method routes.** The router registers
five methods on one path; each is its own operation so the live check stays
exact, and the DELETE variants are confirm-gated by the DELETE rule even
though they are harmless — a consistent rule beats a special case.

## 2026-11-19 — FluentBooking (seventh product)

**Source: the official REST reference, curated.** FluentBooking publishes
hand-written module pages at <https://developers.fluentbooking.com/rest-api/>
(no OpenAPI specs) covering free and Pro routes. The inventory is curated from
those pages into `scripts/gen-fluentbooking-docs.mjs`, with paths exactly as
documented and slugs named from the operation titles. The Payments page lists
`GET /calendars/{id}/events/{event_id}/payment-settings` twice (the core and
Pro handlers of one route); it is one operation, so 139 operations from 140
doc rows. The generator keeps the live drift check of the other generators
(`--site`); it was not run for this release because the building session
could not reach a FluentBooking site, so the first `--site` run may rename a
path placeholder or add a route the docs omit.

**Areas follow what a host does, not the docs' 18 modules.** Calendars (with
sharing), event types (details, limits, assignments, fields, availability),
notifications (email, SMS, webhooks, integration feeds), meetings (the docs'
"schedules" plus the admin booking routes: create, reschedule, slots),
availability schedules, integrations (global and per calendar), payments,
settings (with hosts) and read-only reports: 9 areas. "Schedules" became
`booking_meetings` because FluentBooking's "schedules" are booked meetings
while "availability" holds the working-hours schedules; the docs' own word
would have confused the two.

**Gating.** DELETEs and the disconnects gate by rule. Added: the site-side
MCP settings and MCP-adapter installer (second AI surface), team member
permission changes (privilege), payment transaction edits (money), and
resending a confirmation email (a one-off message to a real person, as in
FluentCRM). Creating, rescheduling and patching a single booking stay
ungated, like a single Fluent Support reply. `booking_settings_install_plugin`
is locked by default: the docs don't say which plugin it installs, so it is
treated like the arbitrary-slug installers in Fluent Forms and FluentCart
until a live check shows otherwise.

## 2026-11-19 — Update notice instead of auto-update

No install path updates itself: a `.mcpb` installed by hand is re-installed
by hand, a config-file install is rebuilt, and every remote connector is the
user's own deployment. Users had no way to learn a release existed short of
revisiting the download page. The server cannot replace itself in any of
the three, so it reports instead.

- **Source:** `GET api.github.com/repos/<this repo>/releases/latest`,
  `tag_name` only. The Release workflow creates that release for every
  version, so no extra publishing step exists to forget.
- **Where it shows:** the top of the `tool_map` overview (the tool most
  sessions call first), `verify_setup` (text and a structured `update`
  block) and the version line of `support_report`. Not in the MCP
  `instructions`: those are sent at initialize, and waiting on a third-party
  host there would delay every connection.
- **Never in the way:** three second limit, one request a day shared by
  every server in the process (the remote transports build one per
  request), a failed lookup is retried after an hour, and every failure is
  silent. Unauthenticated GitHub API calls are rate-limited per IP, so a
  shared egress address (Cloudflare Workers) may get no answer; then there
  is simply no notice.
- **Privacy:** the request carries the server version and nothing else.
  `FLUENT_UPDATE_CHECK=off` disables it. Only plain `x.y.z` tags count, so a
  pre-release never prompts an update.
- `tool_map` keeps `openWorldHint: false`: its answer is still built from
  local data; the lookup only adds a line above it.

## 2026-12-06 — Affiliate links in server text (1.7.2)

The project earns through the WPManageNinja affiliate links in the README.
The server now uses the same links in two places, and nowhere else:

- `verify_setup`, on a product that is `not_installed`: the line the server
  writes itself ends with "Get <product>: <link> (affiliate link)". Only
  there, because that is where a user actually needs the product. Not on
  `plugin_missing` or auth failures, where the plugin is present and the
  problem is something else.
- The MCP `instructions`: one sentence listing the links, asking the
  assistant to use them if it links a product site and to say they are
  affiliate links. It governs which link, never whether to recommend: an
  instruction that steers an assistant toward recommending products would
  be promotional manipulation of the model, which directory policies and
  users rightly reject. The assistant may still ignore it; that is accepted.

Links live in `src/core/affiliate.ts` (one per product, tested against the
product registry) and match `branding/affiliate-links.txt` in the hub.

## 2026-12-07 — FluentAffiliate (eighth product)

**Source of truth: the live route index plus the free plugin's route file.**
FluentAffiliate publishes no REST reference or OpenAPI. The route index
(`GET /wp-json/fluent-affiliate/v2`, free + Pro, read from marriageaftergod.com
on the day) lists 116 operations once the namespace root is dropped and the
index's repeated registrations are collapsed by method and path. The free
plugin (1.8.0, WordPress.org) holds 74 of them in `app/Http/Routes/api.php`,
which gave the controller and method names, the policies and the validation
rules for the money operations; the other 42 are Pro, whose source is not
public, so they are named from the paths and their notes say "named from the
route" or "not documented" instead of describing behaviour. The
generator keeps the live drift check; it ran clean (`--site`). Limit: the
index shows only the routes enabled on that site.

**Areas follow what an operator does:** affiliates (with their FluentCRM
contact), referrals with visits, payouts with PayPal, groups with creatives,
settings, administration, the portal, and read-only reports: 8 areas. The
repo-wide area ceiling in `tests/coverage.test.ts` was a loose smoke alarm
(100) that the total hit at eight products; it is raised to 120 rather than
merging unrelated areas, since the per-product cap (25) is the real rule.

**Gating follows money, privilege, code and data.** Gated (33): process
payout, setting a transaction processing or paid, marking all paid, removing a
transaction, the four PayPal operations, creating, updating and deleting a
referral (a commission drives what the next payout owes), program-wide
referral settings (rates, cookie, payout method), managers, license, the
PayPal connection, webhook and connected-site changes, the plugin's own MCP
switch and the FluentHub turn-on, migrations, and every DELETE. Not gated:
creating an affiliate, changing one's status, rate or details, renaming a
payout (the controller only updates the title and description), the payout
dry check, CRM tags and lists, and ordinary settings. Locked by default:
`affiliate_admin_install_addons` and `affiliate_admin_install_mcp_toolkit`
(they fetch and run plugin code, like the other installers) and
`affiliate_admin_wipe_data` (truncates every table; the controller also wants
the text `WIPE ALL DATA`).

**Writes that clear or disable on a missing key require it.** Read from the
free controllers: the CRM tag and list updates are syncs (an empty or
misspelled key would strip every tag or list from the affiliate's contact),
`update_feature` and `update_integration_status` save `no` when `is_enabled`
is left out, and the program referral settings and the email settings are
replaced as sent. Each now fails fast without its key
(`tag_ids`, `list_ids`, `is_enabled`, `integration`, `config`,
`referral_config`, `settings`, `email_key`, `migrator`) instead of reaching
production with a body that silently clears something. Affiliate groups and
creatives are stored as generic meta rows, so they get no summary projection.

**Unverified, said so in the summaries and docs:** what
`settings/paypal-payouts/webhook` does (registers or receives), what
`settings/connected-sites-config/issue` returns, and whether the Pro settings
reads (`get_paypal_payout_settings`, `get_connected_sites_config`,
`get_license`, `get_captcha`) return stored secrets. Both operations are
gated; the reads are listed in SECURITY.md as possibly secret-returning.

**Portal.** `portal/*` runs under `UserPolicy` and acts as the Application
Password's own user, like Fluent Support's customer portal: it is not an
administrator view of all affiliates.

**Native MCP.** FluentAffiliate itself has MCP settings routes (turn MCP on,
enable the FluentHub server, install the toolkit), so the README's comparison
now says so for it and for FluentBooking. What those expose is not documented
and was not checked.

## 2026-12-07 — FluentBooking: three FluentCart payment routes the docs omit

Running the FluentBooking live drift check for the first time (it was logged
as "run before releasing" in 1.7.0 and never ran) reported three live routes
missing from the inventory and no stale entries. They are not on
developers.fluentbooking.com but are in the free plugin (2.6.0,
`app/Services/Integrations/FluentCart/Http/cart_api.php`), loaded when the
FluentCart integration is active, so the names, policies and body shapes are
read from source, not guessed: `POST /calendars/{id}/events/{event_id}/cart-settings`
(`CalendarPolicy`), `GET /integrations/options/cart-products` and
`POST /integrations/create/cart-product` (`SettingsPolicy`, the latter also
needs FluentCart's create-products permission). They join `booking_payments`
(13 operations), alongside the WooCommerce product list.

**Gating.** Saving cart settings sets the event type to `cart` or `free`
(`enabled` defaults to `no` when omitted, so a body without it would silently
make a paid event free), and creating a cart product publishes a purchasable
FluentCart product at the given price (a missing `price` creates a free
one). Both are gated and refuse without `settings` / `title` and `price`. The
sibling `update_event_settings` (other payment drivers) stays ungated as
shipped in 1.7.0; whether it should match is open. The product list is a
read. The area note no longer says every payment operation needs Pro.

## 2026-12-07 — FluentAffiliate Pro corrected from the developer docs (1.8.1)

The vendor's `fluent-affiliate-developer-docs` repo (generated from the plugin source, one OpenAPI file per operation, 116 operations matching ours exactly) replaced my route-named guesses for the 42 Pro operations. Corrections: `paypal-batch` is recovery of a lost batch, the PayPal webhook route registers it, PayPal and captcha secrets are masked, and `issue-connected-site` mints a token, so it is locked by default (17 locked). Owner also asked to gate `booking_payments_update_event_settings` like the new cart-settings write (330 gated). Request bodies are still undocumented (no schemas), so notes say so where that holds.

## 2026-12-07 — FluentAffiliate Pro bodies read from the plugin source (1.8.2)

The vendor docs have no request-body schemas, so the owner asked to verify the Pro write bodies. Writing to the production site to find out was rejected (managers, license and connected sites are privilege and credential changes); instead the installed Pro 1.8.0 controllers on the owner's site were read (read-only, through WP-CLI) for their `getSafe`/`validate` calls, via a temporary file in uploads that was deleted afterwards. Result: nine operations now state their exact body and require its key fields. Not verified by a live write; shapes come from source.

## 2026-12-11 — FluentPlayer, lean mode, and a WordPress plugin edition

Owner asked for FluentPlayer, a lighter tool surface with the same functionality, a WordPress.org-submittable plugin, and to keep the hosted version. FluentPlayer has no REST reference, so the inventory is the live route index of the owner's site (161 operations) with names from the free plugin's route file, like FluentAffiliate. Lean mode is opt-in (`FLUENT_TOOL_MODE=lean`, `/mcp/<token>/lean`): the default stays `individual` so existing connectors do not change. The runner is split by class (read/write/destructive) rather than one `run` tool, so MCP annotations stay truthful and clients still prompt before destructive calls. Dropping the per-tool `outputSchema` (53% of the individual `tools/list`) was considered and left to the owner. The WordPress plugin (`plugins/all-in-one-mcp-for-fluent-suite`) is not a port of this server: it registers six WordPress abilities served by the official MCP Adapter plugin and runs each operation in-process with `rest_do_request()` as the connected user; its operation list is generated from this server's maps (`bin/gen-catalog.mjs`, checked in `mcp-ci.yml`). It leaves out merge-mode updates, read-backs, the CRM helper tools and the site-root FluentCart licensing routes.

## 2026-12-11 (later) — No per-tool outputSchema; hosted connector on lean

Owner: drop the per-tool `outputSchema` and switch the hosted connector to lean. The shared output shape was 53% of the individual `tools/list` (6.8 MB → 3.2 MB without it) and told the model nothing the one-line summary and the JSON in the text block do not; `structuredContent` is still returned, and the text block still carries the same JSON (several clients read only `content`). The small helper tools (`verify_setup`, `support_report`, CRM sequence helpers) keep theirs. Lean stays opt-in for everyone else: the owner's Worker gets `FLUENT_TOOL_MODE=lean` as a dashboard variable (`keep_vars` keeps it across deploys), not in `wrangler.jsonc`, so self-deployers keep `individual`.

## 2026-12-11 (later) — FluentCart routes the docs do not list: a committed supplement

FluentCart 2.3.5 (released 2026-12-11) and its Pro add-on register routes dev.fluentcart.com does not document (shipments, carriers, reviews, pricing rules, multi-currency, order bump templates, …), and the docs list one route no version registers (`GET /shipping/classes/{id}/profile`, 404 on 2.3.3-2.3.5 and on a live Pro site). Hand-editing `endpoints.json` would be undone by the weekly refresh, so `docs/api-reference/fluentcart/supplement.json` holds both: `endpoints` (appended, each with its `source`) and `exclude` (dropped). `gen-api-docs.mjs` merges it on every run and prints a notice when the vendor docs start listing a supplement entry, so it can be removed. The new operations go into existing areas (reviews in `cart_products`/`cart_storefront`/`cart_customer_portal`, shipments in `cart_orders`, pricing rules in `cart_coupons`) because FluentCart is at the 25-area cap. Free-plugin bodies come from the 2.3.5 source; Pro routes are route-named only (no public source) and say so. Gated: anything that spends carrier quota, emails customers, changes money or prices, stores credentials, or turns on another AI surface.
