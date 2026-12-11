# Security

## What this server is

All-In-One MCP for Fluent Suite is a thin, stateless proxy: an MCP client (Claude, Cursor, …) calls a
tool, the server turns it into one authenticated request to your WordPress
site's REST API, and returns the response. It stores nothing. It holds exactly
one secret at runtime — the WordPress Application Password you configure — plus
the shared token in remote mode.

**Whoever controls the server's credentials controls your CRM, store, forms and
community.** Read the notes below before exposing it anywhere.

## Recommendations

- **Use a dedicated WordPress user** with only the capabilities the products
  need (FluentCRM/FluentCart/Fluent Forms managers, etc.), and create the
  Application Password for that user. Revoke it in one click if anything leaks.
- **Remote mode:** the URL contains the token — treat it like a password, serve
  only over HTTPS, rotate with `openssl rand -hex 32`. Tokens shorter than 16
  characters are refused. Token comparison is constant-time. Prefer the
  `Authorization: Bearer` form wherever your client supports headers: a token
  in the path lands in any access log in front of the server. The bundled
  Cloudflare config keeps Workers invocation logs off for that reason; if you
  front the Node server with nginx/Caddy, redact the request path in its
  access log. Request bodies are capped at 4 MB (413 above that). There is no
  built-in rate limit — put one at the edge (Cloudflare rule, nginx
  `limit_req`) if the endpoint is reachable from the open internet.
- **Keep your MCP client on "ask" for writes.** The server annotates every tool
  honestly (`readOnlyHint`, `destructiveHint`) and gates 401 destructive
  operations behind `confirm: true` — including every operation that installs
  or activates plugin code, grants a user manager rights or permissions, or
  mints an API key — but the human approval prompt is your client's. Seventeen
  catastrophic operations are locked by default and refuse even with
  `confirm: true` (see `FLUENT_LOCKED_TOOLS` in `.env.example`).
- **Prompt injection is the threat model.** Content the tools read back
  (contact notes, product descriptions, form submissions, community posts)
  is written by other people and reaches your assistant's context. A hostile
  note can ask the assistant to call a tool. The confirm gate, the locked
  list and your client's approval prompt are the defence — keep them on.
  The gates are keyed on the endpoint actually reached, not just the tool
  name: path values that would reroute a call (`.`/`..` segments, slashes,
  or a sibling route's literal segment such as `do-bulk-action`) are
  refused, and so is WordPress's `_method` method-override query key. The
  lock list applies to every tool, including the hand-written helpers and
  the media tools, and names that match no tool are reported at startup and
  in `support_report`.
- **Media sideloading (`wp_media_upload_from_url`)** fetches a URL the caller
  supplies. IPv4 and IPv6 literals in private, loopback, link-local, CGNAT,
  multicast and cloud-metadata ranges are refused (including IPv4-mapped and
  NAT64, 6to4 and Teredo forms), as are `localhost`, `.internal`, `.local`
  and wildcard-DNS metadata aliases, with or without a trailing dot. On
  Node, hostnames are DNS-resolved and refused if any address is private;
  redirects are followed by hand and every hop is re-checked; the body is
  streamed and aborted above 15 MB; only raster images (PNG, JPEG, GIF,
  WebP, AVIF) are accepted — never SVG — and the stored file extension
  comes from the verified content type; the site credentials are never sent
  to that URL. **Known limit:** the address is checked before the fetch, not
  pinned for it, so a DNS-rebinding host that answers differently between
  the two lookups can still reach an internal address. If the server runs
  next to sensitive internal services, lock the tool
  (`FLUENT_LOCKED_TOOLS=default,wp_media_upload_from_url`) or run it in an
  egress-restricted network. (Cloudflare Workers cannot reach private
  networks at all.)
- **Update notice.** Once a day the server sends one GET to GitHub's public
  releases API (`api.github.com`) to learn the latest version. The request
  carries the server version as User-Agent and no site, account or usage
  data; the response is read for its version tag only, and nothing is
  downloaded or installed. Set `FLUENT_UPDATE_CHECK=off` to make no such
  request, for example in an egress-restricted network.
- **Some read tools return stored third-party secrets** by design — payment
  gateway keys (`cart_settings_get_payment_method`), storage-driver
  credentials, REST keys (`crm_settings_get_rest_keys`), review-platform
  tokens, and FluentAffiliate's connected-sites and license settings
  (`affiliate_admin_get_connected_sites_config`, `affiliate_admin_get_license`;
  unverified, their Pro source is not public). FluentAffiliate's PayPal payout and captcha
  settings return secrets masked per its developer docs. FluentPlayer's
  settings, integration and video-hosting reads may include provider keys
  (email providers, Bunny, Mux, Cloudflare; unverified, the Pro source is
  not public). They land in the assistant's context like any other response. Lock
  them with `FLUENT_LOCKED_TOOLS` if your assistant's transcripts are
  retained somewhere you don't control.

## Reporting a vulnerability

Please do **not** open a public issue for security problems. Use GitHub's
private vulnerability reporting on this repository, or email
**support@upfluent.io** with "Security" in the subject. Include the affected
file/tool, a reproduction, and the impact. You will
get an acknowledgement within a few days and credit in the changelog once
fixed, if you want it.

## Scope notes

- The server never bypasses WordPress permissions: every request is
  authorized by WordPress and the plugin's own capability checks as the
  configured user.
- `POST /form-submit` (Fluent Forms) and most FluentCommunity feed/chat/course
  tools act *as* the configured user and are visible to real people — they are
  documented as such and the public submit is confirm-gated. Fluent Support's
  `support_portal_*` tools act as the signed-in *customer* (portal session
  policy), and its `support_utilities` public receivers accept what external
  services post under a per-integration token. FluentBooking's booking
  create, reschedule and update tools act on real attendees' meetings.
  FluentAffiliate's `affiliate_portal_*` tools act as the signed-in user's own
  affiliate record; its payout, commission, PayPal, manager, license and
  connection tools move money or change who can, and are confirm-gated, and
  the addon and MCP-toolkit installers and the data wipe are locked by default.
