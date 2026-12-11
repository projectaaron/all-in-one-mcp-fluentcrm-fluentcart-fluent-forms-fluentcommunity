# FluentPlayer REST API reference

**Generated** by `scripts/gen-fluentplayer-docs.mjs` — do not edit by hand.

FluentPlayer publishes no REST reference, so this inventory is captured
from the live route index (`GET /wp-json/fluent-player/v2`, free + Pro) and named
from the free plugin's route file (FluentPlayer 1.5.0). Request and
response body shapes are not documented upstream: read a record first
(`detail:"full"`) and mirror its shape.

- Base URL: `https://{website}/wp-json/fluent-player/v2`
- Auth: WordPress Application Passwords over HTTP Basic. Media, presets,
  layers and smartcodes need FluentPlayer's authoring capability; settings,
  integrations, MCP, license and migration need `manage_options`. See
  [`api-reference/auth.md`](../auth.md).
- Operations marked (Pro) need FluentPlayer Pro (404 without it):
  playlists, preset writes, analytics, subtitles and captions, timed
  content, license, and the video hosts (Bunny, Cloudflare R2 and Stream,
  Mux, Gumlet).
- Left out on purpose: `GET /playback/source` (public playback for guest
  viewers) and the Cloudflare Stream and Mux webhook receivers.
- Upload routes take a multipart file from the browser; through this server
  prefer the URL-based routes (create media from a URL, Mux create asset).

## media

| Method | Path | Summary |
|---|---|---|
| GET | `/media` | List Media |
| POST | `/media` | Create Media (a video or audio item from a URL or provider) |
| GET | `/media/metadata` | Get Media Metadata (provider details for a URL) |
| GET | `/media/page-builder-preview` | Get Media Page-Builder Preview |
| GET | `/media/playlist-page-builder-preview` | Get Playlist Page-Builder Preview |
| GET | `/media/search` | Search Media |
| POST | `/media/do-bulk-action` | Bulk Action on Media (trash, restore, delete, tag) |
| GET | `/media/tags` | List Media Tags |
| POST | `/media/tags` | Create Media Tag |
| PUT | `/media/tags` | Rename Media Tag |
| DELETE | `/media/tags` | Delete Media Tag |
| GET | `/media/{id}` | Get Media |
| PUT | `/media/{id}` | Update Media (title, source, player settings, layers) |
| DELETE | `/media/{id}` | Move Media to Trash |
| PUT | `/media/{id}/restore` | Restore Media from Trash |
| DELETE | `/media/{id}/force` | Permanently Delete Media |
| POST | `/media/{id}/subtitles` | Add a Subtitle Track to Media (Pro) |
| DELETE | `/media/{id}/subtitles/{subtitleId}` | Delete a Subtitle Track (Pro) |
| GET | `/media/{id}/youtube-captions` | List YouTube Captions for Media (Pro) |
| POST | `/media/{id}/youtube-captions` | Import YouTube Captions into Media (Pro) |
| GET | `/media/{id}/vimeo-captions` | List Vimeo Captions for Media (Pro) |
| POST | `/media/{id}/vimeo-captions` | Import Vimeo Captions into Media (Pro) |
| POST | `/media/{id}/youtube-storyboard` | Generate YouTube Storyboard Thumbnails for Media (Pro) |
| PUT | `/media/{id}/timed-content` | Update Media Timed Content (Pro) |
| POST | `/media/{id}/duplicate` | Duplicate Media (Pro) |

## playlists

| Method | Path | Summary |
|---|---|---|
| GET | `/playlist` | List Playlists (Pro) |
| POST | `/playlist` | Create Playlist (Pro) |
| POST | `/playlist/do-bulk-action` | Bulk Action on Playlists (Pro) |
| GET | `/playlist/{id}` | Get Playlist (Pro) |
| PUT | `/playlist/{id}` | Update Playlist (Pro) |
| DELETE | `/playlist/{id}` | Move Playlist to Trash (Pro) |
| POST | `/playlist/{id}/duplicate` | Duplicate Playlist (Pro) |
| PUT | `/playlist/{id}/restore` | Restore Playlist from Trash (Pro) |
| DELETE | `/playlist/{id}/force` | Permanently Delete Playlist (Pro) |

## presets

| Method | Path | Summary |
|---|---|---|
| GET | `/presets` | List Player Presets |
| POST | `/presets` | Create Player Preset (Pro) |
| GET | `/presets/{slug}` | Get Player Preset |
| PUT | `/presets/{slug}` | Update Player Preset (Pro) |
| DELETE | `/presets/{slug}` | Delete Player Preset (Pro) |

## analytics

| Method | Path | Summary |
|---|---|---|
| GET | `/analytics/stats` | Get Overall Viewing Stats (Pro) |
| GET | `/analytics/top-videos` | Get Top Videos (Pro) |
| GET | `/analytics/top-users` | Get Top Viewers (Pro) |
| GET | `/analytics/location-breakdown` | Get Viewer Location Breakdown (Pro) |
| GET | `/analytics/new-returning-viewers` | Get New vs Returning Viewers (Pro) |
| GET | `/analytics/performance-over-time` | Get Performance Over Time, All Media (Pro) |
| GET | `/analytics/performance-over-time/{scope}` | Get Performance Over Time for a Scope (Pro) |
| GET | `/analytics/performance-over-time/{scope}/{id}` | Get Performance Over Time for One Video or User (Pro) |
| GET | `/analytics/retention` | Get Audience Retention (Pro) |
| GET | `/analytics/devices` | Get Device Breakdown (Pro) |
| GET | `/analytics/video/{id}/stats` | Get One Video's Stats (Pro) |
| GET | `/analytics/video/{id}/retention` | Get One Video's Retention (Pro) |
| GET | `/analytics/video/{id}/devices` | Get One Video's Devices (Pro) |
| GET | `/analytics/video/{id}/location-breakdown` | Get One Video's Viewer Locations (Pro) |
| GET | `/analytics/video/{id}/top-users` | Get One Video's Top Viewers (Pro) |
| GET | `/analytics/user/{id}` | Get One Viewer (Pro) |
| GET | `/analytics/user/{id}/stats` | Get One Viewer's Stats (Pro) |
| GET | `/analytics/user/{id}/top-videos` | Get One Viewer's Top Videos (Pro) |
| GET | `/analytics/user/{id}/retention` | Get One Viewer's Retention (Pro) |

## settings

| Method | Path | Summary |
|---|---|---|
| GET | `/settings` | Get Player Settings |
| PUT | `/settings` | Update Player Settings |
| POST | `/settings/reset` | Reset Player Settings to Defaults |
| GET | `/smartcodes` | List Smartcodes |
| GET | `/youtube/channel-info` | Get Connected YouTube Channel Info |

## integrations

| Method | Path | Summary |
|---|---|---|
| GET | `/integrations` | List Integrations |
| GET | `/integrations/fields` | Get Integration Settings Fields |
| POST | `/integrations/{integration}` | Save Integration Settings |
| POST | `/integrations/{integration}/test-connection` | Test an Integration Connection |
| GET | `/email-providers` | Get Email Provider Settings |
| POST | `/email-providers` | Save Email Provider Settings |
| GET | `/email-providers/export-emails` | Export Captured Emails |
| GET | `/email-providers/{provider}/{resource}` | Get an Email Provider Resource (lists, tags, …) |
| POST | `/email-providers/{provider}/validate-field/{field}` | Validate an Email Provider Field |

## layers

| Method | Path | Summary |
|---|---|---|
| GET | `/layer/forms/{type}` | List Forms Available for a Layer |
| GET | `/layer/form-preview` | Get Layer Form Preview |
| GET | `/layer/shortcode-preview` | Get Layer Shortcode Preview |
| GET | `/layer/fluentcart/products` | List FluentCart Products for a Layer |
| GET | `/layer/fluentcart/coupons` | List FluentCart Coupons for a Layer |
| GET | `/layer/fluentcart/preview` | Get FluentCart Layer Preview |

## admin

| Method | Path | Summary |
|---|---|---|
| GET | `/mcp/status` | Get the Plugin's Own MCP Status |
| POST | `/mcp/toggle` | Turn the Plugin's Own MCP Server On or Off |
| POST | `/mcp/install-adapter` | Install the MCP Adapter Plugin |
| GET | `/mcp/config-snippets` | Get MCP Client Config Snippets |
| GET | `/mcp/activity` | Get the Plugin's MCP Activity Log |
| GET | `/settings/license` | Get License Status (Pro) |
| POST | `/settings/license` | Activate a License Key (Pro) |
| DELETE | `/settings/license` | Deactivate the License (Pro) |

## migration

| Method | Path | Summary |
|---|---|---|
| GET | `/migration/sources` | List Migration Sources |
| GET | `/migration/detect` | Detect Installed Video Players to Migrate From |
| GET | `/migration/scan` | Scan a Source for Items to Migrate |
| POST | `/migration/presets` | Migrate Presets |
| POST | `/migration/settings` | Migrate Settings |
| POST | `/migration/media` | Migrate Media |
| POST | `/migration/playlists` | Migrate Playlists |
| POST | `/migration/visits` | Migrate Visits |
| POST | `/migration/email-submissions` | Migrate Email Submissions |
| POST | `/migration/content-rewrite` | Rewrite Post Content to FluentPlayer Shortcodes and Blocks |
| POST | `/migration/reset` | Reset Migration (remove migrated items) |

## bunny

| Method | Path | Summary |
|---|---|---|
| GET | `/bunny/stream/libraries` | List Bunny Stream Libraries (Pro) |
| GET | `/bunny/stream/videos` | List Bunny Stream Videos (Pro) |
| POST | `/bunny/stream/videos` | Create Bunny Stream Video (Pro) |
| POST | `/bunny/stream/videos/upload` | Upload Bunny Stream Video (Pro) |
| GET | `/bunny/stream/collections` | List Bunny Stream Collections (Pro) |
| POST | `/bunny/stream/collections` | Create Bunny Stream Collection (Pro) |
| PUT | `/bunny/stream/videos/{id}` | Update Bunny Stream Video (Pro) |
| DELETE | `/bunny/stream/videos/{id}` | Delete Bunny Stream Video (Pro) |
| PUT | `/bunny/stream/collections/{id}` | Update Bunny Stream Collection (Pro) |
| DELETE | `/bunny/stream/collections/{id}` | Delete Bunny Stream Collection (Pro) |
| GET | `/bunny/storage/zones` | List Bunny Storage Zones (Pro) |
| GET | `/bunny/storage/videos` | List Bunny Storage Videos (Pro) |
| POST | `/bunny/storage/videos/upload` | Upload Video to Bunny Storage (Pro) |
| GET | `/bunny/storage/video` | Get Bunny Storage Video (Pro) |
| POST | `/bunny/storage/directories` | Create Bunny Storage Directory (Pro) |
| DELETE | `/bunny/storage/videos/delete` | Delete Bunny Storage Video (Pro) |
| GET | `/bunny/storage/stream` | Get Bunny Storage Stream URL (Pro) |

## r2

| Method | Path | Summary |
|---|---|---|
| POST | `/r2/upload` | Upload to Cloudflare R2 (Pro) |
| GET | `/r2/objects` | List Cloudflare R2 Objects (Pro) |
| POST | `/r2/folder` | Create Cloudflare R2 Folder (Pro) |
| DELETE | `/r2/folder` | Delete Cloudflare R2 Folder (Pro) |
| POST | `/r2/folder/rename` | Rename Cloudflare R2 Folder (Pro) |
| DELETE | `/r2/object` | Delete Cloudflare R2 Object (Pro) |

## cloudflare-stream

| Method | Path | Summary |
|---|---|---|
| POST | `/cloudflare-stream/uploads` | Create a Cloudflare Stream Direct-Upload URL (Pro) |
| POST | `/cloudflare-stream/upload` | Upload Video to Cloudflare Stream (Pro) |
| GET | `/cloudflare-stream/videos` | List Cloudflare Stream Videos (Pro) |
| GET | `/cloudflare-stream/videos/{id}` | Get Cloudflare Stream Video (Pro) |
| DELETE | `/cloudflare-stream/videos/{id}` | Delete Cloudflare Stream Video (Pro) |
| POST | `/cloudflare-stream/videos/{id}/rename` | Rename Cloudflare Stream Video (Pro) |

## mux

| Method | Path | Summary |
|---|---|---|
| GET | `/mux/assets` | List Mux Assets (Pro) |
| POST | `/mux/assets` | Create Mux Asset from a URL (Pro) |
| GET | `/mux/assets/{id}` | Get Mux Asset (Pro) |
| PUT | `/mux/assets/{id}` | Update Mux Asset (Pro) |
| DELETE | `/mux/assets/{id}` | Delete Mux Asset (Pro) |
| POST | `/mux/uploads` | Create a Mux Direct Upload (Pro) |
| POST | `/mux/uploads/from-attachment` | Send a Media Library Attachment to Mux (Pro) |
| GET | `/mux/uploads/{id}` | Get Mux Upload Status (Pro) |
| POST | `/mux/assets/{id}/tracks` | Add a Text or Audio Track to a Mux Asset (Pro) |
| POST | `/mux/assets/{assetId}/tracks/{trackId}/generate-subtitles` | Generate Subtitles for a Mux Track (Pro) |
| DELETE | `/mux/assets/{assetId}/tracks/{trackId}` | Delete a Mux Asset Track (Pro) |
| GET | `/mux/assets/{id}/captions` | List Mux Asset Captions (Pro) |
| PUT | `/mux/assets/{id}/mp4-support` | Set Mux Asset MP4 Support (Pro) |
| GET | `/mux/live-streams` | List Mux Live Streams (Pro) |
| POST | `/mux/live-streams` | Create Mux Live Stream (Pro) |
| GET | `/mux/live-streams/{id}` | Get Mux Live Stream (Pro) |
| DELETE | `/mux/live-streams/{id}` | Delete Mux Live Stream (Pro) |
| POST | `/mux/live-streams/{id}/reset-stream-key` | Reset a Mux Live Stream Key (Pro) |
| GET | `/mux/delivery-usage` | Get Mux Delivery Usage (Pro) |
| POST | `/mux/signing-keys/generate` | Generate a Mux Signing Key (Pro) |
| GET | `/mux/signing-keys` | List Mux Signing Keys (Pro) |
| POST | `/mux/signing-keys` | Save a Mux Signing Key (Pro) |
| DELETE | `/mux/signing-keys/{id}` | Delete a Mux Signing Key (Pro) |
| GET | `/mux/playback-restrictions` | List Mux Playback Restrictions (Pro) |
| POST | `/mux/playback-restrictions` | Create a Mux Playback Restriction (Pro) |
| DELETE | `/mux/playback-restrictions/{id}` | Delete a Mux Playback Restriction (Pro) |

## gumlet

| Method | Path | Summary |
|---|---|---|
| GET | `/gumlet/assets` | List Gumlet Assets (Pro) |
| GET | `/gumlet/assets/{id}` | Get Gumlet Asset (Pro) |
| DELETE | `/gumlet/assets/{id}` | Delete Gumlet Asset (Pro) |
| GET | `/gumlet/assets/{id}/status` | Get Gumlet Asset Processing Status (Pro) |
| POST | `/gumlet/upload` | Upload to Gumlet (Pro) |
| POST | `/gumlet/assets/{id}/rename` | Rename Gumlet Asset (Pro) |
| POST | `/gumlet/live` | Create Gumlet Live Stream (Pro) |
| GET | `/gumlet/live/{id}` | Get Gumlet Live Stream (Pro) |
| DELETE | `/gumlet/live/{id}` | Delete Gumlet Live Stream (Pro) |
