#!/usr/bin/env node
/* Generate docs/api-reference/fluentplayer/endpoints.json (+ overview md)
   for FluentPlayer.

   FluentPlayer publishes no REST reference or OpenAPI specs, so the inventory
   is captured from the live REST route index (`GET /wp-json/fluent-player/v2`,
   free + Pro) and curated here: names and summaries come from the free
   plugin's route file (app/Http/Routes/api.php, FluentPlayer 1.5.0 on
   WordPress.org) and, for Pro modules whose source is not public, from the
   paths. The table is checked against the live index on every run: an
   unmapped live route or a stale table entry fails the run with the routes
   named. Limit: the index lists only the routes enabled on the site it is
   read from.

   Run: node scripts/gen-fluentplayer-docs.mjs [--site https://example.com]
   (defaults to FLUENT_SITE_URL; --offline skips the live check.) */
import fs from 'node:fs';

const NAMESPACE = 'fluent-player/v2';

/* [method, path, group, slug, summary]. Groups follow the plugin's route
   prefixes; the tool map folds them into 7 areas. 54 operations are in the
   free plugin's route file (api.php, plus the FluentCart layer routes from
   app/Integrations/FluentCart/FluentCartModule.php); the rest need
   FluentPlayer Pro, whose source is not public, and are named from paths. */
const OPS = [
  // ---- media (MediaController; MediaPolicy)
  ['GET', '/media', 'media', 'list-media', 'GET List Media'],
  ['POST', '/media', 'media', 'create-media', 'POST Create Media (a video or audio item from a URL or provider)'],
  ['GET', '/media/metadata', 'media', 'get-media-metadata', 'GET Get Media Metadata (provider details for a URL)'],
  ['GET', '/media/page-builder-preview', 'media', 'get-media-page-builder-preview', 'GET Get Media Page-Builder Preview'],
  ['GET', '/media/playlist-page-builder-preview', 'media', 'get-playlist-page-builder-preview', 'GET Get Playlist Page-Builder Preview'],
  ['GET', '/media/search', 'media', 'search-media', 'GET Search Media'],
  ['POST', '/media/do-bulk-action', 'media', 'bulk-action-media', 'POST Bulk Action on Media (trash, restore, delete, tag)'],
  ['GET', '/media/tags', 'media', 'list-media-tags', 'GET List Media Tags'],
  ['POST', '/media/tags', 'media', 'create-media-tag', 'POST Create Media Tag'],
  ['PUT', '/media/tags', 'media', 'rename-media-tag', 'PUT Rename Media Tag'],
  ['DELETE', '/media/tags', 'media', 'delete-media-tag', 'DELETE Delete Media Tag'],
  ['GET', '/media/{id}', 'media', 'get-media', 'GET Get Media'],
  ['PUT', '/media/{id}', 'media', 'update-media', 'PUT Update Media (title, source, player settings, layers)'],
  ['DELETE', '/media/{id}', 'media', 'delete-media', 'DELETE Move Media to Trash'],
  ['PUT', '/media/{id}/restore', 'media', 'restore-media', 'PUT Restore Media from Trash'],
  ['DELETE', '/media/{id}/force', 'media', 'force-delete-media', 'DELETE Permanently Delete Media'],
  ['POST', '/media/{id}/subtitles', 'media', 'upload-media-subtitle', 'POST Add a Subtitle Track to Media (Pro)'],
  ['DELETE', '/media/{id}/subtitles/{subtitleId}', 'media', 'delete-media-subtitle', 'DELETE Delete a Subtitle Track (Pro)'],
  ['GET', '/media/{id}/youtube-captions', 'media', 'list-youtube-captions', 'GET List YouTube Captions for Media (Pro)'],
  ['POST', '/media/{id}/youtube-captions', 'media', 'import-youtube-captions', 'POST Import YouTube Captions into Media (Pro)'],
  ['GET', '/media/{id}/vimeo-captions', 'media', 'list-vimeo-captions', 'GET List Vimeo Captions for Media (Pro)'],
  ['POST', '/media/{id}/vimeo-captions', 'media', 'import-vimeo-captions', 'POST Import Vimeo Captions into Media (Pro)'],
  ['POST', '/media/{id}/youtube-storyboard', 'media', 'generate-youtube-storyboard', 'POST Generate YouTube Storyboard Thumbnails for Media (Pro)'],
  ['PUT', '/media/{id}/timed-content', 'media', 'update-media-timed-content', 'PUT Update Media Timed Content (Pro)'],
  ['POST', '/media/{id}/duplicate', 'media', 'duplicate-media', 'POST Duplicate Media (Pro)'],

  // ---- playlists (Pro)
  ['GET', '/playlist', 'playlists', 'list-playlists', 'GET List Playlists (Pro)'],
  ['POST', '/playlist', 'playlists', 'create-playlist', 'POST Create Playlist (Pro)'],
  ['POST', '/playlist/do-bulk-action', 'playlists', 'bulk-action-playlists', 'POST Bulk Action on Playlists (Pro)'],
  ['GET', '/playlist/{id}', 'playlists', 'get-playlist', 'GET Get Playlist (Pro)'],
  ['PUT', '/playlist/{id}', 'playlists', 'update-playlist', 'PUT Update Playlist (Pro)'],
  ['DELETE', '/playlist/{id}', 'playlists', 'delete-playlist', 'DELETE Move Playlist to Trash (Pro)'],
  ['POST', '/playlist/{id}/duplicate', 'playlists', 'duplicate-playlist', 'POST Duplicate Playlist (Pro)'],
  ['PUT', '/playlist/{id}/restore', 'playlists', 'restore-playlist', 'PUT Restore Playlist from Trash (Pro)'],
  ['DELETE', '/playlist/{id}/force', 'playlists', 'force-delete-playlist', 'DELETE Permanently Delete Playlist (Pro)'],

  // ---- presets (PresetController; PresetPolicy — writes are Pro)
  ['GET', '/presets', 'presets', 'list-presets', 'GET List Player Presets'],
  ['POST', '/presets', 'presets', 'create-preset', 'POST Create Player Preset (Pro)'],
  ['GET', '/presets/{slug}', 'presets', 'get-preset', 'GET Get Player Preset'],
  ['PUT', '/presets/{slug}', 'presets', 'update-preset', 'PUT Update Player Preset (Pro)'],
  ['DELETE', '/presets/{slug}', 'presets', 'delete-preset', 'DELETE Delete Player Preset (Pro)'],

  // ---- analytics (Pro, read-only)
  ['GET', '/analytics/stats', 'analytics', 'get-stats', 'GET Get Overall Viewing Stats (Pro)'],
  ['GET', '/analytics/top-videos', 'analytics', 'get-top-videos', 'GET Get Top Videos (Pro)'],
  ['GET', '/analytics/top-users', 'analytics', 'get-top-users', 'GET Get Top Viewers (Pro)'],
  ['GET', '/analytics/location-breakdown', 'analytics', 'get-location-breakdown', 'GET Get Viewer Location Breakdown (Pro)'],
  ['GET', '/analytics/new-returning-viewers', 'analytics', 'get-new-returning-viewers', 'GET Get New vs Returning Viewers (Pro)'],
  ['GET', '/analytics/performance-over-time', 'analytics', 'get-performance-over-time', 'GET Get Performance Over Time, All Media (Pro)'],
  ['GET', '/analytics/performance-over-time/{scope}', 'analytics', 'get-scoped-performance-over-time', 'GET Get Performance Over Time for a Scope (Pro)'],
  ['GET', '/analytics/performance-over-time/{scope}/{id}', 'analytics', 'get-item-performance-over-time', 'GET Get Performance Over Time for One Video or User (Pro)'],
  ['GET', '/analytics/retention', 'analytics', 'get-retention', 'GET Get Audience Retention (Pro)'],
  ['GET', '/analytics/devices', 'analytics', 'get-devices', 'GET Get Device Breakdown (Pro)'],
  ['GET', '/analytics/video/{id}/stats', 'analytics', 'get-video-stats', 'GET Get One Video\'s Stats (Pro)'],
  ['GET', '/analytics/video/{id}/retention', 'analytics', 'get-video-retention', 'GET Get One Video\'s Retention (Pro)'],
  ['GET', '/analytics/video/{id}/devices', 'analytics', 'get-video-devices', 'GET Get One Video\'s Devices (Pro)'],
  ['GET', '/analytics/video/{id}/location-breakdown', 'analytics', 'get-video-location-breakdown', 'GET Get One Video\'s Viewer Locations (Pro)'],
  ['GET', '/analytics/video/{id}/top-users', 'analytics', 'get-video-top-users', 'GET Get One Video\'s Top Viewers (Pro)'],
  ['GET', '/analytics/user/{id}', 'analytics', 'get-user', 'GET Get One Viewer (Pro)'],
  ['GET', '/analytics/user/{id}/stats', 'analytics', 'get-user-stats', 'GET Get One Viewer\'s Stats (Pro)'],
  ['GET', '/analytics/user/{id}/top-videos', 'analytics', 'get-user-top-videos', 'GET Get One Viewer\'s Top Videos (Pro)'],
  ['GET', '/analytics/user/{id}/retention', 'analytics', 'get-user-retention', 'GET Get One Viewer\'s Retention (Pro)'],

  // ---- settings (SettingsController; SettingsPolicy)
  ['GET', '/settings', 'settings', 'get-settings', 'GET Get Player Settings'],
  ['PUT', '/settings', 'settings', 'update-settings', 'PUT Update Player Settings'],
  ['POST', '/settings/reset', 'settings', 'reset-settings', 'POST Reset Player Settings to Defaults'],
  ['GET', '/smartcodes', 'settings', 'list-smartcodes', 'GET List Smartcodes'],
  ['GET', '/youtube/channel-info', 'settings', 'get-youtube-channel-info', 'GET Get Connected YouTube Channel Info'],

  // ---- integrations (IntegrationController, EmailProviderController; SettingsPolicy)
  ['GET', '/integrations', 'integrations', 'list-integrations', 'GET List Integrations'],
  ['GET', '/integrations/fields', 'integrations', 'get-integration-fields', 'GET Get Integration Settings Fields'],
  ['POST', '/integrations/{integration}', 'integrations', 'save-integration-settings', 'POST Save Integration Settings'],
  ['POST', '/integrations/{integration}/test-connection', 'integrations', 'test-integration-connection', 'POST Test an Integration Connection'],
  ['GET', '/email-providers', 'integrations', 'get-email-providers', 'GET Get Email Provider Settings'],
  ['POST', '/email-providers', 'integrations', 'save-email-provider', 'POST Save Email Provider Settings'],
  ['GET', '/email-providers/export-emails', 'integrations', 'export-emails', 'GET Export Captured Emails'],
  ['GET', '/email-providers/{provider}/{resource}', 'integrations', 'get-email-provider-resource', 'GET Get an Email Provider Resource (lists, tags, …)'],
  ['POST', '/email-providers/{provider}/validate-field/{field}', 'integrations', 'validate-email-provider-field', 'POST Validate an Email Provider Field'],

  // ---- layers (LayerController; LayerPolicy — forms, shortcodes and FluentCart offers shown over a video)
  ['GET', '/layer/forms/{type}', 'layers', 'list-layer-forms', 'GET List Forms Available for a Layer'],
  ['GET', '/layer/form-preview', 'layers', 'get-layer-form-preview', 'GET Get Layer Form Preview'],
  ['GET', '/layer/shortcode-preview', 'layers', 'get-layer-shortcode-preview', 'GET Get Layer Shortcode Preview'],
  ['GET', '/layer/fluentcart/products', 'layers', 'list-layer-fluentcart-products', 'GET List FluentCart Products for a Layer'],
  ['GET', '/layer/fluentcart/coupons', 'layers', 'list-layer-fluentcart-coupons', 'GET List FluentCart Coupons for a Layer'],
  ['GET', '/layer/fluentcart/preview', 'layers', 'get-layer-fluentcart-preview', 'GET Get FluentCart Layer Preview'],

  // ---- admin (McpSettingsController; license is Pro)
  ['GET', '/mcp/status', 'admin', 'get-mcp-status', 'GET Get the Plugin\'s Own MCP Status'],
  ['POST', '/mcp/toggle', 'admin', 'toggle-mcp', 'POST Turn the Plugin\'s Own MCP Server On or Off'],
  ['POST', '/mcp/install-adapter', 'admin', 'install-mcp-adapter', 'POST Install the MCP Adapter Plugin'],
  ['GET', '/mcp/config-snippets', 'admin', 'get-mcp-config-snippets', 'GET Get MCP Client Config Snippets'],
  ['GET', '/mcp/activity', 'admin', 'get-mcp-activity', 'GET Get the Plugin\'s MCP Activity Log'],
  ['GET', '/settings/license', 'admin', 'get-license', 'GET Get License Status (Pro)'],
  ['POST', '/settings/license', 'admin', 'save-license', 'POST Activate a License Key (Pro)'],
  ['DELETE', '/settings/license', 'admin', 'deactivate-license', 'DELETE Deactivate the License (Pro)'],

  // ---- migration (MigrationController; MigrationPolicy — import from other video players)
  ['GET', '/migration/sources', 'migration', 'list-sources', 'GET List Migration Sources'],
  ['GET', '/migration/detect', 'migration', 'detect-sources', 'GET Detect Installed Video Players to Migrate From'],
  ['GET', '/migration/scan', 'migration', 'scan-source', 'GET Scan a Source for Items to Migrate'],
  ['POST', '/migration/presets', 'migration', 'migrate-presets', 'POST Migrate Presets'],
  ['POST', '/migration/settings', 'migration', 'migrate-settings', 'POST Migrate Settings'],
  ['POST', '/migration/media', 'migration', 'migrate-media', 'POST Migrate Media'],
  ['POST', '/migration/playlists', 'migration', 'migrate-playlists', 'POST Migrate Playlists'],
  ['POST', '/migration/visits', 'migration', 'migrate-visits', 'POST Migrate Visits'],
  ['POST', '/migration/email-submissions', 'migration', 'migrate-email-submissions', 'POST Migrate Email Submissions'],
  ['POST', '/migration/content-rewrite', 'migration', 'rewrite-content', 'POST Rewrite Post Content to FluentPlayer Shortcodes and Blocks'],
  ['POST', '/migration/reset', 'migration', 'reset-migration', 'POST Reset Migration (remove migrated items)'],

  // ---- bunny (Pro: Bunny Stream and Bunny Storage)
  ['GET', '/bunny/stream/libraries', 'bunny', 'list-bunny-stream-libraries', 'GET List Bunny Stream Libraries (Pro)'],
  ['GET', '/bunny/stream/videos', 'bunny', 'list-bunny-stream-videos', 'GET List Bunny Stream Videos (Pro)'],
  ['POST', '/bunny/stream/videos', 'bunny', 'create-bunny-stream-video', 'POST Create Bunny Stream Video (Pro)'],
  ['POST', '/bunny/stream/videos/upload', 'bunny', 'upload-bunny-stream-video', 'POST Upload Bunny Stream Video (Pro)'],
  ['GET', '/bunny/stream/collections', 'bunny', 'list-bunny-stream-collections', 'GET List Bunny Stream Collections (Pro)'],
  ['POST', '/bunny/stream/collections', 'bunny', 'create-bunny-stream-collection', 'POST Create Bunny Stream Collection (Pro)'],
  ['PUT', '/bunny/stream/videos/{id}', 'bunny', 'update-bunny-stream-video', 'PUT Update Bunny Stream Video (Pro)'],
  ['DELETE', '/bunny/stream/videos/{id}', 'bunny', 'delete-bunny-stream-video', 'DELETE Delete Bunny Stream Video (Pro)'],
  ['PUT', '/bunny/stream/collections/{id}', 'bunny', 'update-bunny-stream-collection', 'PUT Update Bunny Stream Collection (Pro)'],
  ['DELETE', '/bunny/stream/collections/{id}', 'bunny', 'delete-bunny-stream-collection', 'DELETE Delete Bunny Stream Collection (Pro)'],
  ['GET', '/bunny/storage/zones', 'bunny', 'list-bunny-storage-zones', 'GET List Bunny Storage Zones (Pro)'],
  ['GET', '/bunny/storage/videos', 'bunny', 'list-bunny-storage-videos', 'GET List Bunny Storage Videos (Pro)'],
  ['POST', '/bunny/storage/videos/upload', 'bunny', 'upload-bunny-storage-video', 'POST Upload Video to Bunny Storage (Pro)'],
  ['GET', '/bunny/storage/video', 'bunny', 'get-bunny-storage-video', 'GET Get Bunny Storage Video (Pro)'],
  ['POST', '/bunny/storage/directories', 'bunny', 'create-bunny-storage-directory', 'POST Create Bunny Storage Directory (Pro)'],
  ['DELETE', '/bunny/storage/videos/delete', 'bunny', 'delete-bunny-storage-video', 'DELETE Delete Bunny Storage Video (Pro)'],
  ['GET', '/bunny/storage/stream', 'bunny', 'get-bunny-storage-stream', 'GET Get Bunny Storage Stream URL (Pro)'],

  // ---- r2 (Pro: Cloudflare R2 storage)
  ['POST', '/r2/upload', 'r2', 'upload-r2-object', 'POST Upload to Cloudflare R2 (Pro)'],
  ['GET', '/r2/objects', 'r2', 'list-r2-objects', 'GET List Cloudflare R2 Objects (Pro)'],
  ['POST', '/r2/folder', 'r2', 'create-r2-folder', 'POST Create Cloudflare R2 Folder (Pro)'],
  ['DELETE', '/r2/folder', 'r2', 'delete-r2-folder', 'DELETE Delete Cloudflare R2 Folder (Pro)'],
  ['POST', '/r2/folder/rename', 'r2', 'rename-r2-folder', 'POST Rename Cloudflare R2 Folder (Pro)'],
  ['DELETE', '/r2/object', 'r2', 'delete-r2-object', 'DELETE Delete Cloudflare R2 Object (Pro)'],

  // ---- cloudflare-stream (Pro)
  ['POST', '/cloudflare-stream/uploads', 'cloudflare-stream', 'create-cloudflare-stream-upload-url', 'POST Create a Cloudflare Stream Direct-Upload URL (Pro)'],
  ['POST', '/cloudflare-stream/upload', 'cloudflare-stream', 'upload-cloudflare-stream-video', 'POST Upload Video to Cloudflare Stream (Pro)'],
  ['GET', '/cloudflare-stream/videos', 'cloudflare-stream', 'list-cloudflare-stream-videos', 'GET List Cloudflare Stream Videos (Pro)'],
  ['GET', '/cloudflare-stream/videos/{id}', 'cloudflare-stream', 'get-cloudflare-stream-video', 'GET Get Cloudflare Stream Video (Pro)'],
  ['DELETE', '/cloudflare-stream/videos/{id}', 'cloudflare-stream', 'delete-cloudflare-stream-video', 'DELETE Delete Cloudflare Stream Video (Pro)'],
  ['POST', '/cloudflare-stream/videos/{id}/rename', 'cloudflare-stream', 'rename-cloudflare-stream-video', 'POST Rename Cloudflare Stream Video (Pro)'],

  // ---- mux (Pro)
  ['GET', '/mux/assets', 'mux', 'list-mux-assets', 'GET List Mux Assets (Pro)'],
  ['POST', '/mux/assets', 'mux', 'create-mux-asset', 'POST Create Mux Asset from a URL (Pro)'],
  ['GET', '/mux/assets/{id}', 'mux', 'get-mux-asset', 'GET Get Mux Asset (Pro)'],
  ['PUT', '/mux/assets/{id}', 'mux', 'update-mux-asset', 'PUT Update Mux Asset (Pro)'],
  ['DELETE', '/mux/assets/{id}', 'mux', 'delete-mux-asset', 'DELETE Delete Mux Asset (Pro)'],
  ['POST', '/mux/uploads', 'mux', 'create-mux-upload', 'POST Create a Mux Direct Upload (Pro)'],
  ['POST', '/mux/uploads/from-attachment', 'mux', 'create-mux-upload-from-attachment', 'POST Send a Media Library Attachment to Mux (Pro)'],
  ['GET', '/mux/uploads/{id}', 'mux', 'get-mux-upload', 'GET Get Mux Upload Status (Pro)'],
  ['POST', '/mux/assets/{id}/tracks', 'mux', 'create-mux-asset-track', 'POST Add a Text or Audio Track to a Mux Asset (Pro)'],
  ['POST', '/mux/assets/{assetId}/tracks/{trackId}/generate-subtitles', 'mux', 'generate-mux-track-subtitles', 'POST Generate Subtitles for a Mux Track (Pro)'],
  ['DELETE', '/mux/assets/{assetId}/tracks/{trackId}', 'mux', 'delete-mux-asset-track', 'DELETE Delete a Mux Asset Track (Pro)'],
  ['GET', '/mux/assets/{id}/captions', 'mux', 'list-mux-asset-captions', 'GET List Mux Asset Captions (Pro)'],
  ['PUT', '/mux/assets/{id}/mp4-support', 'mux', 'update-mux-asset-mp4-support', 'PUT Set Mux Asset MP4 Support (Pro)'],
  ['GET', '/mux/live-streams', 'mux', 'list-mux-live-streams', 'GET List Mux Live Streams (Pro)'],
  ['POST', '/mux/live-streams', 'mux', 'create-mux-live-stream', 'POST Create Mux Live Stream (Pro)'],
  ['GET', '/mux/live-streams/{id}', 'mux', 'get-mux-live-stream', 'GET Get Mux Live Stream (Pro)'],
  ['DELETE', '/mux/live-streams/{id}', 'mux', 'delete-mux-live-stream', 'DELETE Delete Mux Live Stream (Pro)'],
  ['POST', '/mux/live-streams/{id}/reset-stream-key', 'mux', 'reset-mux-live-stream-key', 'POST Reset a Mux Live Stream Key (Pro)'],
  ['GET', '/mux/delivery-usage', 'mux', 'get-mux-delivery-usage', 'GET Get Mux Delivery Usage (Pro)'],
  ['POST', '/mux/signing-keys/generate', 'mux', 'generate-mux-signing-key', 'POST Generate a Mux Signing Key (Pro)'],
  ['GET', '/mux/signing-keys', 'mux', 'list-mux-signing-keys', 'GET List Mux Signing Keys (Pro)'],
  ['POST', '/mux/signing-keys', 'mux', 'save-mux-signing-key', 'POST Save a Mux Signing Key (Pro)'],
  ['DELETE', '/mux/signing-keys/{id}', 'mux', 'delete-mux-signing-key', 'DELETE Delete a Mux Signing Key (Pro)'],
  ['GET', '/mux/playback-restrictions', 'mux', 'list-mux-playback-restrictions', 'GET List Mux Playback Restrictions (Pro)'],
  ['POST', '/mux/playback-restrictions', 'mux', 'create-mux-playback-restriction', 'POST Create a Mux Playback Restriction (Pro)'],
  ['DELETE', '/mux/playback-restrictions/{id}', 'mux', 'delete-mux-playback-restriction', 'DELETE Delete a Mux Playback Restriction (Pro)'],

  // ---- gumlet (Pro)
  ['GET', '/gumlet/assets', 'gumlet', 'list-gumlet-assets', 'GET List Gumlet Assets (Pro)'],
  ['GET', '/gumlet/assets/{id}', 'gumlet', 'get-gumlet-asset', 'GET Get Gumlet Asset (Pro)'],
  ['DELETE', '/gumlet/assets/{id}', 'gumlet', 'delete-gumlet-asset', 'DELETE Delete Gumlet Asset (Pro)'],
  ['GET', '/gumlet/assets/{id}/status', 'gumlet', 'get-gumlet-asset-status', 'GET Get Gumlet Asset Processing Status (Pro)'],
  ['POST', '/gumlet/upload', 'gumlet', 'upload-gumlet-asset', 'POST Upload to Gumlet (Pro)'],
  ['POST', '/gumlet/assets/{id}/rename', 'gumlet', 'rename-gumlet-asset', 'POST Rename Gumlet Asset (Pro)'],
  ['POST', '/gumlet/live', 'gumlet', 'create-gumlet-live-stream', 'POST Create Gumlet Live Stream (Pro)'],
  ['GET', '/gumlet/live/{id}', 'gumlet', 'get-gumlet-live-stream', 'GET Get Gumlet Live Stream (Pro)'],
  ['DELETE', '/gumlet/live/{id}', 'gumlet', 'delete-gumlet-live-stream', 'DELETE Delete Gumlet Live Stream (Pro)'],
];

/* Live routes deliberately left out, with the reason. They are not for an
   admin's agent: the live check accepts them without a table entry. */
const EXCLUDED = new Map([
  ['GET /playback/source', 'public playback for guest viewers, authorized by a signed grant in the page, not by an admin'],
  ['POST /cloudflare-stream/webhook', 'inbound webhook receiver for Cloudflare Stream (signed by Cloudflare)'],
  ['POST /mux/webhook', 'inbound webhook receiver for Mux (signed by Mux)'],
]);

/* The live index writes optional path segments as regex groups
   (`/x(?:/{a})?(?:/{b})?`); expand them into the concrete paths a client calls. */
function expandOptional(template) {
  const m = template.match(/^(.*?)((?:\(\?:\/\{\w+\}\)\?)+)$/);
  if (!m) return [template];
  const parts = [...m[2].matchAll(/\(\?:(\/\{\w+\})\)\?/g)].map((x) => x[1]);
  const out = [m[1]];
  let acc = m[1];
  for (const p of parts) out.push((acc += p));
  return out;
}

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
      for (const method of ep.methods ?? []) {
        for (const path of expandOptional(template)) {
          const k = key(method, path);
          if (!EXCLUDED.has(k)) live.add(k);
        }
      }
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
const outDir = 'docs/api-reference/fluentplayer';
fs.mkdirSync(outDir, { recursive: true });
const existing = fs.existsSync(`${outDir}/endpoints.json`)
  ? JSON.parse(fs.readFileSync(`${outDir}/endpoints.json`, 'utf8'))
  : undefined;

const inventory = {
  product: 'fluentplayer',
  source: 'live REST route index (GET /wp-json/fluent-affiliate/v2, free + Pro), named from the free plugin route file (FluentPlayer 1.5.0); FluentPlayer publishes no REST reference',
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
  '# FluentPlayer REST API reference',
  '',
  '**Generated** by `scripts/gen-fluentplayer-docs.mjs` — do not edit by hand.',
  '',
  'FluentPlayer publishes no REST reference, so this inventory is captured',
  `from the live route index (\`GET /wp-json/${NAMESPACE}\`, free + Pro) and named`,
  'from the free plugin\'s route file (FluentPlayer 1.5.0). Request and',
  'response body shapes are not documented upstream: read a record first',
  '(`detail:"full"`) and mirror its shape.',
  '',
  `- Base URL: \`https://{website}/wp-json/${NAMESPACE}\``,
  '- Auth: WordPress Application Passwords over HTTP Basic. Media, presets,',
  '  layers and smartcodes need FluentPlayer\'s authoring capability; settings,',
  '  integrations, MCP, license and migration need `manage_options`. See',
  '  [`api-reference/auth.md`](../auth.md).',
  '- Operations marked (Pro) need FluentPlayer Pro (404 without it):',
  '  playlists, preset writes, analytics, subtitles and captions, timed',
  '  content, license, and the video hosts (Bunny, Cloudflare R2 and Stream,',
  '  Mux, Gumlet).',
  '- Left out on purpose: `GET /playback/source` (public playback for guest',
  '  viewers) and the Cloudflare Stream and Mux webhook receivers.',
  '- Upload routes take a multipart file from the browser; through this server',
  '  prefer the URL-based routes (create media from a URL, Mux create asset).',
  '',
];
for (const g of groups) {
  lines.push(`## ${g}`, '', '| Method | Path | Summary |', '|---|---|---|');
  for (const [method, path, group, , summary] of OPS) {
    if (group === g) lines.push(`| ${method} | \`${path}\` | ${summary.replace(/^(GET|POST|PUT|PATCH|DELETE)\s+/, '')} |`);
  }
  lines.push('');
}
fs.writeFileSync('docs/api-reference/fluentplayer.md', lines.join('\n'));
console.log('docs/api-reference/fluentplayer.md written');
