# Tool map

The fast map of this server: **every tool, one line each, grouped by area** —
2062 tools in 110 areas. **Generated** by
`scripts/gen-tool-catalog.mjs` from the live registry; regenerate after any
tool-surface change. Sessions get the same map at runtime from the
`tool_map` tool (no args = area overview, `{"area": …}` /
`{"search": …}` to drill down) and a summary in the MCP `instructions`.

**How to read a line:** `name(required_params)` ⚠ — what it does.
Conventions: ⚠ tools are hard to undo and require confirm:true (without it they refuse and explain). 🔒 tools are locked by the server admin and always refuse — confirm:true cannot override. (paginated) tools page by default (page/per_page, 20 per page); every GET tool also accepts page/per_page — many get_* tools return paginated collections. All tools take query filters. Responses are compact summaries — pass detail:"full" or fields:["…"] for complete records.
🔒 marks the tools locked **by default**; the server admin controls the set
via `FLUENT_LOCKED_TOOLS`.
Full endpoint schemas: [`docs/api-reference/`](./api-reference/).

## Areas

| Area | Tools | What it covers |
|------|-------|----------------|
| `crm_contacts` | 34 | Look up, create, update, delete, and manage CRM contacts (subscribers), including their notes, tags, lists, and email history. |
| `crm_lists` | 7 | View, create, update, or delete the contact lists used to organize CRM subscribers. |
| `crm_tags` | 7 | View, create, update, or delete the tags used to label CRM contacts. |
| `crm_segments` | 9 | View, create, update, or delete dynamic contact segments and see which contacts match them. |
| `crm_custom_fields` | 3 | View or update the custom contact fields configured in the CRM. |
| `crm_labels` | 4 | View, create, update, or delete the labels used to organize items in the CRM. |
| `crm_companies` | 21 | Look up, create, update, delete, and manage CRM companies, their notes, and their associated contacts. |
| `crm_campaigns` | 39 | Create, schedule, send, pause, duplicate, delete, and analyze one-off email campaigns, including resending failed or unopened emails. |
| `crm_recurring_campaigns` | 14 | Manage recurring (automatically repeating) email campaigns from creation through scheduling and deletion (FluentCRM Pro). |
| `crm_sequences` | 22 | Manage email sequence (drip) automations, their emails, and their subscribers (FluentCRM Pro). |
| `crm_automations` | 33 | Manage marketing automation funnels and their subscribers, from creation and editing to import, export, and deletion. |
| `crm_templates` | 12 | Manage reusable email templates, including creating, duplicating, updating, and deleting them. |
| `crm_forms` | 5 | View and manage the opt-in forms connected to the CRM. |
| `crm_webhooks` | 4 | Manage incoming webhooks that create or update CRM contacts from external services. |
| `crm_smart_links` | 5 | Manage Smart Links that tag and redirect contacts when clicked (FluentCRM Pro). |
| `crm_messaging` | 16 | Send and manage SMS and WhatsApp messages: messaging campaigns, two-way message threads, per-contact message logs, and WhatsApp templates (FluentCRM Pro, needs a messaging provider connected). |
| `crm_reports` | 30 | Read-only CRM analytics: dashboard stats, subscriber growth, email and revenue reports, commerce reports, and global search. |
| `crm_abandoned_carts` | 3 | View abandoned-cart records and their report summary, and delete records in bulk (FluentCRM Pro commerce feature). |
| `crm_settings` | 51 | Read or update FluentCRM settings such as double opt-in, business info, email preferences, compliance, and experimental features. |
| `crm_settings_pro` | 7 | Read or update FluentCRM Pro settings such as the plugin license and Pro-only features. |
| `crm_utilities` | 29 | Administrative utilities: import contacts from CSV or WordPress users, export contacts, migrate from other tools, list WordPress users and roles, browse in-app docs, and receive bounce webhooks. |
| `crm_ai` | 7 | FluentCRM's AI assistant: generate or rewrite text and email bodies, summarize a contact, list provider models, and manage the AI provider settings and connection test. |
| `crm_email_patterns` | 11 | Reusable email content patterns and their categories: list, create (incl. from wp_block payloads), update, delete, and bulk actions. |
| `crm_analytics` | 3 | Read-only analysis FluentCRM's REST API has no single endpoint for: per-email automation stats, why contacts left an automation, likely bot signups. |
| `cart_orders` | 45 | Look up, create, update, refund, and manage store orders, including their statuses, transactions, addresses, and disputes. |
| `cart_products` | 42 | Look up, create, update, delete, and bulk-edit store products, including search, duplication, taxonomy terms, and shipping/tax classes. |
| `cart_product_variants` | 22 | Manage product variations: pricing, inventory and stock, bundles, upgrade paths, media, and variant search. |
| `cart_product_assets` | 9 | Manage products' downloadable files and per-product integration feeds. |
| `cart_customers` | 19 | Look up, create, update, and manage store customers, their addresses, purchase stats, and linked WordPress users. |
| `cart_coupons` | 18 | Manage discount coupons: create, update, delete, apply to or remove from orders, and check product eligibility. |
| `cart_subscriptions` | 19 | View and manage recurring subscriptions: cancel, re-sync from the payment gateway, switch payment methods, and handle early payments. |
| `cart_tax` | 27 | Manage tax classes, tax rates, per-country configuration, EU VAT/OSS overrides, and order tax records. |
| `cart_shipping` | 22 | Manage shipping zones, shipping methods, and shipping classes. |
| `cart_settings` | 48 | Read or update store settings: general store options, modules and addons, permissions, payment methods, storage drivers, and checkout fields. |
| `cart_email_notifications` | 15 | Manage the store's transactional email templates, global email settings, reminders, and previews. |
| `cart_reports` | 53 | Read-only store analytics: revenue, orders, products, customers, subscriptions, refunds, licenses, and dashboard summaries. |
| `cart_integrations` | 12 | Manage global integration feeds and provider settings, and install or activate integration addons. |
| `cart_files` | 5 | List, upload, and delete files in the store's configured storage drivers. |
| `cart_labels_attributes` | 15 | Manage store labels and product attribute groups and their terms. |
| `cart_utilities` | 29 | Store utilities: dashboard stats and onboarding, activity log, order notes, print templates, country data, filter options, and retention snapshots; saved list views (filters) for the admin UI. |
| `cart_storefront` | 12 | Read-only public storefront data: published products, rendered product listings, and product search — no authentication required. |
| `cart_checkout` | 7 | Checkout-session operations: place an order, fetch payment and shipping info for the cart, and log a customer in. |
| `cart_customer_portal` | 20 | Customer-portal operations on the logged-in customer's own profile, orders, addresses, subscriptions, and downloads. |
| `cart_licensing` | 26 | Manage software licenses: view, extend, regenerate keys, change limits, activate or deactivate sites, plus the public license verification endpoints (FluentCart Pro). |
| `cart_roles` | 7 | Manage FluentCart shop roles, permissions, and user assignments (FluentCart Pro). |
| `cart_order_bumps` | 13 | Manage checkout order bumps: list, create, update, and delete (FluentCart Pro). |
| `cart_inventory` | 7 | Stock across all products and variants: list and stats, single and bulk stock updates, adjustment history, and inventory export. |
| `cart_data_export` | 10 | Batch data exports of customers, orders, subscriptions and licenses, plus the export schema (available columns) for each. |
| `cart_pdf_templates` | 11 | PDF receipt/invoice templates: list, get, save and delete templates, factory defaults, PDF engine status, preview download, and the seller details printed on documents. |
| `social_reviews` | 11 | Manage the reviews collected from connected platforms: list, edit, duplicate, categorize, change status, or mark as spam. |
| `social_testimonials` | 11 | Manage hand-written testimonials, their statuses, spam flags, and categories. |
| `social_templates` | 14 | Manage the review and social-feed widget templates rendered on the site via shortcodes and blocks. |
| `social_platforms` | 20 | Connect review and feed platforms (Google, Facebook, Instagram, …), manage their configs, and sync their content. |
| `social_chat_widgets` | 8 | Manage floating chat widgets (WhatsApp, Messenger, Telegram, …) shown on the site. |
| `social_notifications` | 5 | Manage sales/social-proof notification popups. |
| `social_shoppable` | 5 | Manage the shoppable Instagram feed and its product-tagged posts. |
| `social_settings` | 23 | Global WP Social Ninja settings: general and advanced options, translations, licensing, managers, resets, and the onboarding wizard. |
| `social_collection` | 29 | Collect new reviews: review forms, custom sources, get-reviews QR codes, form captcha, FluentCRM tagging, and WooCommerce/FluentCart review imports. |
| `forms_forms` | 17 | Create, read, update, duplicate, convert and delete forms, and inspect their fields, shortcodes, embedding pages and edit history. |
| `forms_submissions` | 17 | Read and manage form submissions (entries): filters, notes, logs, statuses, favorites, bulk actions, and the public submission endpoint. |
| `forms_settings` | 12 | Per-form settings: general options, confirmations, style customizer, entry columns, conversational design, and style presets. |
| `forms_integrations` | 8 | Connect forms to third-party services: global integration credentials and per-form integration feeds. |
| `forms_reports` | 14 | Read-only analytics for forms: submission counts, completion rates, revenue, payment types, heatmaps and top-performing forms. |
| `forms_admin` | 11 | Site-level Fluent Forms administration: global settings, licensing, managers and role capabilities. |
| `forms_utilities` | 12 | Maintenance and helper operations: system logs, global search, admin notices, plugin install helpers, and the MCP adapter settings. |
| `community_spaces` | 45 | Manage community spaces and space groups: membership, lock screens, links, paywalls, and each space's media gallery. |
| `community_feeds` | 44 | Posts and the activity feed: create and edit posts, comments, reactions, bookmarks, surveys, uploaded documents and media, scheduled posts, and moderation reports. |
| `community_chat` | 30 | Direct and group chat: threads, group membership, messages, reactions, and blocking. |
| `community_courses` | 54 | Courses end to end: course CRUD, sections, lessons, students and enrolment, quizzes, progress, and the member-facing course views. |
| `community_profiles` | 33 | Member profiles and directory: profile fields, follows and blocks, notification preferences, memberships, invitations, notifications, and the leaderboard. |
| `community_analytics` | 4 | Read-only community insights: list the insight pages, open a page to see its cards, then read or export any card (activity over time, popular spaces, top members, and more). |
| `community_settings` | 24 | Portal settings and runtime options: colours, features, menus, privacy, snippets, follower and player settings, and CRM tagging. |
| `community_admin` | 44 | Site administration: licensing, managers, webhooks, topics, badges, onboarding, and the auth, email, push, PWA, storage and messaging settings. |
| `support_tickets` | 44 | Tickets end to end: list and filter, create for a customer, properties (status, priority, agent, product), tags, watchers, close and re-open, merge and split, bulk actions, custom fields, time tracking, and the FluentCRM, FluentBooking and FluentBoards links on a ticket. |
| `support_replies` | 21 | Ticket conversations: replies and internal notes, drafts and draft approval, scheduled replies, bulk replies, saved reply templates, and AI reply drafts, summaries and tone. |
| `support_customers` | 11 | Support customers: find and search, create, update, custom fields, avatars, bulk status changes and deletes. |
| `support_agents` | 16 | Support staff: agents and their permissions, agent groups, and the signed-in agent's notifications. |
| `support_mailboxes` | 18 | Business mailboxes (inboxes): CRUD, default mailbox, email notification settings, moving tickets between mailboxes, and email piping status and push endpoints. |
| `support_workflows` | 12 | Automation workflows: triggers, conditions and action sequences, duplication, run history, and manual runs on selected tickets. |
| `support_reports` | 24 | Read-only reporting: overall and per-agent stats, the agent dashboard, ticket and response growth, advanced reports and snapshots, timesheets, and the activity logs. |
| `support_products` | 12 | Products tickets are filed under, and the ticket tags used to classify them. |
| `support_settings` | 44 | Global settings: business settings, integrations (FluentCRM, AI provider, cloud uploads, incoming webhook, remote portal), the ticket form, auto-close, activity logging, the Pro license, portal setup and the site-side MCP adapter. |
| `support_portal` | 26 | The customer-facing side: the customer portal's ticket endpoints (act as the signed-in customer), portal sign-up and login, and the remote portal connection. |
| `support_utilities` | 25 | Maintenance and plumbing: REST connectivity tests, cron and database health, log cleanup, the ticket importer, report data audits, and the public token-authenticated receivers for incoming webhooks, chat replies and OAuth callbacks. |
| `booking_calendars` | 13 | Calendars (a host's booking page): list, create, update and delete, add, clone and order their event types, and the sharing and landing page settings. |
| `booking_events` | 15 | Event types (what people book): read, patch and delete, details, limits, host assignments, advanced and recurring settings, booking form fields, and per-event availability and open slots. |
| `booking_notifications` | 18 | Per-event automations: email and SMS notifications, webhook feeds, and integration feeds (FluentCRM and other connected apps), including copying them from another event type. |
| `booking_meetings` | 25 | Booked meetings: list, search and export, read, patch and delete, create and reschedule a booking, open slots, notes, activity, group attendees, confirmation emails, and the attendee's FluentCRM contact, tags and lists. |
| `booking_availability` | 9 | Availability schedules (working hours): list, create, update, rename, clone, make default and delete, and see which event types use them. |
| `booking_integrations` | 20 | Connected services: global integrations, per-host integration settings, Zoom accounts, and each calendar's remote calendars (Google, Outlook, CalDAV), conflict checking and Zoom connection. |
| `booking_payments` | 13 | Paid bookings: an event type's payment settings, payment methods and their connection, currencies, WooCommerce and FluentCart products, and a booking's payment transaction. |
| `booking_settings` | 26 | Global settings: general, payment and theme settings, feature modules, add-ons, team members and hosts, spam protection, the Pro license, and the site-side MCP adapter. |
| `booking_reports` | 3 | Read-only reporting: booking totals for a period, graph data, and the latest booking activity. |
| `affiliate_affiliates` | 20 | Affiliates end to end: list, export, create for a WordPress user, update (status, commission rate, group, payment details), change status, delete, their referrals, visits, payout transactions, customers and stats, and their FluentCRM contact, tags and lists. |
| `affiliate_referrals` | 8 | Referrals (commissions) and visits (tracked clicks): list, export, create, update and delete referrals, and list and export visits. |
| `affiliate_payouts` | 15 | Payouts: list and read, create a payout from unpaid referrals, validate a payout configuration, rename, list a payout's referrals and transactions, export them, set a transaction to processing or paid, mark all paid, remove a transaction, and the PayPal actions on a payout. |
| `affiliate_reports` | 2 | Read-only dashboard reports: headline stats and the chart series. |
| `affiliate_groups` | 14 | Affiliate groups (an affiliate's commission rate can come from its group) with their affiliates, overview and statistics, and creatives (shareable with groups or specific affiliates). |
| `affiliate_settings` | 23 | Program settings: referral settings (rates, cookie, payout method), email sender and notification emails, features, portal and registration pages and form fields, integrations (FluentCart, WooCommerce and others), captcha, and select-option lookups. |
| `affiliate_admin` | 26 | Administration: affiliate managers, license, PayPal payout settings, connected sites, addon installs, the plugin's own MCP switch, and migrations from other affiliate plugins (including the data wipe). |
| `affiliate_portal` | 8 | The affiliate portal as the signed-in user sees it: their own stats, referrals, transactions, visits, creatives and settings. |
| `player_media` | 25 | Videos and audio in FluentPlayer: list, search, read, create from a URL or provider, update (title, source, player settings, layers), trash, restore, delete for good, duplicate, bulk actions, tags, subtitles and imported YouTube or Vimeo captions, timed content, and page-builder previews. |
| `player_playlists` | 9 | Playlists: list, read, create, update, duplicate, bulk actions, trash, restore and delete for good. |
| `player_presets` | 5 | Player presets (saved player looks and behaviour): list, read, create, update and delete. |
| `player_analytics` | 19 | Read-only viewing analytics: overall stats, top videos and viewers, locations, devices, new vs returning viewers, retention and performance over time, for all media, one video or one viewer. |
| `player_settings` | 20 | Player settings and connections: global settings (read, update, reset), smartcodes, the connected YouTube channel, integrations and email providers (settings, lists and tags, connection tests, captured-email export), and the forms, shortcodes and FluentCart products and coupons that can be shown as layers over a video. |
| `player_admin` | 8 | Administration: the plugin's own MCP server (status, on/off, client snippets, activity log, adapter install) and the Pro license. |
| `player_migration` | 11 | Import from other WordPress video players: list and detect sources, scan one, migrate presets, settings, media, playlists, visits and captured emails, rewrite post content to FluentPlayer, and reset a migration. |
| `player_hosting` | 64 | Video hosts connected to FluentPlayer: Bunny Stream and Bunny Storage, Cloudflare R2, Cloudflare Stream, Mux (assets, uploads, tracks and captions, live streams, signing keys, playback restrictions, delivery usage) and Gumlet (assets, uploads, live streams). |
| `server` | 6 | Built-in tools: this map, setup verification, a support report for bug reports, and the WordPress media library. |

## FluentCRM (`crm_*`)

### crm_contacts — Look up, create, update, delete, and manage CRM contacts (subscribers), including their notes, tags, lists, and email history.

- `crm_contacts_bulk_action` ⚠ — Bulk Action Contacts
- `crm_contacts_bulk_add_update` ⚠ — Bulk Add/Update Contacts
- `crm_contacts_create` — Create Contact
- `crm_contacts_create_note(id)` — Create Contact Note
- `crm_contacts_delete_contact(id)` ⚠ — Delete Contact
- `crm_contacts_delete_emails(id)` ⚠ — Delete Contact Emails
- `crm_contacts_delete_note(id, note_id)` ⚠ — Delete Contact Note
- `crm_contacts_delete_contacts` ⚠ 🔒 — Delete Contacts
- `crm_contacts_get(id)` — Get Contact
- `crm_contacts_get_dynamic_item_view(id)` — Get Contact Dynamic Item View
- `crm_contacts_get_emails(id)` — Get Contact Emails
- `crm_contacts_get_external_view(id)` — Get Contact External View
- `crm_contacts_get_form_submissions(id)` — Get Contact Form Submissions
- `crm_contacts_get_info_widgets(id)` — Get Contact Info Widgets
- `crm_contacts_get_notes(id)` — Get Contact Notes
- `crm_contacts_get_prev_next_ids` — Get Contact Prev/Next IDs
- `crm_contacts_get_purchase_history(id)` — Get Contact Purchase History
- `crm_contacts_get_support_tickets(id)` — Get Contact Support Tickets
- `crm_contacts_get_template_mock(id)` — Get Contact Template Mock
- `crm_contacts_get_tracking_events(id)` — Get Contact Tracking Events
- `crm_contacts_get_url_metrics(id)` — Get Contact URL Metrics
- `crm_contacts_list` — List Contacts (paginated)
- `crm_contacts_save_external_view(id)` — Save Contact External View
- `crm_contacts_search` — Search Contacts (paginated)
- `crm_contacts_send_custom_email(id)` ⚠ — Send Contact Custom Email
- `crm_contacts_send_double_optin(id)` — Send Contact Double Opt-in
- `crm_contacts_sync_segments` — Sync Contact Segments
- `crm_contacts_track_event` — Track Contact Event
- `crm_contacts_update(id)` — Update Contact
- `crm_contacts_update_note(id, note_id)` — Update Contact Note
- `crm_contacts_update_property` — Update Contacts Property
- `crm_contacts_bulk_delete_notes(id)` ⚠ — Bulk Delete Contact Notes
- `crm_contacts_save_quick_pins` — Save Contact Quick Pins
- `crm_contacts_bulk_action_by_filter(filter, actions)` ⚠ — Tag / set status / stop automation or sequences for every contact a filter matches (dry run + undo)

### crm_lists — View, create, update, or delete the contact lists used to organize CRM subscribers.

- `crm_lists_bulk_action` ⚠ — Bulk Action Lists
- `crm_lists_bulk_create` — Bulk Create Lists
- `crm_lists_create` — Create List
- `crm_lists_delete(id)` ⚠ — Delete List
- `crm_lists_get(id)` — Get List
- `crm_lists_list` — List Lists (paginated)
- `crm_lists_update(id)` — Update List

### crm_tags — View, create, update, or delete the tags used to label CRM contacts.

- `crm_tags_bulk_action` ⚠ — Bulk Action Tags
- `crm_tags_bulk_create` — Bulk Create Tags
- `crm_tags_create` — Create Tag
- `crm_tags_delete(id)` ⚠ — Delete Tag
- `crm_tags_get(id)` — Get Tag
- `crm_tags_list` — List Tags (paginated)
- `crm_tags_update(id)` — Update Tag

### crm_segments — View, create, update, or delete dynamic contact segments and see which contacts match them.

- `crm_segments_create_dynamic` — Create Dynamic Segment
- `crm_segments_delete_dynamic(id)` ⚠ — Delete Dynamic Segment
- `crm_segments_duplicate_dynamic(id)` — Duplicate Dynamic Segment
- `crm_segments_estimate_dynamic_contacts` — Estimate Dynamic Segment Contacts
- `crm_segments_get_dynamic_custom_fields` — Get Dynamic Segment Custom Fields
- `crm_segments_get_dynamic_stats` — Get Dynamic Segment Stats
- `crm_segments_get_dynamic_subscribers(slug, id)` — Get Dynamic Segment Subscribers
- `crm_segments_list_dynamic` — List Dynamic Segments (paginated)
- `crm_segments_update_dynamic(id)` — Update Dynamic Segment

### crm_custom_fields — View or update the custom contact fields configured in the CRM.

- `crm_custom_fields_get_contact` — Get Contact Custom Fields
- `crm_custom_fields_save_contact` — Save Contact Custom Fields
- `crm_custom_fields_update_group_name` — Update Custom Field Group Name

### crm_labels — View, create, update, or delete the labels used to organize items in the CRM.

- `crm_labels_create` — Create Label
- `crm_labels_delete(id)` ⚠ — Delete Label
- `crm_labels_list` — List Labels (paginated)
- `crm_labels_update(id)` — Update Label

### crm_companies — Look up, create, update, delete, and manage CRM companies, their notes, and their associated contacts.

- `crm_companies_attach_subscribers` — Attach Subscribers to Companies
- `crm_companies_bulk_action` ⚠ — Bulk Action on Companies
- `crm_companies_create` — Create Company
- `crm_companies_create_note(id)` — Create Company Note
- `crm_companies_delete(id)` ⚠ — Delete Company
- `crm_companies_delete_note(id, note_id)` ⚠ — Delete Company Note
- `crm_companies_detach_subscribers` ⚠ — Detach Subscribers from Companies
- `crm_companies_get(id)` — Get Company
- `crm_companies_get_custom_fields` — Get Company Custom Fields
- `crm_companies_get_external_view(id)` — Get Company External View
- `crm_companies_get_notes(id)` — Get Company Notes
- `crm_companies_import_csv` — Import Companies from CSV
- `crm_companies_list` — List Companies (paginated)
- `crm_companies_save_custom_fields` — Save Company Custom Fields
- `crm_companies_search` — Search Companies (paginated)
- `crm_companies_search_unattached_contacts` — Search Unattached Contacts (paginated)
- `crm_companies_update_property` — Update Companies Property
- `crm_companies_update(id)` — Update Company
- `crm_companies_update_note(id, note_id)` — Update Company Note
- `crm_companies_bulk_delete_notes(id)` ⚠ — Bulk Delete Company Notes
- `crm_companies_update_custom_field_group_name` — Rename Company Custom Field Group

### crm_campaigns — Create, schedule, send, pause, duplicate, delete, and analyze one-off email campaigns, including resending failed or unopened emails.

- `crm_campaigns_bulk_action` ⚠ — Bulk Action Campaigns
- `crm_campaigns_create` — Create Campaign
- `crm_campaigns_delete(id)` ⚠ — Delete Campaign
- `crm_campaigns_delete_emails(id)` ⚠ — Delete Campaign Emails
- `crm_campaigns_draft_recipients(id)` — Draft Campaign Recipients
- `crm_campaigns_duplicate(id)` — Duplicate Campaign
- `crm_campaigns_estimate_contacts` — Estimate Campaign Contacts
- `crm_campaigns_get(id)` — Get Campaign
- `crm_campaigns_get_contacts_by_segment(id)` — Get Campaign Contacts by Segment
- `crm_campaigns_get_emails(id)` — Get Campaign Emails
- `crm_campaigns_get_link_report(id)` — Get Campaign Link Report
- `crm_campaigns_get_overview_stats(id)` — Get Campaign Overview Stats
- `crm_campaigns_get_processing_stat(id)` — Get Campaign Processing Stat
- `crm_campaigns_get_recipients_count(id)` — Get Campaign Recipients Count
- `crm_campaigns_get_revenues(id)` — Get Campaign Revenues
- `crm_campaigns_get_share_url(id)` — Get Campaign Share URL
- `crm_campaigns_get_status(id)` — Get Campaign Status
- `crm_campaigns_get_unsubscribers(id)` — Get Campaign Unsubscribers
- `crm_campaigns_list` — List Campaigns (paginated)
- `crm_campaigns_pause(id)` — Pause Campaign
- `crm_campaigns_preview_email(email_id)` — Preview Campaign Email
- `crm_campaigns_preview_email_html` — Preview Campaign Email HTML
- `crm_campaigns_resume(id)` ⚠ — Resume Campaign
- `crm_campaigns_resync_revenues(id)` — Resync Campaign Revenues
- `crm_campaigns_schedule(id)` ⚠ — Schedule Campaign
- `crm_campaigns_send_test_email` — Send Campaign Test Email
- `crm_campaigns_un_schedule(id)` ⚠ — Un-Schedule Campaign
- `crm_campaigns_update(id)` — Update Campaign
- `crm_campaigns_update_labels(id)` — Update Campaign Labels
- `crm_campaigns_update_step(id)` — Update Campaign Step
- `crm_campaigns_update_title(id)` — Update Campaign Title
- `crm_campaigns_update_single_simulate` — Update Single Campaign (Simulate)
- `crm_campaigns_do_tag_actions(id)` — Campaign Tag Actions
- `crm_campaigns_get_dynamic_post_taxonomies` — Dynamic Post Taxonomies
- `crm_campaigns_get_dynamic_posts` — Dynamic Posts
- `crm_campaigns_get_dynamic_products` — Dynamic Products
- `crm_campaigns_resend_emails(id)` ⚠ — Resend Campaign Emails
- `crm_campaigns_resend_failed_emails(id)` ⚠ — Resend Failed Emails
- `crm_campaigns_resend_unopened_emails(id)` ⚠ — Resend Unopened Emails

### crm_recurring_campaigns — Manage recurring (automatically repeating) email campaigns from creation through scheduling and deletion (FluentCRM Pro).

- `crm_recurring_campaigns_bulk_action` ⚠ — Bulk Action Recurring Campaigns
- `crm_recurring_campaigns_change_status(campaign_id)` — Change Recurring Campaign Status
- `crm_recurring_campaigns_create` — Create Recurring Campaign
- `crm_recurring_campaigns_delete_bulk` ⚠ — Delete Bulk Recurring Campaigns
- `crm_recurring_campaigns_duplicate(campaign_id)` — Duplicate Recurring Campaign
- `crm_recurring_campaigns_get(campaign_id)` — Get Recurring Campaign
- `crm_recurring_campaigns_get_email(campaign_id, email_id)` — Get Recurring Campaign Email
- `crm_recurring_campaigns_get_emails(campaign_id)` — Get Recurring Campaign Emails
- `crm_recurring_campaigns_list` — List Recurring Campaigns (paginated)
- `crm_recurring_campaigns_patch_email(campaign_id, email_id)` — Patch Recurring Campaign Email Status
- `crm_recurring_campaigns_update_data` — Update Recurring Campaign Email Data
- `crm_recurring_campaigns_update_email(campaign_id)` — Update Recurring Campaign Email
- `crm_recurring_campaigns_update_labels(campaign_id)` — Update Recurring Campaign Labels
- `crm_recurring_campaigns_update_settings(campaign_id)` — Update Recurring Campaign Settings

### crm_sequences — Manage email sequence (drip) automations, their emails, and their subscribers (FluentCRM Pro).

- `crm_sequences_add_subscribers(id)` — Add Sequence Subscribers
- `crm_sequences_bulk_action` ⚠ — Bulk Action Sequences
- `crm_sequences_create_or_update_email` — Create or Update Sequence Email
- `crm_sequences_create` — Create Sequence
- `crm_sequences_create_email(id)` — Create Sequence Email
- `crm_sequences_delete(id)` ⚠ — Delete Sequence
- `crm_sequences_delete_email(id, email_id)` ⚠ — Delete Sequence Email
- `crm_sequences_duplicate(id)` — Duplicate Sequence
- `crm_sequences_duplicate_email(id)` — Duplicate Sequence Email
- `crm_sequences_get(id)` — Get Sequence
- `crm_sequences_get_email(id, email_id)` — Get Sequence Email
- `crm_sequences_get_subscribers(id)` — Get Sequence Subscribers
- `crm_sequences_get_subscriber(subscriber_id)` — Get Subscriber Sequences
- `crm_sequences_list` — List Sequences (paginated)
- `crm_sequences_reapply(id)` — Reapply Sequence
- `crm_sequences_remove_subscribers(id)` ⚠ — Remove Sequence Subscribers
- `crm_sequences_update(id)` — Update Sequence
- `crm_sequences_update_email(id, email_id)` — Update Sequence Email
- `crm_sequences_update_email_delay(id, email_id)` — Update Sequence Email Delay
- `crm_sequences_preview_schedule(id)` — Computed send timetable for a hypothetical enrollment (connector-side)
- `crm_sequences_validate(id)` — Timing sanity checks: duplicate delays, broken sending_time, timings drift
- `crm_sequences_bulk_update_emails(id)` — Merge-mode updates for many sequence emails in one call, with per-row verification

### crm_automations — Manage marketing automation funnels and their subscribers, from creation and editing to import, export, and deletion.

- `crm_automations_bulk_action_funnels` ⚠ — Bulk Action Funnels
- `crm_automations_change_funnel_trigger(id)` — Change Funnel Trigger
- `crm_automations_clone_funnel(id)` — Clone Funnel
- `crm_automations_create_funnel` — Create Funnel
- `crm_automations_create_funnel_from_template` — Create Funnel from Template
- `crm_automations_delete_funnel(id)` ⚠ — Delete Funnel
- `crm_automations_delete_funnel_subscribers(id)` ⚠ — Delete Funnel Subscribers
- `crm_automations_force_advance_funnel_subscriber(id, subscriber_id)` — Force Advance Funnel Subscriber
- `crm_automations_get_funnel(id)` — Get Funnel
- `crm_automations_get_funnel_all_activities` — Get All Funnel Activities
- `crm_automations_get_funnel_email_reports(id)` — Get Funnel Email Reports
- `crm_automations_get_funnel_report(id)` — Get Funnel Report
- `crm_automations_get_funnel_subscriber_reporting(id, contact_id)` — Get Funnel Subscriber Reporting
- `crm_automations_get_funnel_subscribers(id)` — Get Funnel Subscribers
- `crm_automations_get_funnel_syncable_counts(id)` — Get Funnel Syncable Counts
- `crm_automations_get_funnel_templates` — Get Funnel Templates
- `crm_automations_get_funnel_triggers` — Get Funnel Triggers
- `crm_automations_get_subscriber(subscriber_id)` — Get Subscriber Automations
- `crm_automations_import_funnel` — Import Funnel
- `crm_automations_list_funnels` — List Funnels (paginated)
- `crm_automations_remove_funnel_bulk_subscribers` ⚠ — Remove Bulk Subscribers from Funnels
- `crm_automations_save_email_action_fallback` — Save Email Action (Fallback)
- `crm_automations_save_funnel_email_action(id)` — Save Funnel Email Action
- `crm_automations_save_funnel_sequences(id)` — Save Funnel Sequences
- `crm_automations_save_funnel_sequences_fallback` — Save Funnel Sequences (Fallback)
- `crm_automations_send_test_webhook` — Send Test Webhook
- `crm_automations_sync_funnel_new_steps(id)` — Sync Funnel New Steps
- `crm_automations_update_funnel_labels(id)` — Update Funnel Labels
- `crm_automations_update_funnel_property(id)` — Update Funnel Property
- `crm_automations_update_funnel_subscription_status(id, subscriber_id)` — Update Funnel Subscription Status
- `crm_automations_update_funnel_title(id)` — Update Funnel Title
- `crm_automations_update_funnel_sticky_note(id)` — Update Automation Sticky Note
- `crm_automations_export_funnel(id)` — Export Automation

### crm_templates — Manage reusable email templates, including creating, duplicating, updating, and deleting them.

- `crm_templates_bulk_action` ⚠ — Bulk Action Templates
- `crm_templates_create` — Create Template
- `crm_templates_delete(id)` ⚠ — Delete Template
- `crm_templates_duplicate(id)` — Duplicate Template
- `crm_templates_get_built_in_templates` — Get Built-In Templates
- `crm_templates_get_smart_codes` — Get Smart Codes
- `crm_templates_get(id)` — Get Template
- `crm_templates_list_all` — List All Templates (paginated)
- `crm_templates_list` — List Templates (paginated)
- `crm_templates_set_global_style` — Set Global Style
- `crm_templates_update(id)` — Update Template
- `crm_templates_get_built_in_template` — Fetch A Built-In Template

### crm_forms — View and manage the opt-in forms connected to the CRM.

- `crm_forms_create` — Create Form
- `crm_forms_get_entries(id)` — Form Entries
- `crm_forms_get_entry(form_id, id)` — Form Entry
- `crm_forms_get_templates` — Form Templates
- `crm_forms_list` — List Forms (paginated)

### crm_webhooks — Manage incoming webhooks that create or update CRM contacts from external services.

- `crm_webhooks_create` — Create Webhook
- `crm_webhooks_delete(id)` ⚠ — Delete Webhook
- `crm_webhooks_list` — List Webhooks (paginated)
- `crm_webhooks_update(id)` — Update Webhook

### crm_smart_links — Manage Smart Links that tag and redirect contacts when clicked (FluentCRM Pro).

- `crm_smart_links_activate` — Activate Smart Links Module
- `crm_smart_links_create` — Create Smart Link
- `crm_smart_links_delete(id)` ⚠ — Delete Smart Link
- `crm_smart_links_list` — List Smart Links (paginated)
- `crm_smart_links_update(id)` — Update Smart Link

### crm_messaging — Send and manage SMS and WhatsApp messages: messaging campaigns, two-way message threads, per-contact message logs, and WhatsApp templates (FluentCRM Pro, needs a messaging provider connected).

- `crm_messaging_create_campaign` — Create Messaging Campaign
- `crm_messaging_get_campaign(id)` — Get Messaging Campaign
- `crm_messaging_get_campaign_status(id)` — Get Messaging Campaign Status
- `crm_messaging_get_subscriber_message_logs(id)` — Get Subscriber Message Logs
- `crm_messaging_list_campaigns` — List Messaging Campaigns (paginated)
- `crm_messaging_list_message_threads` — List Message Threads (paginated)
- `crm_messaging_list_messages` — List Messaging Messages (paginated)
- `crm_messaging_list_thread_messages(id)` — List Thread Messages (paginated)
- `crm_messaging_schedule_campaign(id)` ⚠ — Schedule Messaging Campaign
- `crm_messaging_send_subscriber_message(id)` ⚠ — Send Message to Subscriber
- `crm_messaging_send_thread_message(id)` ⚠ — Send Thread Message
- `crm_messaging_update_campaign(id)` — Update Messaging Campaign
- `crm_messaging_create_whatsapp_template` — Create WhatsApp Template
- `crm_messaging_get_subscriber_whatsapp_messages(id)` — Subscriber WhatsApp Messages
- `crm_messaging_list_whatsapp_templates` — WhatsApp Templates (paginated)
- `crm_messaging_send_subscriber_whatsapp_message(id)` ⚠ — Send Subscriber WhatsApp Message

### crm_reports — Read-only CRM analytics: dashboard stats, subscriber growth, email and revenue reports, commerce reports, and global search.

- `crm_reports_get_commerce_report(provider)` — Commerce Report
- `crm_reports_get_commerce_reports(provider)` — Commerce Reports
- `crm_reports_get_advanced_providers` — Advanced Report Providers
- `crm_reports_get_ajax_options` — Ajax Options
- `crm_reports_get_cascade_selections` — Cascade Selections
- `crm_reports_get_contact_growth` — Contact Growth
- `crm_reports_get_dashboard_stats` — Dashboard Stats
- `crm_reports_get_email_click_stats` — Email Click Stats
- `crm_reports_get_email_open_stats` — Email Open Stats
- `crm_reports_get_email_performance` — Email Performance
- `crm_reports_get_email_sent_stats` — Email Sent Stats
- `crm_reports_get_emails` — Report Emails
- `crm_reports_get_options` — Report Options
- `crm_reports_get_taxonomy_terms` — Taxonomy Terms
- `crm_reports_ping` — Ping Report
- `crm_reports_get_automation` — Automation Reports
- `crm_reports_get_automation_step(id)` — Automation Step Report
- `crm_reports_get_campaign_options` — Campaign Options
- `crm_reports_get_campaigns_list` — Campaigns List Report
- `crm_reports_get_contacts_by_country` — Contacts By Country
- `crm_reports_get_contacts_by_lists` — Contacts By Lists
- `crm_reports_get_contacts_by_status` — Contacts By Status
- `crm_reports_get_contacts_by_tags` — Contacts By Tags
- `crm_reports_get_email_unsub_stats` — Email Unsubscribe Stats
- `crm_reports_get_recent_tags` — Recently Created Tags
- `crm_reports_get_top_campaigns` — Top Campaigns
- `crm_reports_get_campaign_calendar` — Campaign Calendar
- `crm_reports_get_messaging_performance` — Messaging Performance
- `crm_reports_get_messaging_stats` — Messaging Stats
- `crm_reports_global_search` — Global Search

### crm_abandoned_carts — View abandoned-cart records and their report summary, and delete records in bulk (FluentCRM Pro commerce feature).

- `crm_abandoned_carts_bulk_delete` ⚠ — Bulk Delete Abandoned Carts
- `crm_abandoned_carts_get_abandon_report_summary` — Get Abandon Cart Report Summary
- `crm_abandoned_carts_list` — List Abandoned Carts (paginated)

### crm_settings — Read or update FluentCRM settings such as double opt-in, business info, email preferences, compliance, and experimental features.

- `crm_settings_delete_report_emails` ⚠ — Report Emails
- `crm_settings_complete_installation` — Complete Installation Wizard
- `crm_settings_create_rest_key` ⚠ 🔒 — Create REST API Key
- `crm_settings_delete_rest_key` ⚠ 🔒 — REST API Key
- `crm_settings_get_abandon_cart` — Abandon Cart Settings
- `crm_settings_get_auto_subscribe` — Auto Subscribe Settings
- `crm_settings_get_bounce_configs` — Bounce Handler Configurations
- `crm_settings_get_compliance` — Compliance Settings
- `crm_settings_get_cron_status` — Cron Status
- `crm_settings_get_double_optin` — Double Opt-in Settings
- `crm_settings_get_experiment_campaigns` — Experiment Campaigns
- `crm_settings_get_experimental` — Experimental Settings
- `crm_settings_get_integrations` — Deep Integration Providers
- `crm_settings_get_old_logs` — Old Log Details
- `crm_settings_get_rest_keys` — REST API Keys
- `crm_settings_get` — Global Settings
- `crm_settings_get_system_logs` — System Logs
- `crm_settings_install_fluent_boards` ⚠ — Install Fluent Boards Plugin
- `crm_settings_install_fluent_booking` ⚠ — Install Fluent Booking Plugin
- `crm_settings_install_fluent_cart` ⚠ — Install FluentCart Plugin
- `crm_settings_install_fluent_community` ⚠ — Install Fluent Community Plugin
- `crm_settings_install_fluent_form` ⚠ — Install Fluent Forms Plugin
- `crm_settings_install_fluent_smtp` ⚠ — Install FluentSMTP Plugin
- `crm_settings_install_fluent_support` ⚠ — Install Fluent Support Plugin
- `crm_settings_remove_old_logs` ⚠ — Remove Old Logs
- `crm_settings_reset_database` ⚠ 🔒 — Reset Database
- `crm_settings_reset_system_logs` ⚠ — Reset System Logs
- `crm_settings_run_cron` — Run Cron Event
- `crm_settings_save_abandon_cart` — Save Abandon Cart Settings
- `crm_settings_save_auto_subscribe` — Save Auto Subscribe Settings
- `crm_settings_save_double_optin` — Save Double Opt-in Settings
- `crm_settings_save_integration` — Save Integration Settings
- `crm_settings_save` — Save Global Settings
- `crm_settings_test_delete_request` ⚠ 🔒 — Test Request Resolver
- `crm_settings_test_get_request` — Test Request Resolver
- `crm_settings_test_post_request` — Test Request Resolver
- `crm_settings_test_put_request` — Test Request Resolver
- `crm_settings_update_compliance` — Update Compliance Settings
- `crm_settings_update_experimental` — Update Experimental Settings
- `crm_settings_export_system_logs` — Export System Logs (CSV)
- `crm_settings_get_db_index_health` — Database Index Health
- `crm_settings_repair_db_indexes` ⚠ — Repair Database Indexes
- `crm_settings_preview_double_optin` — Preview Double Opt-in
- `crm_settings_delete_audit_logs` ⚠ — Audit Logs
- `crm_settings_export_audit_logs` — Export Audit Logs
- `crm_settings_get_audit_log_filters` — Audit Log Filters
- `crm_settings_get_audit_logs` — Audit Logs
- `crm_settings_get_mcp_config_snippet` — MCP Client Config Snippet
- `crm_settings_get_mcp_status` — MCP Status
- `crm_settings_install_mcp_adapter` ⚠ — Install MCP Adapter
- `crm_settings_toggle_mcp` ⚠ — Toggle MCP Tools

### crm_settings_pro — Read or update FluentCRM Pro settings such as the plugin license and Pro-only features.

- `crm_settings_pro_add_manager` ⚠ — Add Manager
- `crm_settings_pro_deactivate_license` ⚠ — Deactivate License
- `crm_settings_pro_delete_manager(id)` ⚠ — Remove Manager
- `crm_settings_pro_get_license_status` — License Status
- `crm_settings_pro_get_managers` — List Managers
- `crm_settings_pro_save_license` — Save License
- `crm_settings_pro_update_manager(id)` ⚠ — Update Manager

### crm_utilities — Administrative utilities: import contacts from CSV or WordPress users, export contacts, migrate from other tools, list WordPress users and roles, browse in-app docs, and receive bounce webhooks. The two handle_bounce actions are webhook receivers meant to be called by email services, not by API clients.

- `crm_utilities_get_import_driver(driver)` — Import Driver Details
- `crm_utilities_get_import_drivers` — Import Drivers
- `crm_utilities_import_csv_contacts` ⚠ — Import Contacts from CSV
- `crm_utilities_import_driver_data(driver)` — Import Data via Driver
- `crm_utilities_import_wp_users` ⚠ — Import WordPress Users
- `crm_utilities_upload_csv_import` — Upload CSV for Import
- `crm_utilities_get_migrator_drivers` — Migrator Drivers
- `crm_utilities_get_migrator_import_summary` — Get Migrator Import Summary
- `crm_utilities_get_migrator_list_tag_mappings` — Migrator List/Tag Mappings
- `crm_utilities_handle_migrator_import` ⚠ — Execute Migrator Import
- `crm_utilities_verify_migrator_credential` — Verify Migrator Credential
- `crm_utilities_get_user_roles` — WordPress User Roles
- `crm_utilities_list_users` — List WordPress Users (paginated)
- `crm_utilities_get_doc(doc_id)` — Get Doc
- `crm_utilities_get_doc_addons` — Get Addons
- `crm_utilities_list_docs` — List Docs (paginated)
- `crm_utilities_handle_bounce(service_name, security_code)` — Handle Bounce Webhook
- `crm_utilities_handle_bounce_with_handle(service_name, security_code)` — Handle Bounce Webhook
- `crm_utilities_export_contacts` — Fetch Contact Export Page
- `crm_utilities_export_contacts_get` — Fetch Contact Export Page
- `crm_utilities_export_campaign_emails` — Export Campaign Emails
- `crm_utilities_export_campaigns` — Export Email Campaign
- `crm_utilities_export_companies` — Export Companies
- `crm_utilities_export_dynamic_segments` — Export Dynamic Segment
- `crm_utilities_export_message_campaigns` — Export Messaging Campaign
- `crm_utilities_export_notes` — Export Contact Notes
- `crm_utilities_export_recurring_campaigns` — Export Recurring Campaign
- `crm_utilities_export_sequences` — Export Email Sequence
- `crm_utilities_export_templates` — Export Email Template

### crm_ai — FluentCRM's AI assistant: generate or rewrite text and email bodies, summarize a contact, list provider models, and manage the AI provider settings and connection test. Generation calls are billed by your configured AI provider. save_settings stores the provider API key on the site.

- `crm_ai_generate_content` — Rewrite Or Generate Text
- `crm_ai_generate_email_body` — Generate Email Body
- `crm_ai_get_contact_summary` — Get Or Generate Contact Summary
- `crm_ai_get_models` — List Models For Provider
- `crm_ai_get_settings` — AI Settings
- `crm_ai_save_settings` — Save AI Settings
- `crm_ai_test_connection` — Test AI Connection

### crm_email_patterns — Reusable email content patterns and their categories: list, create (incl. from wp_block payloads), update, delete, and bulk actions.

- `crm_email_patterns_bulk_action` ⚠ — Bulk Delete Email Patterns
- `crm_email_patterns_create` — Create Email Pattern
- `crm_email_patterns_create_category` — Create Pattern Category
- `crm_email_patterns_create_wp_format` — Create Pattern From wp_block Payload
- `crm_email_patterns_delete(id)` ⚠ — Delete Email Pattern
- `crm_email_patterns_delete_category(id)` ⚠ — Delete Pattern Category
- `crm_email_patterns_get(id)` — Single Email Pattern
- `crm_email_patterns_list_categories` — List Pattern Categories (paginated)
- `crm_email_patterns_list` — List Email Patterns (paginated)
- `crm_email_patterns_list_wp_format` — List Patterns In wp_block Format (paginated)
- `crm_email_patterns_update(id)` — Update Email Pattern

### crm_analytics — Read-only analysis FluentCRM's REST API has no single endpoint for: per-email automation stats, why contacts left an automation, likely bot signups.

- `crm_analytics_funnel_email_stats(funnel_id | sequence_id)` — Per-email sent/opens/clicks/unsubscribes (+ rates) for an automation's sequences, sortable
- `crm_analytics_funnel_exits(funnel_id)` — Completed (reached end vs ended early) and cancelled entries by contact status and step
- `crm_analytics_suspicious_contacts` — Likely bot signups with reasons (anonymizer IPs, Gmail dot variants, fake names, shared IPs) (paginated)

## FluentCart (`cart_*`)

### cart_orders — Look up, create, update, refund, and manage store orders, including their statuses, transactions, addresses, and disputes. Order totals and amounts are integers in CENTS (e.g. 1200 = $12.00).

- `cart_orders_accept_dispute(order, transaction_id)` ⚠ — Accept Dispute
- `cart_orders_bulk_actions` ⚠ — Bulk Actions
- `cart_orders_calculate_shipping` — Calculate Shipping
- `cart_orders_change_customer(order_id)` ⚠ — Change Customer
- `cart_orders_create_and_change_customer(order_id)` ⚠ — Create and Change Customer
- `cart_orders_create_custom_item(order)` — Create Custom Order Item
- `cart_orders_create` — Create Order
- `cart_orders_delete(order_id)` ⚠ — Delete Order
- `cart_orders_generate_missing_licenses(order)` — Generate Missing Licenses
- `cart_orders_get(order_id)` — Get Order Details
- `cart_orders_get_transactions(order)` — Get Order Transactions
- `cart_orders_get_shipping_methods` — Get Shipping Methods
- `cart_orders_get_single_transaction(id, transaction_id)` — Get Single Transaction
- `cart_orders_list` — List Orders (paginated)
- `cart_orders_mark_as_paid(order)` ⚠ — Mark Order as Paid
- `cart_orders_refund(order_id)` ⚠ — Refund Order
- `cart_orders_sync_statuses(order)` — Sync Order Statuses
- `cart_orders_update(order_id)` — Update Order
- `cart_orders_update_address(order, id)` — Update Order Address
- `cart_orders_update_address_id(order_id)` — Update Order Address ID
- `cart_orders_update_statuses(order)` — Update Statuses
- `cart_orders_update_transaction_status(order, transaction)` — Update Transaction Status
- `cart_orders_calculate_tax` — Calculate Order Tax
- `cart_orders_charge_now(order, subscription)` ⚠ — Charge Subscription Now
- `cart_orders_create_renewal_now(order, subscription)` ⚠ — Create Renewal Now
- `cart_orders_get_renewal(id)` — Get Renewal Invoice Details
- `cart_orders_list_renewals` — List Renewal Invoices (paginated)
- `cart_orders_resend_renewal_invoice(order)` — Resend Renewal Invoice Email
- `cart_orders_skip_renewal(order, subscription)` ⚠ — Skip Next Renewal Period
- `cart_orders_sync_pending_transaction(order, transaction)` — Sync Pending Transaction
- `cart_orders_update_subscription_details(order, subscription)` — Update Subscription
- `cart_orders_void_renewal(order)` ⚠ — Void Renewal Invoice
- `cart_orders_list_currencies` — List Order Currencies (paginated)
- `cart_orders_price` — Price Order
- `cart_orders_resend_receipt(order)` ⚠ — Resend Order Receipt
- `cart_orders_resync_refund(order_id, transaction_id)` ⚠ — Resync Refund Status From Gateway
- `cart_orders_list_shipments(order_id)` — List Order Shipments (paginated)
- `cart_orders_quote_shipment(order_id)` ⚠ — Quote Shipment Rates
- `cart_orders_create_shipment(order_id)` ⚠ — Create Shipment
- `cart_orders_recheck_unconfirmed_shipment(order_id)` ⚠ — Recheck Unconfirmed Shipment
- `cart_orders_dismiss_unconfirmed_shipment(order_id)` ⚠ — Dismiss Unconfirmed Shipment
- `cart_orders_update_shipment(order_id, shipment_id)` ⚠ — Update Shipment Status
- `cart_orders_delete_shipment(order_id, shipment_id)` ⚠ — Shipment
- `cart_orders_refresh_shipment_tracking(order_id, shipment_id)` ⚠ — Refresh Shipment Tracking
- `cart_orders_get_shipment_label(order_id, shipment_id)` — Shipment Label

### cart_products — Look up, create, update, delete, and bulk-edit store products, including search, duplication, taxonomy terms, and shipping/tax classes. cart_products_update: despite its /pricing API path this is the FULL product update and the only action that writes the product gallery/featured image — gallery is [{id, url, title}] where id is a WP media attachment ID, gallery[0] becomes the featured image, and an empty gallery [] deletes the thumbnail. post_title and post_status are set unconditionally, so always send them (omitting them blanks the stored values). Omit variants entirely unless you mean to rewrite them: item_price there is multiplied by 100 on write, so round-tripping read values inflates every price 100×.

- `cart_products_add_terms` — Add Product Terms
- `cart_products_bulk_edit_fetch` — Bulk Edit Fetch
- `cart_products_bulk_insert` ⚠ — Bulk Insert Products
- `cart_products_bulk_update` ⚠ — Bulk Update Products
- `cart_products_create_dummy` — Create Dummy Products
- `cart_products_create` — Create Product
- `cart_products_delete(product)` ⚠ — Delete Product
- `cart_products_delete_taxonomy_term(postId)` ⚠ — Delete Taxonomy Term
- `cart_products_do_bulk_action` ⚠ — Do Bulk Action
- `cart_products_duplicate(productId)` — Duplicate Product
- `cart_products_fetch_by_ids` — Fetch Products by IDs
- `cart_products_fetch_taxonomy_terms` — Fetch Taxonomy Terms
- `cart_products_fetch_terms_by_parent` — Fetch Terms by Parent
- `cart_products_get_max_excerpt_word_count` — Get Max Excerpt Word Count
- `cart_products_get_pricing_widgets(productId)` — Get Pricing Widgets
- `cart_products_get(product)` — Get Product
- `cart_products_get_related(productId)` — Get Related Products
- `cart_products_list` — List Products (paginated)
- `cart_products_remove_shipping_class(postId)` ⚠ — Remove Shipping Class
- `cart_products_remove_tax_class(postId)` ⚠ — Remove Tax Class
- `cart_products_search_by_name` — Search Products by Name (paginated)
- `cart_products_suggest_sku` — Suggest SKU
- `cart_products_sync_taxonomy_terms(postId)` — Sync Taxonomy Terms
- `cart_products_update_long_desc_editor_mode(postId)` — Update Long Description Editor Mode
- `cart_products_update_detail(detailId)` — Update Product Detail
- `cart_products_update(postId)` — Update Product (post fields, detail, variants, gallery/featured image)
- `cart_products_update_shipping_class(postId)` — Update Shipping Class
- `cart_products_update_tax_class(postId)` — Update Tax Class
- `cart_products_bulk_update_variants` ⚠ — Bulk Update Product Variants
- `cart_products_group_bulk_update_variants` ⚠ — Group Bulk Update Variants
- `cart_products_toggle_tax_exemption(postId)` — Toggle Product Tax Exempt
- `cart_products_update_variant_tax_exemption(variantId)` — Update Variant Tax Settings
- `cart_products_list_reviews` — List Product Reviews (paginated)
- `cart_products_create_review` — Create Product Review
- `cart_products_get_review_stats` — Review Stats
- `cart_products_get_review(id)` — Product Review
- `cart_products_update_review(id)` — Update Product Review
- `cart_products_delete_review(id)` ⚠ — Product Review
- `cart_products_bulk_review_action` ⚠ — Bulk Review Action
- `cart_products_reply_to_review(id)` — Reply To Product Review
- `cart_products_delete_review_reply(reviewId, replyId)` ⚠ — Review Reply
- `cart_products_bulk_reply_to_reviews` ⚠ — Bulk Reply To Reviews

### cart_product_variants — Manage product variations: pricing, inventory and stock, bundles, upgrade paths, media, and variant search. PRICE UNITS: despite the API docs' blanket 'cents' claim, variation create/update prices (item_price, compare_price) are plain DOLLARS — sending cents stores a 100× price; read back after writing to confirm. Stock updates expect a variants wrapper with total_stock/available (422 errors name the missing fields).

- `cart_product_variants_create_variation` — Create Variation
- `cart_product_variants_delete_upgrade_path(id)` ⚠ — Delete Upgrade Path
- `cart_product_variants_delete_variation(variantId)` ⚠ — Delete Variation
- `cart_product_variants_fetch_variations_by_ids` — Fetch Variations by IDs
- `cart_product_variants_find_subscription` — Find Subscription Variants
- `cart_product_variants_get_bundle_info(productId)` — Get Bundle Info
- `cart_product_variants_get_pricing(productId)` — Get Product Pricing
- `cart_product_variants_get_upgrade_settings(id)` — Get Upgrade Settings
- `cart_product_variants_get_variation_upgrade_paths(variantId)` — Get Variation Upgrade Paths
- `cart_product_variants_list_all` — List All Variants (paginated)
- `cart_product_variants_list_variations` — List Product Variations (paginated)
- `cart_product_variants_save_bundle_info(variationId)` — Save Bundle Info
- `cart_product_variants_save_upgrade_path(id)` — Save Upgrade Path
- `cart_product_variants_search_options` — Search Product Variant Options (paginated)
- `cart_product_variants_search_by_name` — Search Variants by Name (paginated)
- `cart_product_variants_set_variation_media(variantId)` — Set Variation Media
- `cart_product_variants_update_inventory(postId, variantId)` — Update Inventory
- `cart_product_variants_update_manage_stock(postId)` — Update Manage Stock Setting
- `cart_product_variants_update_upgrade_path(id)` — Update Upgrade Path
- `cart_product_variants_update_option(postId)` — Update Variant Option
- `cart_product_variants_update_variation(variantId)` — Update Variation
- `cart_product_variants_update_variation_pricing_table(variantId)` — Update Variation Pricing Table

### cart_product_assets — Manage products' downloadable files and per-product integration feeds.

- `cart_product_assets_change_integration_status(product_id)` — Change Integration Status
- `cart_product_assets_delete_downloadable_file(downloadableId)` ⚠ — Delete Downloadable File
- `cart_product_assets_delete_integration(product_id, integration_id)` ⚠ — Delete Product Integration
- `cart_product_assets_get_downloadable_url(downloadableId)` — Get Downloadable URL
- `cart_product_assets_get_integration_feeds(productId)` — Get Product Integration Feeds
- `cart_product_assets_get_integration_settings(product_id, integration_name)` — Get Product Integration Settings
- `cart_product_assets_save_integration(product_id)` — Save Product Integration
- `cart_product_assets_sync_downloadable_files(postId)` — Sync Downloadable Files
- `cart_product_assets_update_downloadable_file(downloadableId)` — Update Downloadable File

### cart_customers — Look up, create, update, and manage store customers, their addresses, purchase stats, and linked WordPress users.

- `cart_customers_attach_user(customerId)` ⚠ — Attach WordPress User
- `cart_customers_bulk_actions` ⚠ — Bulk Actions
- `cart_customers_create_address(customerId)` — Create Address
- `cart_customers_create` — Create Customer
- `cart_customers_delete_address(customerId)` ⚠ — Delete Address
- `cart_customers_detach_user(customerId)` ⚠ — Detach WordPress User
- `cart_customers_find_order(customerId)` — Find Customer Order
- `cart_customers_get_attachable_users` — Get Attachable Users
- `cart_customers_get(customerId)` — Get Customer
- `cart_customers_get_addresses(customerId)` — Get Customer Addresses
- `cart_customers_get_orders(customerId)` — Get Customer Orders
- `cart_customers_get_stats(customer)` — Get Customer Stats
- `cart_customers_list` — List Customers (paginated)
- `cart_customers_recalculate_ltv(customerId)` — Recalculate Lifetime Value
- `cart_customers_set_primary_address(customerId)` — Set Primary Address
- `cart_customers_update_additional_info(customerId)` — Update Additional Info (Labels)
- `cart_customers_update_address(customerId)` — Update Address
- `cart_customers_update(customerId)` — Update Customer
- `cart_customers_mark_email_verified(customerId)` ⚠ — Mark Customer Email Verified

### cart_coupons — Manage discount coupons: create, update, delete, apply to or remove from orders, and check product eligibility.

- `cart_coupons_apply` — Apply Coupon
- `cart_coupons_cancel` ⚠ — Cancel Coupon
- `cart_coupons_check_product_eligibility` — Check Product Eligibility
- `cart_coupons_create` — Create Coupon
- `cart_coupons_delete(id)` ⚠ — Coupon
- `cart_coupons_get(id)` — Coupon Details
- `cart_coupons_get_settings` — Coupon Settings
- `cart_coupons_list_codes` — List Coupon Codes (paginated)
- `cart_coupons_list` — List Coupons (paginated)
- `cart_coupons_re_apply` — Re-apply Coupons
- `cart_coupons_store_settings` — Store Coupon Settings
- `cart_coupons_update(id)` — Update Coupon
- `cart_coupons_list_pricing_rules` — List Pricing Rules (paginated)
- `cart_coupons_create_pricing_rule` ⚠ — Create Pricing Rule
- `cart_coupons_get_pricing_rule(id)` — Pricing Rule
- `cart_coupons_update_pricing_rule(id)` ⚠ — Update Pricing Rule
- `cart_coupons_delete_pricing_rule(id)` ⚠ — Pricing Rule
- `cart_coupons_update_pricing_rule_status(id)` ⚠ — Update Pricing Rule Status

### cart_subscriptions — View and manage recurring subscriptions: cancel, re-sync from the payment gateway, switch payment methods, and handle early payments.

- `cart_subscriptions_cancel_auto_renew(subscription_uuid)` ⚠ — Cancel Auto-Renew
- `cart_subscriptions_cancel(order, subscription)` ⚠ — Cancel Subscription
- `cart_subscriptions_confirm_switch(subscription_uuid)` — Confirm Subscription Switch
- `cart_subscriptions_fetch_remote(order, subscription)` — Fetch Subscription from Remote
- `cart_subscriptions_generate_early_payment_link(order, subscription)` — Generate Early Payment Link
- `cart_subscriptions_get_customer(subscription_uuid)` — Get Customer Subscription Details
- `cart_subscriptions_get_or_create_plan(subscription_uuid)` — Get or Create Plan
- `cart_subscriptions_get_setup_intent_attempts(subscription_uuid)` — Get Setup Intent Remaining Attempts
- `cart_subscriptions_get(subscriptionOrderId)` — Get Subscription Details
- `cart_subscriptions_initiate_early_payment(subscription_uuid)` — Initiate Early Payment
- `cart_subscriptions_list_customer` — List Customer Subscriptions (paginated)
- `cart_subscriptions_list` — List Subscriptions (paginated)
- `cart_subscriptions_pause(order, subscription)` — Pause Subscription
- `cart_subscriptions_reactivate(order, subscription)` — Reactivate Subscription
- `cart_subscriptions_resume(order, subscription)` — Resume Subscription
- `cart_subscriptions_switch_payment_method(subscription_uuid)` — Switch Payment Method
- `cart_subscriptions_update_payment_method(subscription_uuid)` — Update Payment Method
- `cart_subscriptions_update_vendor_ids(order, subscription)` — Update Vendor IDs
- `cart_subscriptions_verify_vendor_ids(order, subscription)` — Verify Vendor IDs

### cart_tax — Manage tax classes, tax rates, per-country configuration, EU VAT/OSS overrides, and order tax records.

- `cart_tax_create_class` — Create Tax Class
- `cart_tax_create_rate` — Create Tax Rate
- `cart_tax_delete_shipping_override(id)` ⚠ — Delete Shipping Tax Override
- `cart_tax_delete_class(id)` ⚠ — Delete Tax Class
- `cart_tax_delete_rate(id)` ⚠ — Delete Tax Rate
- `cart_tax_get_country_id(country_code)` — Get Country Tax ID
- `cart_tax_get_country_rates(country_code)` — Get Country Tax Rates
- `cart_tax_get_preconfigured_rates` — Get Preconfigured Tax Rates
- `cart_tax_get_settings` — Get Tax Settings
- `cart_tax_list_all_rates` — List All Tax Rates (paginated)
- `cart_tax_list_classes` — List Tax Classes (paginated)
- `cart_tax_list_records` — List Tax Records (paginated)
- `cart_tax_mark_as_filed` — Mark Taxes as Filed
- `cart_tax_save_configured_countries` — Save Configured Countries
- `cart_tax_save_country_id(country_code)` — Save Country Tax ID
- `cart_tax_save_eu_vat_cross_border_settings` — Save EU VAT Cross-Border Settings
- `cart_tax_save_shipping_override` — Save Shipping Tax Override
- `cart_tax_save_settings` — Save Tax Settings
- `cart_tax_update_rate(id)` — Update Tax Rate
- `cart_tax_delete_product_override(id)` ⚠ — Delete Product Category Tax Override
- `cart_tax_get_eu_vat_product_overrides` — Get EU VAT Product Overrides
- `cart_tax_get_oss_country_rates` — Get OSS Country Rates
- `cart_tax_get_product_overrides(country_code)` — Get Product Category Tax Overrides
- `cart_tax_reset_eu_vat_rates` ⚠ — Reset EU VAT Rates
- `cart_tax_save_oss_country_rates` — Save OSS Country Rates
- `cart_tax_save_product_override` — Save Product Category Tax Override
- `cart_tax_update_country_status(country_code)` — Update Country Tax Status

### cart_shipping — Manage shipping zones, shipping methods, and shipping classes.

- `cart_shipping_create_class` — Create Shipping Class
- `cart_shipping_create_method` — Create Shipping Method
- `cart_shipping_create_zone` — Create Shipping Zone
- `cart_shipping_delete_class(id)` ⚠ — Delete Shipping Class
- `cart_shipping_delete_method(method_id)` ⚠ — Delete Shipping Method
- `cart_shipping_delete_zone(id)` ⚠ — Delete Shipping Zone
- `cart_shipping_get_class(id)` — Get Shipping Class
- `cart_shipping_get_zone(id)` — Get Shipping Zone
- `cart_shipping_get_zone_states` — Get Zone States
- `cart_shipping_list_classes` — List Shipping Classes (paginated)
- `cart_shipping_list_zones` — List Shipping Zones (paginated)
- `cart_shipping_update_class(id)` — Update Shipping Class
- `cart_shipping_update_method` — Update Shipping Method
- `cart_shipping_update_zone(id)` — Update Shipping Zone
- `cart_shipping_update_zone_order` — Update Zone Order
- `cart_shipping_get_packages` — Get Shipping Packages
- `cart_shipping_get_zone_countries` — Get Countries By Continent
- `cart_shipping_save_packages` — Save Shipping Packages
- `cart_shipping_list_carriers` — List Shipping Carriers (paginated)
- `cart_shipping_update_carrier_settings(slug)` ⚠ — Update Shipping Carrier Settings
- `cart_shipping_run_carrier_action(slug, carrier_action)` ⚠ — Run Shipping Carrier Action
- `cart_shipping_get_carrier_options` — Carrier Options For Shipments

### cart_settings — Read or update store settings: general store options, modules and addons, permissions, payment methods, storage drivers, and checkout fields.

- `cart_settings_activate_payment_addon` ⚠ — Activate Payment Addon
- `cart_settings_activate_plugin_addon` ⚠ — Activate Plugin Addon
- `cart_settings_check_paypal_webhook` — Check PayPal Webhook
- `cart_settings_disconnect_payment_method` ⚠ 🔒 — Disconnect Payment Method
- `cart_settings_exchange_paypal_seller_auth_token` — Exchange PayPal Seller Auth Token
- `cart_settings_get_active_storage_drivers` — Get Active Storage Drivers
- `cart_settings_get_checkout_fields` — Get Checkout Fields
- `cart_settings_get_email_shortcodes` — Get Email Shortcodes
- `cart_settings_get_module` — Get Module Settings
- `cart_settings_get_payment_method_connection_info` — Get Payment Method Connection Info
- `cart_settings_get_payment_method` — Get Payment Method Settings
- `cart_settings_get_permissions` — Get Permissions
- `cart_settings_get_plugin_addons` — Get Plugin Addons
- `cart_settings_get_storage_driver(driver)` — Get Storage Driver Settings
- `cart_settings_get_store` — Get Store Settings
- `cart_settings_install_payment_addon` ⚠ 🔒 — Install Payment Addon
- `cart_settings_install_plugin_addon` ⚠ 🔒 — Install Plugin Addon
- `cart_settings_list_all_payment_methods` — List All Payment Methods (paginated)
- `cart_settings_list_all_storage_drivers` — List All Storage Drivers (paginated)
- `cart_settings_reorder_payment_methods` — Reorder Payment Methods
- `cart_settings_save_checkout_fields` — Save Checkout Fields
- `cart_settings_save_confirmation` — Save Confirmation Settings
- `cart_settings_save_module` — Save Module Settings
- `cart_settings_save_payment_method_design` — Save Payment Method Design
- `cart_settings_save_payment_method` ⚠ — Save Payment Method Settings
- `cart_settings_save_permissions` ⚠ — Save Permissions
- `cart_settings_save_storage_driver` — Save Storage Driver Settings
- `cart_settings_save_store` — Save Store Settings
- `cart_settings_setup_paypal_webhook` — Setup PayPal Webhook
- `cart_settings_verify_storage_driver_connection` — Verify Storage Driver Connection
- `cart_settings_change_storage_driver_status` — Change Storage Driver Status
- `cart_settings_create_storage_bucket` — Create Storage Bucket
- `cart_settings_get_mcp_config_snippets` — Get MCP Config Snippets
- `cart_settings_get_mcp_status` — Get MCP Status
- `cart_settings_install_mcp_adapter` ⚠ — Install MCP Adapter
- `cart_settings_list_storage_buckets` — List Storage Buckets
- `cart_settings_reset_storage_driver` ⚠ — Reset Storage Driver Settings
- `cart_settings_toggle_mcp` ⚠ — Toggle MCP
- `cart_settings_verify_turnstile_keys` — Verify Turnstile Keys
- `cart_settings_save_checkout_field_order` — Save Checkout Field Order
- `cart_settings_test_payment_method_connection` ⚠ — Test Payment Method Connection
- `cart_settings_enable_mcp_hub` ⚠ — Enable FluentHub MCP Server
- `cart_settings_get_multi_currency` — Multi-Currency Settings
- `cart_settings_save_multi_currency` ⚠ — Save Multi-Currency Settings
- `cart_settings_get_currency_rates` — Currency Exchange Rates
- `cart_settings_save_currency_rates` ⚠ — Save Currency Exchange Rates
- `cart_settings_add_s3_compatible_storage` ⚠ — Add S3-Compatible Storage Provider
- `cart_settings_delete_s3_compatible_storage(id)` ⚠ — S3-Compatible Storage Provider

### cart_email_notifications — Manage the store's transactional email templates, global email settings, reminders, and previews.

- `cart_email_notifications_enable(name)` — Enable/Disable Notification
- `cart_email_notifications_get(notification)` — Get Single Notification
- `cart_email_notifications_get_reminders` — Get Scheduling Settings
- `cart_email_notifications_get_settings` — Get Global Email Settings
- `cart_email_notifications_get_shortcodes` — Get Shortcodes
- `cart_email_notifications_list` — List All Notifications (paginated)
- `cart_email_notifications_preview_default_template` — Preview Default Template
- `cart_email_notifications_preview` — Preview Notification
- `cart_email_notifications_save_reminders` — Save Scheduling Settings
- `cart_email_notifications_save_settings` — Save Global Email Settings
- `cart_email_notifications_update(notification)` — Update Notification
- `cart_email_notifications_get_digest_settings` — Get Store Digest Settings
- `cart_email_notifications_save_digest_settings` — Save Store Digest Settings
- `cart_email_notifications_send_digest_test` — Send Test Digest Email
- `cart_email_notifications_send_manual_reminder` ⚠ — Send Manual Reminder

### cart_reports — Read-only store analytics: revenue, orders, products, customers, subscriptions, refunds, licenses, and dashboard summaries.

- `cart_reports_country_heat_map` — Get Country Heat Map
- `cart_reports_dashboard_stats` — Get Dashboard Stats
- `cart_reports_fetch_new_vs_returning_customer` — Get New vs Returning Customers
- `cart_reports_fetch_by_day_and_hour` — Get Report by Day and Hour
- `cart_reports_fetch_meta` — Get Report Meta
- `cart_reports_fetch_top_sold_products` — Get Top Sold Products
- `cart_reports_future_renewals` — Get Future Renewals
- `cart_reports_get_overview` — Get Reports Overview
- `cart_reports_get_recent_activities` — Get Recent Activities
- `cart_reports_get_recent_orders` — Get Recent Orders
- `cart_reports_get_revenue` — Get Revenue Data
- `cart_reports_item_count_distribution` — Get Item Count Distribution
- `cart_reports_license_chart` — Get License Chart
- `cart_reports_license_pie_chart` — Get License Pie Chart
- `cart_reports_license_summary` — Get License Summary
- `cart_reports_order_chart` — Get Order Chart
- `cart_reports_order_completion_time` — Get Order Completion Time
- `cart_reports_order_value_distribution` — Get Order Value Distribution
- `cart_reports_sales_growth_chart` — Get Sales Growth Chart
- `cart_reports_sources` — Get Source Report
- `cart_reports_subscription_cohorts` — Get Subscription Cohorts
- `cart_reports_subscription_retention` — Get Subscription Retention
- `cart_reports_weeks_between_refund` — Get Weeks Between Refund
- `cart_reports_channel_rules` — Get Channel Rules
- `cart_reports_coupon_overview` — Get Coupon Overview
- `cart_reports_coupons` — Get Coupons
- `cart_reports_customer_insights` — Get Customer Insights
- `cart_reports_customer_overview` — Get Customer Overview
- `cart_reports_customer_repeat` — Get Customer Repeat Purchases
- `cart_reports_customer_segment_customers` — Get Customer Segment Customers
- `cart_reports_customer_segments` — Get Customer Segments
- `cart_reports_customer_value` — Get Customer Value
- `cart_reports_failed_orders` — Get Failed Orders
- `cart_reports_installments` — Get Installments
- `cart_reports_installments_at_risk` — Get Installments at Risk
- `cart_reports_installments_variations` — Get Installments by Variation
- `cart_reports_locations` — Get Locations
- `cart_reports_order_mix` — Get Order Mix
- `cart_reports_payment_methods` — Get Payment Methods
- `cart_reports_payment_methods_disputes` — Get Payment Method Disputes
- `cart_reports_payment_methods_methods` — Get Payment Method Types
- `cart_reports_product_comparison` — Get Product Comparison
- `cart_reports_product_comparison_launch` — Get Product Comparison Since Launch
- `cart_reports_product_detail` — Get Product Detail
- `cart_reports_product_sales` — Get Product Sales
- `cart_reports_refunds_overview` — Get Refunds Overview
- `cart_reports_source_channels` — Get Source Channels
- `cart_reports_subscription_health` — Get Subscription Health
- `cart_reports_subscription_rebuys` — Get Subscription Rebuys
- `cart_reports_subscription_variations` — Get Subscription Variations
- `cart_reports_subscriptions_overview` — Get Subscriptions Overview
- `cart_reports_product_comparison_subscriptions` — Product Comparison: Subscriptions
- `cart_reports_product_comparison_overlap` — Product Comparison: Customer Overlap

### cart_integrations — Manage global integration feeds and provider settings, and install or activate integration addons.

- `cart_integrations_chained_data_request` — Chained Data Request
- `cart_integrations_change_feed_status(integration_id)` — Change Feed Status
- `cart_integrations_delete_feed(integration_id)` ⚠ — Feed
- `cart_integrations_get_dynamic_options` — Dynamic Options
- `cart_integrations_get_feed_lists` — Feed Merge Fields (Lists)
- `cart_integrations_get_feed_settings` — Feed Settings
- `cart_integrations_get_global_feeds` — List Global Integration Feeds
- `cart_integrations_get_global_settings` — Global Integration Settings
- `cart_integrations_install_addon_plugin` ⚠ — Install and Activate Add-on Plugin
- `cart_integrations_list_addons` — List Available Add-ons (paginated)
- `cart_integrations_save_feed_settings` — Save Feed Settings
- `cart_integrations_set_global_settings` — Save Global Integration Settings

### cart_files — List, upload, and delete files in the store's configured storage drivers.

- `cart_files_delete` ⚠ — Delete File
- `cart_files_get_bucket_list` — Get Bucket List
- `cart_files_list` — List Files (paginated)
- `cart_files_upload_editor` — Upload Editor File
- `cart_files_upload` — Upload File

### cart_labels_attributes — Manage store labels and product attribute groups and their terms.

- `cart_labels_attributes_create_group` — Create Attribute Group
- `cart_labels_attributes_create` — Create Label
- `cart_labels_attributes_delete_group(group_id)` ⚠ — Delete Attribute Group
- `cart_labels_attributes_delete_term(group_id, term_id)` ⚠ — Delete Attribute Term
- `cart_labels_attributes_get_group(group_id)` — Get Attribute Group
- `cart_labels_attributes_list_groups` — List Attribute Groups (paginated)
- `cart_labels_attributes_list_terms(group_id)` — List Attribute Terms (paginated)
- `cart_labels_attributes_list` — List Labels (paginated)
- `cart_labels_attributes_update_group(group_id)` — Update Attribute Group
- `cart_labels_attributes_update_term(group_id, term_id)` — Update Attribute Term
- `cart_labels_attributes_update_selections` — Update Label Selections
- `cart_labels_attributes_create_terms(group_id)` — Create Attribute Terms
- `cart_labels_attributes_get_library` — Get Attribute Groups Library
- `cart_labels_attributes_reorder_groups` — Reorder Attribute Groups
- `cart_labels_attributes_reorder_terms(group_id)` — Reorder Attribute Terms

### cart_utilities — Store utilities: dashboard stats and onboarding, activity log, order notes, print templates, country data, filter options, and retention snapshots; saved list views (filters) for the admin UI.

- `cart_utilities_generate_retention_snapshots` — Generate Retention Snapshots
- `cart_utilities_retention_snapshots_step` — Retention Snapshot Step
- `cart_utilities_save_channel_rules` — Save Channel Rules
- `cart_utilities_attach_note_to_order` — Attach Note to Order
- `cart_utilities_create_all_pages` — Create All Pages
- `cart_utilities_create_single_page` — Create Single Page
- `cart_utilities_delete_activity(id)` ⚠ — Delete Activity
- `cart_utilities_get_country_info` — Get Country Info
- `cart_utilities_get_dashboard_stats` — Get Dashboard Stats
- `cart_utilities_get_filter_options` — Get Filter Options
- `cart_utilities_get_onboarding_data` — Get Onboarding Data
- `cart_utilities_get_onboarding_settings` — Get Onboarding Settings
- `cart_utilities_get_print_templates` — Get Print Templates
- `cart_utilities_get_search_options` — Get Search Options
- `cart_utilities_get_widgets` — Get Widgets
- `cart_utilities_initialize_app` — Initialize App
- `cart_utilities_list_activities` — List Activities (paginated)
- `cart_utilities_list_attachments` — List Attachments (paginated)
- `cart_utilities_list_countries` — List Countries (paginated)
- `cart_utilities_mark_activity_read(id)` — Mark Activity Read/Unread
- `cart_utilities_save_onboarding_settings` — Save Onboarding Settings
- `cart_utilities_save_print_templates` — Save Print Templates
- `cart_utilities_upload_attachment` — Upload Attachment
- `cart_utilities_run_data_backfills` ⚠ — Run Pending Data Backfills
- `cart_utilities_save_onboarding_tax_settings` — Save Onboarding Tax Settings
- `cart_utilities_create_saved_view` — Create Saved View
- `cart_utilities_delete_saved_view(id)` ⚠ — Delete Saved View
- `cart_utilities_list_saved_views` — List Saved Views (paginated)
- `cart_utilities_update_saved_view(id)` — Update Saved View

### cart_storefront — Read-only public storefront data: published products, rendered product listings, and product search — no authentication required.

- `cart_storefront_get_product_views` — Get Product Views
- `cart_storefront_list_products` — List Products (paginated)
- `cart_storefront_search_products` — Search Products (paginated)
- `cart_storefront_list_product_reviews(postId)` — List Published Reviews For A Product (paginated)
- `cart_storefront_get_product_rating_summary(postId)` — Product Rating Summary
- `cart_storefront_list_all_product_reviews` — List Published Reviews Across Products (paginated)
- `cart_storefront_list_review_replies(postId, reviewId)` — List Review Replies (paginated)
- `cart_storefront_get_review_modal(postId, reviewId)` — Review Modal View
- `cart_storefront_submit_review(postId)` ⚠ — Submit A Review As The Current User
- `cart_storefront_update_own_review(postId, reviewId)` — Update The Current User's Review
- `cart_storefront_vote_review(reviewId)` — Vote On A Review
- `cart_storefront_reply_to_own_review(postId, reviewId)` — Reply On A Review Thread

### cart_checkout — Checkout-session operations: place an order, fetch payment and shipping info for the cart, and log a customer in. These endpoints expect a customer browser session (cookie + nonce); most will be rejected under Application Password auth — see docs/api-reference/auth.md.

- `cart_checkout_get_available_shipping_methods` — Get Available Shipping Methods
- `cart_checkout_get_summary` — Get Checkout Summary
- `cart_checkout_get_country_info` — Get Country Info
- `cart_checkout_get_order_info` — Get Order Info
- `cart_checkout_get_shipping_methods_list_view` — Get Shipping Methods List View
- `cart_checkout_login` — Login
- `cart_checkout_place_order` — Place Order

### cart_customer_portal — Customer-portal operations on the logged-in customer's own profile, orders, addresses, subscriptions, and downloads. These endpoints expect a customer browser session (cookie + nonce); most will be rejected under Application Password auth — see docs/api-reference/auth.md.

- `cart_customer_portal_create_address_checkout` — Create Address (Checkout)
- `cart_customer_portal_create_profile_address` — Create Profile Address
- `cart_customer_portal_dashboard_overview` — Dashboard Overview
- `cart_customer_portal_delete_profile_address` ⚠ — Delete Profile Address
- `cart_customer_portal_get_order_details(order_uuid)` — Get Order Details
- `cart_customer_portal_get_profile_details` — Get Profile Details
- `cart_customer_portal_get_transaction_billing_address(transaction_uuid)` — Get Transaction Billing Address
- `cart_customer_portal_get_upgrade_paths(order_uuid)` — Get Upgrade Paths
- `cart_customer_portal_list_downloads` — List Downloads (paginated)
- `cart_customer_portal_list_orders` — List Orders (paginated)
- `cart_customer_portal_make_profile_address_primary` — Make Profile Address Primary
- `cart_customer_portal_save_transaction_billing_address(transaction_uuid)` — Save Transaction Billing Address
- `cart_customer_portal_select_address_for_checkout(customerAddressId)` — Select Address for Checkout
- `cart_customer_portal_update_profile_address` — Update Profile Address
- `cart_customer_portal_update_profile_details` — Update Profile Details
- `cart_customer_portal_get_sections` — Get Portal Sections
- `cart_customer_portal_pause_subscription(subscription_uuid)` ⚠ — Pause Subscription
- `cart_customer_portal_resume_subscription(subscription_uuid)` — Resume Subscription
- `cart_customer_portal_list_my_reviews` — List The Current Customer's Reviews (paginated)
- `cart_customer_portal_get_review_submission_form` — Review Submission Form

### cart_licensing — Manage software licenses: view, extend, regenerate keys, change limits, activate or deactivate sites, plus the public license verification endpoints (FluentCart Pro).

- `cart_licensing_activate_plugin_license` — Activate Plugin License
- `cart_licensing_activate_site_admin(id)` — Activate Site (Admin)
- `cart_licensing_deactivate_plugin_license` ⚠ — Deactivate Plugin License
- `cart_licensing_deactivate_site_admin(id)` ⚠ — Deactivate Site (Admin)
- `cart_licensing_deactivate_site_customer(license_key)` ⚠ — Deactivate Site (Customer)
- `cart_licensing_delete_license(id)` ⚠ — Delete License
- `cart_licensing_extend_license_validity(id)` ⚠ — Extend License Validity
- `cart_licensing_get_customer_license_details(license_key)` — Get Customer License Details
- `cart_licensing_get_customer_licenses_admin(id)` — Get Customer Licenses (Admin)
- `cart_licensing_get_license_activations(license_key)` — Get License Activations
- `cart_licensing_get_license_details(id)` — Get License Details
- `cart_licensing_get_plugin_license_status` — Get Plugin License Status
- `cart_licensing_get_product_license_settings(id)` — Get Product License Settings
- `cart_licensing_list_customer_licenses` — List Customer Licenses (paginated)
- `cart_licensing_list_licenses` — List Licenses (paginated)
- `cart_licensing_public_activate_license` — Activate License
- `cart_licensing_public_check_license` — Check License
- `cart_licensing_public_deactivate_license` ⚠ — Deactivate License
- `cart_licensing_public_download_license_package` — Download License Package
- `cart_licensing_public_get_license_version` — Get License Version
- `cart_licensing_regenerate_license_key(id)` ⚠ 🔒 — Regenerate License Key
- `cart_licensing_save_product_license_settings(id)` — Save Product License Settings
- `cart_licensing_update_license_activation_limit(id)` ⚠ — Update License Activation Limit
- `cart_licensing_update_license_status(id)` ⚠ — Update License Status
- `cart_licensing_get_license_site(id)` — Get License Site
- `cart_licensing_list_license_sites` — List License Sites (paginated)

### cart_roles — Manage FluentCart shop roles, permissions, and user assignments (FluentCart Pro).

- `cart_roles_assign` ⚠ — Assign Role
- `cart_roles_delete_assignment(key)` ⚠ — Delete Role Assignment
- `cart_roles_get(key)` — Get Role
- `cart_roles_list_managers` — List Managers (paginated)
- `cart_roles_list` — List Roles (paginated)
- `cart_roles_search_users` — Search Users (paginated)
- `cart_roles_update(key)` ⚠ — Update Role

### cart_order_bumps — Manage checkout order bumps: list, create, update, and delete (FluentCart Pro).

- `cart_order_bumps_create` — Create Order Bump
- `cart_order_bumps_delete(id)` ⚠ — Delete Order Bump
- `cart_order_bumps_get(id)` — Get Order Bump
- `cart_order_bumps_list` — List Order Bumps (paginated)
- `cart_order_bumps_update(id)` — Update Order Bump
- `cart_order_bumps_get_settings` — Order Bump Settings
- `cart_order_bumps_save_settings` ⚠ — Save Order Bump Settings
- `cart_order_bumps_create_template` — Create Order Bump Template
- `cart_order_bumps_get_template(template_id)` — Order Bump Template
- `cart_order_bumps_update_template(template_id)` — Update Order Bump Template
- `cart_order_bumps_delete_template(template_id)` ⚠ — Order Bump Template
- `cart_order_bumps_reset_template(template_id)` ⚠ — Reset Order Bump Template
- `cart_order_bumps_update_status(id)` ⚠ — Update Order Bump Status

### cart_inventory — Stock across all products and variants: list and stats, single and bulk stock updates, adjustment history, and inventory export. bulk_update_stock rewrites stock levels for many variants in one call and is confirm-gated; update_stock changes one.

- `cart_inventory_bulk_update_stock` ⚠ — Bulk Update Stock
- `cart_inventory_export` — Export Inventory
- `cart_inventory_get_adjustment_history` — Get Adjustment History
- `cart_inventory_get_stats` — Get Inventory Stats
- `cart_inventory_list` — List Inventory (paginated)
- `cart_inventory_update_stock` — Update Stock
- `cart_inventory_list_variants` — List Inventory Variants (paginated)

### cart_data_export — Batch data exports of customers, orders, subscriptions and licenses, plus the export schema (available columns) for each. Exports are paged batches: read the schema first, then call the batch export repeatedly with the offset it returns.

- `cart_data_export_customers_batch` — Export Customers Batch
- `cart_data_export_licenses_batch` — Export Licenses Batch
- `cart_data_export_orders_batch` — Export Orders Batch
- `cart_data_export_subscriptions_batch` — Export Subscriptions Batch
- `cart_data_export_get_customers_schema` — Get Customers Export Schema
- `cart_data_export_get_licenses_schema` — Get Licenses Export Schema
- `cart_data_export_get_orders_schema` — Get Orders Export Schema
- `cart_data_export_get_subscriptions_schema` — Get Subscriptions Export Schema
- `cart_data_export_get_accounting_schema` — Accounting Export Schema
- `cart_data_export_accounting_batch` — Export Accounting Batch

### cart_pdf_templates — PDF receipt/invoice templates: list, get, save and delete templates, factory defaults, PDF engine status, preview download, and the seller details printed on documents.

- `cart_pdf_templates_create` — Create PDF Template
- `cart_pdf_templates_delete(template_id)` ⚠ — Delete PDF Template
- `cart_pdf_templates_download_preview` — Download PDF Preview
- `cart_pdf_templates_get_factory_default` — Get Factory Default Templates
- `cart_pdf_templates_get_status` — Get PDF Status
- `cart_pdf_templates_get(template_id)` — Get PDF Template
- `cart_pdf_templates_get_saved` — Get Saved Templates
- `cart_pdf_templates_get_seller_details` — Get Seller Details
- `cart_pdf_templates_list` — List PDF Templates (paginated)
- `cart_pdf_templates_save(template_id)` — Save PDF Template
- `cart_pdf_templates_save_seller_details` — Save Seller Details

## WP Social Ninja (`social_*`)

### social_reviews — Manage the reviews collected from connected platforms: list, edit, duplicate, categorize, change status, or mark as spam.

- `social_reviews_list` — List Reviews (paginated)
- `social_reviews_create` — Create Review
- `social_reviews_delete` ⚠ — Delete Reviews
- `social_reviews_update(id)` — Update Review
- `social_reviews_duplicate` — Duplicate Review
- `social_reviews_update_statuses` — Update Review Statuses
- `social_reviews_mark_spam` — Mark Reviews as Spam
- `social_reviews_bulk_assign_category` — Bulk Assign Review Category
- `social_reviews_list_categories` — List Review Categories (paginated)
- `social_reviews_update_category(id)` — Update Review Category
- `social_reviews_delete_category(id)` ⚠ — Delete Review Category

### social_testimonials — Manage hand-written testimonials, their statuses, spam flags, and categories.

- `social_testimonials_list` — List Testimonials (paginated)
- `social_testimonials_create` — Create Testimonial
- `social_testimonials_delete` ⚠ — Delete Testimonials
- `social_testimonials_update(id)` — Update Testimonial
- `social_testimonials_duplicate` — Duplicate Testimonial
- `social_testimonials_update_statuses` — Update Testimonial Statuses
- `social_testimonials_mark_spam` — Mark Testimonials as Spam
- `social_testimonials_bulk_assign_category` — Bulk Assign Testimonial Category
- `social_testimonials_list_categories` — List Testimonial Categories (paginated)
- `social_testimonials_update_category(id)` — Update Testimonial Category
- `social_testimonials_delete_category(id)` ⚠ — Delete Testimonial Category

### social_templates — Manage the review and social-feed widget templates rendered on the site via shortcodes and blocks.

- `social_templates_list` — List Templates (paginated)
- `social_templates_create` — Create Template
- `social_templates_delete` ⚠ — Delete Templates
- `social_templates_duplicate` — Duplicate Template
- `social_templates_update_title(id)` — Update Template Title
- `social_templates_get_reviews(id)` — Get Reviews Template Meta
- `social_templates_update_reviews(id)` — Update Reviews Template Meta
- `social_templates_edit_reviews(id)` — Edit Reviews Template
- `social_templates_load_more_reviews(id)` — Load More Template Reviews
- `social_templates_can_enable_ai_summary(id)` — Can Enable AI Summary
- `social_templates_get_reviews_first_round(id, isFirstRound)` — Get Reviews Template (First Round)
- `social_templates_get_feed(id)` — Get Feed Template Meta
- `social_templates_update_feed(id)` — Update Feed Template Meta
- `social_templates_edit_feed(id)` — Edit Feed Template

### social_platforms — Connect review and feed platforms (Google, Facebook, Instagram, …), manage their configs, and sync their content.

- `social_platforms_list` — List Platforms (paginated)
- `social_platforms_list_enabled` — List Enabled Platforms (paginated)
- `social_platforms_get_statuses` — Get Platform Statuses
- `social_platforms_update_statuses` — Update Platform Statuses
- `social_platforms_update_addons` — Update Platform Addons
- `social_platforms_subscribe_updates` — Subscribe to Platform Updates
- `social_platforms_get_dashboard_notices` — Get Dashboard Notices
- `social_platforms_update_dashboard_notices` — Update Dashboard Notices
- `social_platforms_get_review_configs` — Get Review Platform Configs
- `social_platforms_save_review_config` — Save Review Platform Config
- `social_platforms_delete_review_config` ⚠ — Delete Review Platform Config
- `social_platforms_prepare_review_connect` — Prepare Review Platform Connect
- `social_platforms_consume_review_connect` — Consume Review Platform Connect
- `social_platforms_sync_reviews` — Manually Sync Platform Reviews
- `social_platforms_fetch_reviews` — Fetch Platform Reviews
- `social_platforms_get_feed_configs` — Get Feed Platform Configs
- `social_platforms_save_feed_config` — Save Feed Platform Config
- `social_platforms_delete_feed_config` ⚠ — Delete Feed Platform Config
- `social_platforms_prepare_feed_connect` — Prepare Feed Platform Connect
- `social_platforms_consume_feed_connect` — Consume Feed Platform Connect

### social_chat_widgets — Manage floating chat widgets (WhatsApp, Messenger, Telegram, …) shown on the site.

- `social_chat_widgets_list` — List Chat Widgets (paginated)
- `social_chat_widgets_create` — Create Chat Widget
- `social_chat_widgets_update_statuses` — Update Chat Widget Statuses
- `social_chat_widgets_delete` ⚠ — Delete Chat Widgets
- `social_chat_widgets_duplicate` — Duplicate Chat Widget
- `social_chat_widgets_get(id)` — Get Chat Widget Meta
- `social_chat_widgets_update(id)` — Update Chat Widget Meta
- `social_chat_widgets_reset(id)` ⚠ — Reset Chat Widget Meta

### social_notifications — Manage sales/social-proof notification popups.

- `social_notifications_list` — List Notifications (paginated)
- `social_notifications_create` — Create Notification
- `social_notifications_update` — Update Notification
- `social_notifications_delete` ⚠ — Delete Notifications
- `social_notifications_duplicate` — Duplicate Notification

### social_shoppable — Manage the shoppable Instagram feed and its product-tagged posts.

- `social_shoppable_get_feed` — Get Shoppable Feed
- `social_shoppable_update_feed` — Update Shoppable Feed
- `social_shoppable_delete_feed` ⚠ — Delete Shoppable Feed
- `social_shoppable_list_posts` — List Shoppable Posts (paginated)
- `social_shoppable_update_template_settings(id)` — Update Shoppable Template Settings

### social_settings — Global WP Social Ninja settings: general and advanced options, translations, licensing, managers, resets, and the onboarding wizard. The manager endpoints (/pro/settings/managers) require WP Social Ninja Pro.

- `social_settings_get` — Get Global Settings
- `social_settings_save` — Save Global Settings
- `social_settings_delete` ⚠ — Delete Global Settings
- `social_settings_get_advanced` — Get Advanced Settings
- `social_settings_save_advanced` — Save Advanced Settings
- `social_settings_get_translations` — Get Translations
- `social_settings_save_translations` — Save Translations
- `social_settings_get_license` — Get License
- `social_settings_activate_license` — Activate License
- `social_settings_deactivate_license` ⚠ — Deactivate License
- `social_settings_delete_twitter_card` ⚠ — Delete Twitter Card Connection
- `social_settings_reset_cached_images` ⚠ — Reset Cached Images
- `social_settings_reset_error_log` ⚠ — Reset Error Log
- `social_settings_delete_all_data` ⚠ 🔒 — Delete All Plugin Data
- `social_settings_search_pages` — Search Site Pages (paginated)
- `social_settings_list_managers` — List Managers (paginated)
- `social_settings_add_manager` ⚠ — Add Manager
- `social_settings_update_manager` ⚠ — Update Manager
- `social_settings_delete_manager(id)` ⚠ — Delete Manager
- `social_settings_get_onboarding` — Get Onboarding State
- `social_settings_save_onboarding` — Save Onboarding Step
- `social_settings_get_onboarding_config` — Get Onboarding Config
- `social_settings_skip_onboarding` — Skip Onboarding

### social_collection — Collect new reviews: review forms, custom sources, get-reviews QR codes, form captcha, FluentCRM tagging, and WooCommerce/FluentCart review imports. Requires WP Social Ninja Pro (all endpoints live under /pro/).

- `social_collection_list_review_forms` — List Review Forms (paginated)
- `social_collection_create_review_form` — Create Review Form
- `social_collection_delete_review_forms` ⚠ — Delete Review Forms
- `social_collection_get_review_form(id)` — Get Review Form
- `social_collection_update_review_form(id)` — Update Review Form
- `social_collection_duplicate_review_form(id)` — Duplicate Review Form
- `social_collection_update_review_form_statuses` — Update Review Form Statuses
- `social_collection_list_custom_sources` — List Custom Sources (paginated)
- `social_collection_create_custom_source` — Create Custom Source
- `social_collection_delete_custom_sources` ⚠ — Delete Custom Sources
- `social_collection_get_custom_source(id)` — Get Custom Source
- `social_collection_save_custom_source_settings(id)` — Save Custom Source Settings
- `social_collection_list_custom_source_form_templates` — List Custom Source Form Templates (paginated)
- `social_collection_list_qr_codes` — List Get-Reviews QR Codes (paginated)
- `social_collection_create_qr_code` — Create Get-Reviews QR Code
- `social_collection_update_qr_code(id)` — Update Get-Reviews QR Code
- `social_collection_delete_qr_code(id)` ⚠ — Delete Get-Reviews QR Code
- `social_collection_list_review_platforms` — List Review Collection Platforms (paginated)
- `social_collection_get_review_form_captcha` — Get Review Form Captcha
- `social_collection_save_review_form_captcha` — Save Review Form Captcha
- `social_collection_delete_review_form_captcha` ⚠ — Delete Review Form Captcha
- `social_collection_get_fluentcrm_review_tag` — Get FluentCRM Review Tag
- `social_collection_save_fluentcrm_review_tag` — Save FluentCRM Review Tag
- `social_collection_import_woocommerce_reviews` — Import WooCommerce Reviews
- `social_collection_restart_woocommerce_import` — Restart WooCommerce Review Import
- `social_collection_get_woocommerce_import_progress` — Get WooCommerce Import Progress
- `social_collection_quick_setup_woocommerce` — Quick Setup WooCommerce Reviews
- `social_collection_quick_setup_fluent_cart` — Quick Setup FluentCart Reviews
- `social_collection_connect_fluent_cart_products` — Connect All FluentCart Products

## Fluent Forms (`forms_*`)

### forms_forms — Create, read, update, duplicate, convert and delete forms, and inspect their fields, shortcodes, embedding pages and edit history.

- `forms_forms_list` — List Forms (paginated)
- `forms_forms_create` — Create Form
- `forms_forms_ping` — Ping Forms API
- `forms_forms_list_templates` — List Form Templates (paginated)
- `forms_forms_get(form_id)` — Get Form
- `forms_forms_update(form_id)` — Update Form
- `forms_forms_delete(form_id)` ⚠ — Delete Form
- `forms_forms_duplicate(form_id)` — Duplicate Form
- `forms_forms_convert(form_id)` ⚠ — Convert Form Type (rewrites the form)
- `forms_forms_clear_edit_history(form_id)` ⚠ — Clear Form Edit History
- `forms_forms_get_edit_history(form_id)` — Get Form Edit History
- `forms_forms_get_fields(form_id)` — Get Form Fields
- `forms_forms_find_shortcode_page(form_id)` — Find Form Shortcode Page
- `forms_forms_list_pages(form_id)` — List Pages Embedding the Form (paginated)
- `forms_forms_get_resources(form_id)` — Get Form Resources
- `forms_forms_get_shortcodes(form_id)` — Get Form Shortcodes
- `forms_forms_reset_analytics(form_id)` ⚠ — Reset Form Analytics

### forms_submissions — Read and manage form submissions (entries): filters, notes, logs, statuses, favorites, bulk actions, and the public submission endpoint.

- `forms_submissions_list` — List Submissions (paginated)
- `forms_submissions_list_all` — List All Submissions (paginated)
- `forms_submissions_bulk_action` ⚠ — Bulk Action Submissions
- `forms_submissions_print` — Print Submissions
- `forms_submissions_get_resources` — Get Submission Resources
- `forms_submissions_get(entry_id)` — Get Submission
- `forms_submissions_delete(entry_id)` ⚠ — Delete Submission
- `forms_submissions_toggle_favorite(entry_id)` — Toggle Submission Favorite
- `forms_submissions_get_logs(entry_id)` — Get Submission Logs
- `forms_submissions_delete_logs(entry_id)` ⚠ — Delete Submission Logs
- `forms_submissions_get_notes(entry_id)` — Get Submission Notes
- `forms_submissions_create_note(entry_id)` — Create Submission Note
- `forms_submissions_update_status(entry_id)` — Update Submission Status
- `forms_submissions_get_users(entry_id)` — Get Submission Users
- `forms_submissions_update_user(entry_id)` — Update Submission User
- `forms_submissions_submit` ⚠ — Submit a Form Entry (public — fires notifications, integrations and payments)
- `forms_submissions_query_report` — Query Submissions Report (filtered read)

### forms_settings — Per-form settings: general options, confirmations, style customizer, entry columns, conversational design, and style presets.

- `forms_settings_get(form_id)` — Get Form Settings
- `forms_settings_save(form_id)` — Save Form Settings
- `forms_settings_delete(form_id)` ⚠ — Delete Form Settings
- `forms_settings_get_general(form_id)` — Get General Form Settings
- `forms_settings_save_general(form_id)` — Save General Form Settings
- `forms_settings_get_customizer(form_id)` — Get Form Customizer Settings
- `forms_settings_save_customizer(form_id)` — Save Form Customizer Settings
- `forms_settings_save_entry_columns(form_id)` — Save Entry Columns
- `forms_settings_get_conversational_design(form_id)` — Get Conversational Form Design
- `forms_settings_save_conversational_design(form_id)` — Save Conversational Form Design
- `forms_settings_get_preset(form_id)` — Get Form Style Preset
- `forms_settings_save_preset(form_id)` — Save Form Style Preset

### forms_integrations — Connect forms to third-party services: global integration credentials and per-form integration feeds.

- `forms_integrations_list_global` — List Global Integrations (paginated)
- `forms_integrations_save_global` — Save Global Integration
- `forms_integrations_update_module_status` — Update Integration Module Status
- `forms_integrations_get(form_id)` — Get Form Integration
- `forms_integrations_save(form_id)` — Save Form Integration
- `forms_integrations_delete(form_id)` ⚠ — Delete Form Integration
- `forms_integrations_list(form_id)` — List Form Integration Feeds (with available integration slugs) (paginated)
- `forms_integrations_get_list_component(form_id)` — Get Integration List Component

### forms_reports — Read-only analytics for forms: submission counts, completion rates, revenue, payment types, heatmaps and top-performing forms.

- `forms_reports_get_api_logs` — Get API Logs Report
- `forms_reports_get_completion_rate` — Get Form Completion Rate
- `forms_reports_get_country_heatmap` — Get Country Heatmap
- `forms_reports_get_stats` — Get Form Stats
- `forms_reports_get(form_id)` — Get Form Report
- `forms_reports_get_heatmap_data` — Get Heatmap Data
- `forms_reports_get_net_revenue` — Get Net Revenue
- `forms_reports_get_overview_chart` — Get Overview Chart
- `forms_reports_get_payment_types` — Get Payment Types Report
- `forms_reports_get_revenue_chart` — Get Revenue Chart
- `forms_reports_list` — List Forms for Reports (paginated)
- `forms_reports_get_submissions_analysis` — Get Submissions Analysis
- `forms_reports_get_subscriptions` — Get Subscriptions Report
- `forms_reports_get_top_performing` — Get Top Performing Forms

### forms_admin — Site-level Fluent Forms administration: global settings, licensing, managers and role capabilities. The license endpoints require Fluent Forms Pro.

- `forms_admin_get_global_settings` — Get Global Settings
- `forms_admin_save_global_settings` — Save Global Settings
- `forms_admin_get_license` — Get License Status
- `forms_admin_activate_license` — Activate License
- `forms_admin_deactivate_license` ⚠ — Deactivate License
- `forms_admin_list_managers` — List Managers (paginated)
- `forms_admin_add_manager` ⚠ — Add Manager
- `forms_admin_remove_manager` ⚠ — Remove Manager
- `forms_admin_list_manager_users` — List Assignable Users (paginated)
- `forms_admin_list_roles` — List Roles and Capabilities (paginated)
- `forms_admin_add_role_capability` ⚠ — Add Role Capability

### forms_utilities — Maintenance and helper operations: system logs, global search, admin notices, plugin install helpers, and the MCP adapter settings.

- `forms_utilities_list_logs` — List Logs (paginated)
- `forms_utilities_delete_logs` ⚠ — Delete Logs
- `forms_utilities_get_log_filters` — Get Log Filters
- `forms_utilities_global_search` — Global Search
- `forms_utilities_handle_admin_notice` — Handle Admin Notice Action
- `forms_utilities_check_plugin_statuses` — Check Plugin Statuses
- `forms_utilities_install_plugin` ⚠ 🔒 — Install a WordPress Plugin
- `forms_utilities_activate_plugin` ⚠ 🔒 — Activate a WordPress Plugin
- `forms_utilities_get_mcp_status` — Get MCP Adapter Status
- `forms_utilities_toggle_mcp` ⚠ — Toggle MCP Adapter
- `forms_utilities_install_mcp_adapter` ⚠ — Install the MCP Adapter Plugin
- `forms_utilities_get_mcp_config_snippets` — Get MCP Config Snippets

## FluentCommunity (`community_*`)

### community_spaces — Manage community spaces and space groups: membership, lock screens, links, paywalls, and each space's media gallery.

- `community_spaces_create_cart_product` — Create Cart Product
- `community_spaces_search_cart_products` — Search Cart Products (paginated)
- `community_spaces_delete_paywall(spaceId)` ⚠ — Delete Space Paywall
- `community_spaces_list_paywalls(spaceId)` — List Space Paywalls (paginated)
- `community_spaces_create_paywall(spaceId)` — Create Space Paywall
- `community_spaces_get_media_gallery(spaceSlug)` — Get Space Media Gallery
- `community_spaces_list` — List Spaces (paginated)
- `community_spaces_create` — Create Space
- `community_spaces_list_all` — List All Spaces (paginated)
- `community_spaces_list_discoverable` — List Discoverable Spaces (paginated)
- `community_spaces_list_groups` — List Space Groups (paginated)
- `community_spaces_create_group` — Create Space Group
- `community_spaces_move_to_group` — Move Space To Group
- `community_spaces_reindex_groups` — Reindex Space Groups
- `community_spaces_reindex_in_groups` — Reindex Spaces In Groups
- `community_spaces_delete_group(id)` ⚠ — Delete Space Group
- `community_spaces_update_group(id)` — Update Space Group
- `community_spaces_search_users` — Search Space Users (paginated)
- `community_spaces_delete_by_id(spaceId)` ⚠ — Delete Space By ID
- `community_spaces_update_by_id(spaceId)` — Update Space By ID
- `community_spaces_delete_by_slug(spaceSlug)` ⚠ — Delete Space By Slug
- `community_spaces_get_by_slug(spaceSlug)` — Get Space By Slug
- `community_spaces_update_by_slug(spaceSlug)` — Update Space By Slug
- `community_spaces_join(spaceSlug)` — Join Space
- `community_spaces_leave(spaceSlug)` — Leave Space
- `community_spaces_create_link(spaceSlug)` — Create Space Link
- `community_spaces_get_lockscreens(spaceSlug)` — Get Space Lockscreens
- `community_spaces_update_lockscreens(spaceSlug)` — Update Space Lockscreens
- `community_spaces_list_members(spaceSlug)` — List Space Members (paginated)
- `community_spaces_add_member(spaceSlug)` — Add Space Member
- `community_spaces_bulk_add_members(spaceSlug)` ⚠ — Bulk Add Space Members
- `community_spaces_bulk_import_members(spaceSlug)` ⚠ — Bulk Import Space Members
- `community_spaces_remove_member(spaceSlug)` ⚠ — Remove Space Member
- `community_spaces_resolve_member_crm_tag(spaceSlug)` — Resolve Space Member CRM Tag
- `community_spaces_get_meta_settings(spaceSlug)` — Get Space Meta Settings
- `community_spaces_mark_seen(spaceSlug)` — Mark Space as Seen
- `community_spaces_list_pages(spaceSlug)` — List Space Pages (paginated)
- `community_spaces_create_page(spaceSlug)` — Create Space Page
- `community_spaces_reindex_pages(spaceSlug)` — Reindex Space Pages
- `community_spaces_get_page(spaceSlug, pageSlug)` — Get Space Page
- `community_spaces_update_page(spaceSlug, pageId)` — Update Space Page
- `community_spaces_delete_page(spaceSlug, pageId)` ⚠ — Delete Space Page
- `community_spaces_duplicate_page(spaceSlug, pageId)` — Duplicate Space Page
- `community_spaces_get_primary_menu(spaceSlug)` — Get Space Primary Menu
- `community_spaces_save_primary_menu(spaceSlug)` — Save Space Primary Menu

### community_feeds — Posts and the activity feed: create and edit posts, comments, reactions, bookmarks, surveys, uploaded documents and media, scheduled posts, and moderation reports.

- `community_feeds_list_activities` — List Activities (paginated)
- `community_feeds_list_comment_reactions(comment_id)` — List Comment Reactions (paginated)
- `community_feeds_get_comment(id)` — Get Comment
- `community_feeds_list_documents` — List Documents (paginated)
- `community_feeds_delete_document` ⚠ — Delete Document
- `community_feeds_update_document` — Update Document
- `community_feeds_upload_document` — Upload Document
- `community_feeds_list` — List Feeds (paginated)
- `community_feeds_create` — Create Feed
- `community_feeds_batch_create` ⚠ — Batch Create Feeds (mass post creation)
- `community_feeds_list_bookmarked` — List Bookmarked Feeds (paginated)
- `community_feeds_list_links` — List Feed Links (paginated)
- `community_feeds_create_link` — Create Feed Link
- `community_feeds_preview_markdown` — Preview Feed Markdown
- `community_feeds_upload_media` — Upload Feed Media
- `community_feeds_get_oembed` — Get Feed oEmbed
- `community_feeds_get_ticker` — Get Feed Ticker
- `community_feeds_get_ticker_updates` — Get Feed Ticker Updates
- `community_feeds_get_welcome_banner` — Get Feed Welcome Banner
- `community_feeds_delete(feed_id)` ⚠ — Delete Feed
- `community_feeds_patch(feed_id)` — Patch Feed
- `community_feeds_update(feed_id)` — Update Feed
- `community_feeds_vote_in_survey(feed_id)` — Vote In Feed Survey
- `community_feeds_list_survey_voters(feed_id, option_slug)` — List Feed Survey Voters (paginated)
- `community_feeds_get_by_id(feed_id)` — Get Feed By ID
- `community_feeds_list_comments(feed_id)` — List Feed Comments (paginated)
- `community_feeds_create_comment(feed_id)` — Create Feed Comment
- `community_feeds_delete_comment(feed_id, comment_id)` ⚠ — Delete Feed Comment
- `community_feeds_patch_comment(feed_id, comment_id)` — Patch Feed Comment
- `community_feeds_update_comment(feed_id, comment_id)` — Update Feed Comment
- `community_feeds_react_to_comment(feed_id, comment_id)` — React To Feed Comment
- `community_feeds_delete_media_preview(feed_id)` ⚠ — Delete Feed Media Preview
- `community_feeds_react_to(feed_id)` — React To Feed
- `community_feeds_list_reactions(feed_id)` — List Feed Reactions (paginated)
- `community_feeds_toggle_reaction(feed_id)` — Toggle Feed Reaction
- `community_feeds_get_by_slug(feed_slug)` — Get Feed By Slug
- `community_feeds_save_player_audio_media(media_id)` — Save Player Audio Media
- `community_feeds_get_player_video_content(media_id)` — Get Player Video Content
- `community_feeds_upload_player_video` — Upload Player Video
- `community_feeds_save_moderation_config` — Save Moderation Config
- `community_feeds_report_content` — Report Content
- `community_feeds_list_scheduled_posts` — List Scheduled Posts (paginated)
- `community_feeds_publish_scheduled_post(feed_id)` — Publish Scheduled Post
- `community_feeds_update_scheduled_post(feed_id)` — Update Scheduled Post

### community_chat — Direct and group chat: threads, group membership, messages, reactions, and blocking.

- `community_chat_get_broadcast_auth` — Get Chat Broadcast Auth
- `community_chat_save_broadcast_auth` — Save Chat Broadcast Auth
- `community_chat_create_group` — Create Chat Group
- `community_chat_update_group(thread_id)` — Update Chat Group
- `community_chat_delete_group(thread_id)` ⚠ — Delete Chat Group
- `community_chat_leave_group(thread_id)` — Leave Chat Group
- `community_chat_list_group_members(thread_id)` — List Chat Group Members (paginated)
- `community_chat_add_group_members(thread_id)` — Add Chat Group Members
- `community_chat_promote_group_member_to_admin(thread_id, member_id)` ⚠ — Promote Chat Group Member to Admin (no demote endpoint exists)
- `community_chat_remove_group_member(thread_id, member_id)` ⚠ — Remove Chat Group Member
- `community_chat_delete_message(message_id)` ⚠ — Delete Chat Message
- `community_chat_react_to_message(message_id)` — React To Chat Message
- `community_chat_list_messages(thread_id)` — List Chat Messages (paginated)
- `community_chat_send_message(thread_id)` — Send Chat Message
- `community_chat_upload_message_media(thread_id)` — Upload Chat Message Media
- `community_chat_list_new_messages(thread_id)` — List New Chat Messages (paginated)
- `community_chat_mark_threads_read` — Mark Chat Threads Read
- `community_chat_list_threads` — List Chat Threads (paginated)
- `community_chat_create_thread` — Create Chat Thread
- `community_chat_block_thread(thread_id)` — Block Chat Thread
- `community_chat_delete_thread(thread_id)` ⚠ — Delete Chat Thread
- `community_chat_join_thread(thread_id)` — Join Chat Thread
- `community_chat_leave_thread(thread_id)` — Leave Chat Thread
- `community_chat_unblock_thread(thread_id)` — Unblock Chat Thread
- `community_chat_get_thread(thread_id)` — Get Chat Thread
- `community_chat_list_thread_members(thread_id)` — List Chat Thread Members (paginated)
- `community_chat_block_thread_member(thread_id, member_id)` — Block Chat Thread Member
- `community_chat_unblock_thread_member(thread_id, member_id)` — Unblock Chat Thread Member
- `community_chat_list_unread_threads` — List Unread Chat Threads (paginated)
- `community_chat_list_users` — List Chat Users (paginated)

### community_courses — Courses end to end: course CRUD, sections, lessons, students and enrolment, quizzes, progress, and the member-facing course views.

- `community_courses_list_all_space_courses` — List Courses Across All Spaces (paginated)
- `community_courses_list_managed` — List Managed Courses (paginated)
- `community_courses_create` — Create Course
- `community_courses_delete(course_id)` ⚠ — Delete Course
- `community_courses_get_managed(course_id)` — Get Managed Course
- `community_courses_update(course_id)` — Update Course
- `community_courses_list_comments(course_id)` — List Course Comments (paginated)
- `community_courses_copy_section(course_id)` — Copy Course Section
- `community_courses_duplicate(course_id)` — Duplicate Course
- `community_courses_export_quiz_results(course_id)` — Export Course Quiz Results
- `community_courses_export_students(course_id)` — Export Course Students
- `community_courses_search_instructors(course_id)` — Search Course Instructors (paginated)
- `community_courses_list_lessons(course_id)` — List Course Lessons (paginated)
- `community_courses_create_lesson(course_id)` — Create Course Lesson
- `community_courses_delete_lesson(course_id, lesson_id)` ⚠ — Delete Course Lesson
- `community_courses_get_lesson(course_id, lesson_id)` — Get Course Lesson
- `community_courses_patch_lesson(course_id, lesson_id)` — Patch Course Lesson
- `community_courses_update_lesson(course_id, lesson_id)` — Update Course Lesson
- `community_courses_duplicate_lesson(course_id, lesson_id)` — Duplicate Course Lesson
- `community_courses_create_link(course_id)` — Create Course Link
- `community_courses_update_lockscreen(course_id)` — Update Course Lockscreen
- `community_courses_get_meta_settings(course_id)` — Get Course Meta Settings
- `community_courses_move_lesson(course_id)` — Move Course Lesson
- `community_courses_list_quiz_results(course_id)` — List Course Quiz Results (paginated)
- `community_courses_save_quiz_result(course_id, quiz_id)` — Save Course Quiz Result
- `community_courses_list_sections(course_id)` — List Course Sections (paginated)
- `community_courses_create_section(course_id)` — Create Course Section
- `community_courses_reorder_sections(course_id)` — Reorder Course Sections
- `community_courses_delete_section(course_id, section_id)` ⚠ — Delete Course Section
- `community_courses_get_section(course_id, section_id)` — Get Course Section
- `community_courses_patch_section(course_id, section_id)` — Patch Course Section
- `community_courses_update_section(course_id, section_id)` — Update Course Section
- `community_courses_reorder_section_lessons(course_id, section_id)` — Reorder Course Section Lessons
- `community_courses_list_students(course_id)` — List Course Students (paginated)
- `community_courses_add_student(course_id)` — Add Course Student
- `community_courses_bulk_add_students(course_id)` ⚠ — Bulk Add Course Students
- `community_courses_bulk_import_students(course_id)` ⚠ — Bulk Import Course Students
- `community_courses_resolve_student_crm_tag(course_id)` — Resolve Course Student CRM Tag
- `community_courses_delete_student(course_id, student_id)` ⚠ — Delete Course Student
- `community_courses_delete_student_progress(course_id, student_id)` ⚠ — Delete Student Course Progress
- `community_courses_search_users(course_id)` — Search Course Users (paginated)
- `community_courses_get_welcome_banner(course_id)` — Get Course Welcome Banner
- `community_courses_save_welcome_banner(course_id)` — Save Course Welcome Banner
- `community_courses_list` — List Courses (paginated)
- `community_courses_list_all` — List All Courses (paginated)
- `community_courses_get(course_id)` — Get Course
- `community_courses_enroll_in(course_id)` — Enroll In Course
- `community_courses_update_lesson_completion(course_id, lesson_id)` — Update Course Lesson Completion
- `community_courses_get_lesson_quiz_result(course_id, lesson_id)` — Get Course Lesson Quiz Result
- `community_courses_submit_lesson_quiz(course_id, lesson_id)` — Submit Course Lesson Quiz
- `community_courses_mark_lesson_video_watched(course_id, lesson_id)` — Mark Course Lesson Video Watched
- `community_courses_delete_my_progress(course_id)` ⚠ — Delete My Course Progress
- `community_courses_get_by_slug(course_slug)` — Get Course By Slug
- `community_courses_get_lesson_by_slug(course_slug, lesson_slug)` — Get Course Lesson By Slug

### community_profiles — Member profiles and directory: profile fields, follows and blocks, notification preferences, memberships, invitations, notifications, and the leaderboard.

- `community_profiles_list_invitations` — List Invitations (paginated)
- `community_profiles_create_invitation` — Create Invitation
- `community_profiles_create_invitation_link` — Create Invitation Link
- `community_profiles_delete_invitation(invitation_id)` ⚠ — Delete Invitation
- `community_profiles_resend_invitation(invitation_id)` — Resend Invitation
- `community_profiles_get_leaderboard` — Get Leaderboard
- `community_profiles_list_members` — List Members (paginated)
- `community_profiles_patch_member(user_id)` — Patch Member
- `community_profiles_list_notifications` — List Notifications (paginated)
- `community_profiles_mark_all_notifications_read` — Mark All Notifications Read
- `community_profiles_mark_notification_read_by_feed(feed_id)` — Mark Notification Read By Feed
- `community_profiles_mark_notification_read(notification_id)` — Mark Notification Read
- `community_profiles_get_unread_notification_count` — Get Unread Notification Count
- `community_profiles_toggle_follow(userId)` — Toggle Profile Follow
- `community_profiles_get(username)` — Get Profile
- `community_profiles_save(username)` — Save Profile
- `community_profiles_update(username)` — Update Profile
- `community_profiles_block(username)` — Block Profile
- `community_profiles_list_blocked_users(username)` — List Profile Blocked Users (paginated)
- `community_profiles_change_password(username)` ⚠ — Change Profile Password
- `community_profiles_list_comments(username)` — List Profile Comments (paginated)
- `community_profiles_list_courses(username)` — List Profile Courses (paginated)
- `community_profiles_follow(username)` — Follow Profile
- `community_profiles_list_followers(username)` — List Profile Followers (paginated)
- `community_profiles_list_followings(username)` — List Profile Followings (paginated)
- `community_profiles_list_memberships(username)` — List Profile Memberships (paginated)
- `community_profiles_save_notification(username)` — Save Profile Notification
- `community_profiles_get_notification_preferences(username)` — Get Profile Notification Preferences
- `community_profiles_save_notification_preferences(username)` — Save Profile Notification Preferences
- `community_profiles_reconfirm_email(username)` — Reconfirm Profile Email
- `community_profiles_list_spaces(username)` — List Profile Spaces (paginated)
- `community_profiles_unblock(username)` — Unblock Profile
- `community_profiles_unfollow(username)` — Unfollow Profile

### community_analytics — Read-only community insights: list the insight pages, open a page to see its cards, then read or export any card (activity over time, popular spaces, top members, and more).

- `community_analytics_list_insight_pages` — List Insight Pages (paginated)
- `community_analytics_get_insight_page(pageKey)` — Get Insight Page
- `community_analytics_get_insight_card(card)` — Get Insight Card
- `community_analytics_export_insight_card(card)` — Export Insight Card

### community_settings — Portal settings and runtime options: colours, features, menus, privacy, snippets, follower and player settings, and CRM tagging.

- `community_settings_get_app_vars` — Get App Vars
- `community_settings_list_menu_items` — List Menu Items (paginated)
- `community_settings_get_sidebar_menu_html` — Get Sidebar Menu HTML
- `community_settings_get_color_config` — Get Color Config
- `community_settings_save_color_config` — Save Color Config
- `community_settings_get_crm_tagging_config` — Get CRM Tagging Config
- `community_settings_save_crm_tagging_config` — Save CRM Tagging Config
- `community_settings_get_customization` — Get Customization Settings
- `community_settings_save_customization` — Save Customization Settings
- `community_settings_get_features` — Get Features
- `community_settings_save_features` — Save Features
- `community_settings_get_fluent_player` — Get Fluent Player Settings
- `community_settings_save_fluent_player` — Save Fluent Player Settings
- `community_settings_get_followers_config` — Get Followers Config
- `community_settings_save_followers_config` — Save Followers Config
- `community_settings_install_plugin` ⚠ — Install a FluentCommunity Addon Plugin
- `community_settings_get_menu` — Get Menu Settings
- `community_settings_save_menu` — Save Menu Settings
- `community_settings_get_privacy` — Get Privacy Settings
- `community_settings_save_privacy` — Save Privacy Settings
- `community_settings_get_reorder` — Get Reorder Settings
- `community_settings_save_reorder` — Save Reorder Settings
- `community_settings_get_snippets` — Get Snippets Settings
- `community_settings_save_snippets` — Save Snippets Settings

### community_admin — Site administration: licensing, managers, webhooks, topics, badges, onboarding, and the auth, email, push, PWA, storage and messaging settings.

- `community_admin_get_auth_settings` — Get Auth Settings
- `community_admin_save_auth_settings` — Save Auth Settings
- `community_admin_list_custom_profile_fields` — List Custom Profile Fields (paginated)
- `community_admin_save_custom_profile_fields` — Save Custom Profile Fields
- `community_admin_get_email_settings` — Get Email Settings
- `community_admin_save_email_settings` — Save Email Settings
- `community_admin_get_general_settings` — Get General Settings
- `community_admin_save_general_settings` — Save General Settings
- `community_admin_list_leaderboard_levels` — List Leaderboard Levels (paginated)
- `community_admin_save_leaderboard_levels` — Save Leaderboard Levels
- `community_admin_deactivate_license` ⚠ — Deactivate License
- `community_admin_get_license` — Get License
- `community_admin_activate_license` — Activate License
- `community_admin_create_link` — Create Link
- `community_admin_delete_link(id)` ⚠ — Delete Link
- `community_admin_list_managers` — List Managers (paginated)
- `community_admin_add_manager` ⚠ — Add Manager
- `community_admin_delete_manager(user_id)` ⚠ — Delete Manager
- `community_admin_get_messaging_settings` — Get Messaging Settings
- `community_admin_save_messaging_settings` — Save Messaging Settings
- `community_admin_list_onboardings` — List Onboardings (paginated)
- `community_admin_save_onboarding` — Save Onboarding
- `community_admin_change_onboarding_slug` — Change Onboarding Slug
- `community_admin_list_profile_link_providers` — List Profile Link Providers (paginated)
- `community_admin_save_profile_link_providers` — Save Profile Link Providers
- `community_admin_get_push_settings` — Get Push Settings
- `community_admin_save_push_settings` — Save Push Settings
- `community_admin_get_pwa_settings` — Get PWA Settings
- `community_admin_save_pwa_settings` — Save PWA Settings
- `community_admin_get_storage_settings` — Get Storage Settings
- `community_admin_save_storage_settings` — Save Storage Settings
- `community_admin_list_topics` — List Topics (paginated)
- `community_admin_create_topic` — Create Topic
- `community_admin_save_topics_config` — Save Topics Config
- `community_admin_reorder_topics` — Reorder Topics
- `community_admin_delete_topic(topic_id)` ⚠ — Delete Topic
- `community_admin_list_user_badges` — List User Badges (paginated)
- `community_admin_save_user_badges` — Save User Badges
- `community_admin_list_users` — List Community Users (paginated)
- `community_admin_list_webhooks` — List Webhooks (paginated)
- `community_admin_create_webhook` — Create Webhook
- `community_admin_delete_webhook(id)` ⚠ — Delete Webhook
- `community_admin_get_welcome_banner` — Get Welcome Banner
- `community_admin_save_welcome_banner` — Save Welcome Banner

## Fluent Support (`support_*`)

### support_tickets — Tickets end to end: list and filter, create for a customer, properties (status, priority, agent, product), tags, watchers, close and re-open, merge and split, bulk actions, custom fields, time tracking, and the FluentCRM, FluentBooking and FluentBoards links on a ticket.

- `support_tickets_list` — List Tickets (paginated)
- `support_tickets_create` — Create Ticket (as an agent, on behalf of a customer)
- `support_tickets_ping` — Ping the Support API
- `support_tickets_get_sidebar_counts` — Get Ticket Sidebar Counts
- `support_tickets_list_label_searches` — List Saved Label Searches (paginated)
- `support_tickets_save_label_search` — Create or Update a Saved Label Search
- `support_tickets_delete_label_search(label_search_id)` ⚠ — Delete Saved Label Search
- `support_tickets_list_mentionable_agents(ticket_id)` — List Agents Mentionable on a Ticket (paginated)
- `support_tickets_get(ticket_id)` — Get Ticket (with responses)
- `support_tickets_get_widgets(ticket_id)` — Get Ticket Sidebar Widgets
- `support_tickets_get_live_activity(ticket_id)` — Get Ticket Live Activity (who is viewing)
- `support_tickets_remove_live_activity(ticket_id)` ⚠ — Remove Own Live Activity from a Ticket
- `support_tickets_update_property(ticket_id)` — Update a Ticket Property (status, priority, agent, product, …)
- `support_tickets_update_content(ticket_id)` — Update Ticket Title and Content
- `support_tickets_add_tag(ticket_id)` — Add a Tag to a Ticket
- `support_tickets_remove_tag(ticket_id, tag_id)` ⚠ — Remove a Tag from a Ticket
- `support_tickets_close(ticket_id)` — Close Ticket
- `support_tickets_delete(ticket_id)` ⚠ — Delete Ticket
- `support_tickets_reopen(ticket_id)` — Re-open Ticket
- `support_tickets_change_customer(ticket_id)` — Change Ticket Customer
- `support_tickets_get_custom_data(ticket_id)` — Get Ticket Custom Field Data
- `support_tickets_list_customer_tickets(customer_id)` — List a Customer's Tickets (paginated)
- `support_tickets_sync_watchers(ticket_id)` — Replace Ticket Watchers
- `support_tickets_add_watchers(ticket_id)` — Add Ticket Watchers
- `support_tickets_merge(ticket_id)` ⚠ — Merge Tickets into This Ticket
- `support_tickets_split(ticket_id)` ⚠ — Split a Response into a New Ticket
- `support_tickets_bulk_action` ⚠ — Bulk Action Tickets (close, delete, reopen, assign, tag, priority, product)
- `support_tickets_sync_fluentcrm_tags` — Sync FluentCRM Tags for Ticket Filters
- `support_tickets_sync_fluentcrm_lists` — Sync FluentCRM Lists for Ticket Filters
- `support_tickets_list_booking_event_types` — List FluentBooking Event Types (paginated)
- `support_tickets_get_booking_availability(ticket_id)` — Get FluentBooking Availability for a Ticket
- `support_tickets_create_booking_link(ticket_id)` — Create a FluentBooking Link for a Ticket
- `support_tickets_list_booking_meetings(ticket_id)` — List FluentBooking Meetings for a Ticket (paginated)
- `support_tickets_list_boards` — List FluentBoards Boards (paginated)
- `support_tickets_list_board_stages(board_id)` — List FluentBoards Stages of a Board (paginated)
- `support_tickets_create_board_task` — Create a FluentBoards Task from a Ticket
- `support_tickets_list_widgets` — List Ticket Sidebar Widgets (paginated)
- `support_tickets_upload_file` — Upload a Ticket Attachment (agent editor)
- `support_tickets_list_custom_fields` — List Ticket Custom Fields (paginated)
- `support_tickets_save_custom_fields` — Save Ticket Custom Fields
- `support_tickets_sync_custom_fields(ticket_id)` — Sync a Ticket's Custom Field Values
- `support_tickets_list_time_tracks(ticket_id)` — List Time Tracks of a Ticket (paginated)
- `support_tickets_create_time_track(ticket_id)` — Log Time on a Ticket
- `support_tickets_set_estimated_time(ticket_id)` — Set a Ticket's Estimated Time

### support_replies — Ticket conversations: replies and internal notes, drafts and draft approval, scheduled replies, bulk replies, saved reply templates, and AI reply drafts, summaries and tone. AI, scheduled replies and bulk replies need Fluent Support Pro.

- `support_replies_create_response(ticket_id)` — Reply to a Ticket (response or internal note)
- `support_replies_update_response(ticket_id, response_id)` — Update a Response
- `support_replies_delete_response(ticket_id, response_id)` ⚠ — Delete a Response
- `support_replies_save_draft(ticket_id)` — Create or Update the Draft Reply
- `support_replies_get_draft(ticket_id)` — Get the Draft Reply
- `support_replies_delete_draft(draft_id)` ⚠ — Delete a Draft Reply
- `support_replies_approve_draft_response(ticket_id, response_id)` — Approve and Send a Draft Response
- `support_replies_update_scheduled(ticket_id, response_id)` — Update a Scheduled Reply
- `support_replies_delete_scheduled(ticket_id, response_id)` ⚠ — Delete a Scheduled Reply
- `support_replies_send_scheduled_now(ticket_id, response_id)` — Send a Scheduled Reply Now
- `support_replies_resume_scheduled(ticket_id, response_id)` — Resume a Paused Scheduled Reply
- `support_replies_bulk_reply` ⚠ — Send One Reply to Many Tickets (mass send)
- `support_replies_list_saved` — List Saved Replies (paginated)
- `support_replies_create_saved` — Create Saved Reply
- `support_replies_get_saved(id)` — Get Saved Reply
- `support_replies_update_saved(id)` — Update Saved Reply
- `support_replies_delete_saved(id)` ⚠ — Delete Saved Reply
- `support_replies_list_preset_prompts` — List AI Preset Prompts (paginated)
- `support_replies_generate_response(id)` — Generate an AI Reply Draft for a Ticket
- `support_replies_get_ticket_summary(id)` — Get an AI Summary of a Ticket
- `support_replies_get_ticket_tone(id)` — Get the AI-detected Tone of a Ticket

### support_customers — Support customers: find and search, create, update, custom fields, avatars, bulk status changes and deletes.

- `support_customers_list` — List Customers (paginated)
- `support_customers_create` — Create Customer
- `support_customers_get_fields(customer_id)` — Get a Customer's Custom Fields
- `support_customers_get(customer_id)` — Get Customer
- `support_customers_update(customer_id)` — Update Customer
- `support_customers_delete(customer_id)` ⚠ — Delete Customer
- `support_customers_bulk_delete` ⚠ — Bulk Delete Customers
- `support_customers_bulk_update_status` ⚠ — Bulk Update Customer Status
- `support_customers_upload_avatar(customer_id)` — Upload a Customer's Avatar
- `support_customers_reset_avatar(customer)` ⚠ — Reset a Customer's Avatar
- `support_customers_search_contact` — Search Contacts (for a new ticket) (paginated)

### support_agents — Support staff: agents and their permissions, agent groups, and the signed-in agent's notifications.

- `support_agents_list` — List Agents (paginated)
- `support_agents_create` ⚠ — Create Agent (grants a WordPress user support-agent access)
- `support_agents_update(agent_id)` ⚠ — Update Agent (profile, role, permissions)
- `support_agents_delete(agent_id)` ⚠ — Delete Agent (reassigns their tickets to fallback_id)
- `support_agents_upload_avatar(agent_id)` — Upload an Agent's Avatar
- `support_agents_reset_avatar(agent)` ⚠ — Reset an Agent's Avatar
- `support_agents_list_groups` — List Agent Groups (paginated)
- `support_agents_create_group` — Create Agent Group
- `support_agents_get_group(group_id)` — Get Agent Group
- `support_agents_update_group(group_id)` — Update Agent Group
- `support_agents_delete_group(group_id)` ⚠ — Delete Agent Group
- `support_agents_list_notifications` — List the Current Agent's Notifications (paginated)
- `support_agents_list_unread_notifications` — List Unread Notifications (paginated)
- `support_agents_get_unread_notification_count` — Get Unread Notification Count
- `support_agents_mark_all_notifications_read` — Mark All Notifications Read
- `support_agents_mark_notification_read(notification_id)` — Mark a Notification Read

### support_mailboxes — Business mailboxes (inboxes): CRUD, default mailbox, email notification settings, moving tickets between mailboxes, and email piping status and push endpoints.

- `support_mailboxes_list` — List Mailboxes (business inboxes) (paginated)
- `support_mailboxes_create` — Create Mailbox
- `support_mailboxes_get(id)` — Get Mailbox
- `support_mailboxes_update(id)` — Update Mailbox
- `support_mailboxes_delete(id)` ⚠ — Delete Mailbox (moves its tickets to fallback_id)
- `support_mailboxes_move_tickets(id)` ⚠ — Move All of a Mailbox's Tickets to Another Mailbox (mass move)
- `support_mailboxes_list_tickets(id)` — List a Mailbox's Tickets (paginated)
- `support_mailboxes_get_email_settings(id)` — Get Mailbox Email Settings (one email_type)
- `support_mailboxes_save_email_settings(id)` — Save Mailbox Email Settings
- `support_mailboxes_get_email_configs(id)` — Get Mailbox Email Notification Configs
- `support_mailboxes_set_default(id)` — Set the Default Mailbox
- `support_mailboxes_get_email_box_status(box_id)` — Get Mailbox Email Piping Status
- `support_mailboxes_issue_email_box_email(box_id)` — Issue a Mailbox Piping Email Address
- `support_mailboxes_receive_piped_mail_get(box_id, token)` — Mail Piping Push Endpoint (GET — webhook, token-authenticated)
- `support_mailboxes_receive_piped_mail_post(box_id, token)` — Mail Piping Push Endpoint (POST — webhook, token-authenticated)
- `support_mailboxes_receive_piped_mail_put(box_id, token)` — Mail Piping Push Endpoint (PUT — webhook, token-authenticated)
- `support_mailboxes_receive_piped_mail_patch(box_id, token)` — Mail Piping Push Endpoint (PATCH — webhook, token-authenticated)
- `support_mailboxes_receive_piped_mail_delete(box_id, token)` ⚠ — Mail Piping Push Endpoint (DELETE — webhook, token-authenticated)

### support_workflows — Automation workflows: triggers, conditions and action sequences, duplication, run history, and manual runs on selected tickets. Workflows need Fluent Support Pro.

- `support_workflows_list` — List Workflows (paginated)
- `support_workflows_create` — Create Workflow
- `support_workflows_get_options` — Get Workflow Trigger, Condition and Action Options
- `support_workflows_get_commerce_options` — Get Workflow Commerce (product) Options
- `support_workflows_save_action_sequence` — Save a Workflow Action Sequence
- `support_workflows_duplicate(workflow_id)` — Duplicate Workflow
- `support_workflows_get(workflow_id)` — Get Workflow
- `support_workflows_update(workflow_id)` — Update Workflow
- `support_workflows_delete(workflow_id)` ⚠ — Delete Workflow
- `support_workflows_list_actions(workflow_id)` — List a Workflow's Actions (paginated)
- `support_workflows_list_runs(workflow_id)` — List a Workflow's Runs (paginated)
- `support_workflows_run(workflow_id)` ⚠ — Run a Manual Workflow on Selected Tickets (executes its actions)

### support_reports — Read-only reporting: overall and per-agent stats, the agent dashboard, ticket and response growth, advanced reports and snapshots, timesheets, and the activity logs.

- `support_reports_get_stats` — Get Overall Ticket Stats
- `support_reports_get_agents_summary` — Get Per-Agent Summary
- `support_reports_get_day_time_stats` — Get Tickets by Day and Hour
- `support_reports_get_dashboard_stats` — Get the Agent Dashboard Stats
- `support_reports_get_agent_performance_today` — Get Today's Agent Performance
- `support_reports_get_my_resolve_growth` — Get Tickets Closed by the Current Agent
- `support_reports_get_my_response_growth` — Get Replies by the Current Agent
- `support_reports_get_my_summary` — Get the Current Agent's Summary
- `support_reports_get_tickets_growth` — Get Ticket Growth
- `support_reports_get_tickets_resolve_growth` — Get Resolved Ticket Growth
- `support_reports_get_response_growth` — Get Response Growth
- `support_reports_get_ticket_overview` — Get Ticket Overview Report
- `support_reports_get_response_activity` — Get Response Activity Report
- `support_reports_get_product_insights` — Get Product Insights Report
- `support_reports_get_workload_health` — Get Workload Health Report
- `support_reports_get_performance_overview_filters` — Get Performance Overview Filter Options
- `support_reports_get_performance_overview` — Get Performance Overview Report
- `support_reports_list_snapshots` — List Report Snapshots (paginated)
- `support_reports_get_snapshot(id)` — Get a Report Snapshot
- `support_reports_get_timesheet_by_tickets` — Get Timesheet by Ticket
- `support_reports_get_timesheet_by_agents` — Get Timesheet by Agent
- `support_reports_get_timesheet_by_customers` — Get Timesheet by Customer
- `support_reports_list_activities` — List Activity Log Entries (paginated)
- `support_reports_list_ai_activities` — List AI Activity Log Entries (paginated)

### support_products — Products tickets are filed under, and the ticket tags used to classify them.

- `support_products_list` — List Products (paginated)
- `support_products_create` — Create Product
- `support_products_get(product_id)` — Get Product
- `support_products_save(product_id)` — Save Product (create handler with an id)
- `support_products_update(product_id)` — Update Product
- `support_products_delete(product_id)` ⚠ — Delete Product
- `support_products_list_ticket_tags` — List Ticket Tags (paginated)
- `support_products_create_ticket_tag` — Create Ticket Tag
- `support_products_list_ticket_tag_options` — List Ticket Tags as Options (paginated)
- `support_products_get_ticket_tag(tag_id)` — Get Ticket Tag
- `support_products_update_ticket_tag(tag_id)` — Update Ticket Tag
- `support_products_delete_ticket_tag(tag_id)` ⚠ — Delete Ticket Tag

### support_settings — Global settings: business settings, integrations (FluentCRM, AI provider, cloud uploads, incoming webhook, remote portal), the ticket form, auto-close, activity logging, the Pro license, portal setup and the site-side MCP adapter.

- `support_settings_get` — Get Settings (settings_key, with[]=fields)
- `support_settings_save` — Save Settings
- `support_settings_get_integration_settings` — Get Integration Settings Overview
- `support_settings_get_integration` — Get One Integration's Settings
- `support_settings_save_integration` — Save One Integration's Settings
- `support_settings_list_pages` — List WordPress Pages (for the portal page setting) (paginated)
- `support_settings_setup_portal` ⚠ — Run the Portal Setup (creates the portal page and rewrites page settings)
- `support_settings_setup_installation` ⚠ — Run the Installation Setup Wizard Step
- `support_settings_save_recaptcha` — Save reCAPTCHA Settings
- `support_settings_get_recaptcha` — Get reCAPTCHA Settings
- `support_settings_get_integration_statuses` — Get Integration Statuses
- `support_settings_get_fluentcrm_settings` — Get FluentCRM Integration Settings
- `support_settings_install_fluentcrm` ⚠ — Install the FluentCRM Plugin
- `support_settings_get_remote_upload` — Get Remote Upload (cloud storage) Settings
- `support_settings_update_remote_upload_driver` — Set the Remote Upload Driver
- `support_settings_update_remote_upload_options` — Save Remote Upload Driver Options
- `support_settings_retry_remote_uploads` — Retry Failed Remote Uploads
- `support_settings_get_ai_integration` — Get AI Provider Settings
- `support_settings_save_ai_integration` — Save AI Provider Settings
- `support_settings_get_menu` — Get the Settings Menu
- `support_settings_get_mcp_status` — Get Site-side MCP Adapter Status
- `support_settings_toggle_mcp` ⚠ — Enable or Disable the Site-side MCP Adapter
- `support_settings_install_mcp_adapter` ⚠ — Install the MCP Adapter Plugin
- `support_settings_get_mcp_config_snippets` — Get MCP Client Config Snippets
- `support_settings_get_incoming_webhook` — Get Incoming Webhook Settings
- `support_settings_save_incoming_webhook` — Save Incoming Webhook Settings
- `support_settings_get_upload_integration` — Get Upload Integration Settings
- `support_settings_save_upload_integration` — Save Upload Integration Settings
- `support_settings_get_auto_close` — Get Auto-close Settings
- `support_settings_save_auto_close` — Save Auto-close Settings
- `support_settings_get_remote_portal` — Get Remote Portal Settings
- `support_settings_save_remote_portal` — Save Remote Portal Settings
- `support_settings_create_remote_portal_connection_key` ⚠ — Generate a Remote Portal Connection Key
- `support_settings_disconnect_remote_portal` ⚠ — Disconnect the Remote Portal
- `support_settings_test_remote_portal` — Test the Remote Portal Connection
- `support_settings_get_license` — Get Pro License Status
- `support_settings_activate_license` — Activate Pro License
- `support_settings_remove_license` ⚠ — Remove Pro License
- `support_settings_get_form_settings` — Get Ticket Form Settings
- `support_settings_save_form_settings` — Save Ticket Form Settings
- `support_settings_get_activity_logger` — Get Activity Logger Settings
- `support_settings_save_activity_logger` — Save Activity Logger Settings
- `support_settings_get_ai_activity_logger` — Get AI Activity Logger Settings
- `support_settings_save_ai_activity_logger` — Save AI Activity Logger Settings

### support_portal — The customer-facing side: the customer portal's ticket endpoints (act as the signed-in customer), portal sign-up and login, and the remote portal connection. customer-portal and auth endpoints run under the portal session policy: with an admin Application Password they act as that user's customer record (none for a pure admin), and signup/login/two_fa/reset_pass check the portal's own nonce, so most are rejected outside a browser.

- `support_portal_get_public_options` — Get Public Portal Options
- `support_portal_get_rendered_custom_fields` — Get Rendered Ticket Form Custom Fields
- `support_portal_logout` — Log the Portal Session Out
- `support_portal_get_portal_me` — Get the Portal User
- `support_portal_list_tickets` — List the Customer's Own Tickets (paginated)
- `support_portal_create_ticket` — Create a Ticket as the Customer
- `support_portal_get_ticket(ticket_id)` — Get One of the Customer's Tickets
- `support_portal_reply_ticket(ticket_id)` — Reply as the Customer
- `support_portal_close_ticket(ticket_id)` — Close a Ticket as the Customer
- `support_portal_reopen_ticket(ticket_id)` — Re-open a Ticket as the Customer
- `support_portal_rate_agent(ticket_id)` — Rate the Agent on a Ticket
- `support_portal_upload_ticket_file` — Upload a Ticket Attachment (portal)
- `support_portal_search_docs` — Search Help Docs from the Portal (paginated)
- `support_portal_get_me` — Get the Current User
- `support_portal_list_countries` — List Countries (paginated)
- `support_portal_signup` — Portal Sign-up
- `support_portal_login` — Portal Login
- `support_portal_verify_login_code` — Verify the Portal Login Code (2FA)
- `support_portal_reset_password` ⚠ — Portal Password Reset
- `support_portal_connect_remote` — Connect a Remote Portal
- `support_portal_rotate_remote_token` ⚠ — Rotate the Remote Portal Token
- `support_portal_ping_remote` — Ping the Remote Portal
- `support_portal_get_remote_config` — Get the Remote Portal Config
- `support_portal_set_remote_url` — Set the Remote Portal URL
- `support_portal_test_remote_widgets` — Test the Remote Portal Widgets
- `support_portal_disconnect_remote_connection` ⚠ — Disconnect the Remote Portal Connection

### support_utilities — Maintenance and plumbing: REST connectivity tests, cron and database health, log cleanup, the ticket importer, report data audits, and the public token-authenticated receivers for incoming webhooks, chat replies and OAuth callbacks.

- `support_utilities_rest_test_get` — REST Connectivity Test (GET)
- `support_utilities_rest_test_post` — REST Connectivity Test (POST)
- `support_utilities_rest_test_put` — REST Connectivity Test (PUT)
- `support_utilities_rest_test_patch` — REST Connectivity Test (PATCH)
- `support_utilities_rest_test_delete` ⚠ — REST Connectivity Test (DELETE)
- `support_utilities_list_cron_events` — List Scheduled Cron Events (paginated)
- `support_utilities_run_cron` — Run the Support Cron Now
- `support_utilities_get_database_health` — Get Database Health
- `support_utilities_repair_database` ⚠ — Repair Database Tables
- `support_utilities_get_cleanup_counts` — Get Old Log Counts (cleanup preview)
- `support_utilities_delete_old_logs` ⚠ — Delete Old Logs
- `support_utilities_get_import_stats` — Get Ticket Import Stats
- `support_utilities_import_tickets` ⚠ — Import Tickets from Another Helpdesk (mass create)
- `support_utilities_save_helpscout_token` — Save the Help Scout Import Token
- `support_utilities_delete_imported_tickets` ⚠ — Delete Imported Tickets of a Source
- `support_utilities_receive_incoming_webhook(token)` — Incoming Webhook Receiver (public, token-authenticated)
- `support_utilities_dropbox_auth_callback` — Dropbox OAuth Callback
- `support_utilities_google_auth_callback` — Google Drive OAuth Callback
- `support_utilities_helpscout_auth_callback` — Help Scout OAuth Callback
- `support_utilities_telegram_bot_response(token)` — Telegram Bot Reply Receiver (public, token-authenticated)
- `support_utilities_slack_response(token)` — Slack Reply Receiver (public, token-authenticated)
- `support_utilities_twilio_response(token)` — Twilio SMS Reply Receiver (public, token-authenticated)
- `support_utilities_run_audit` — Start a Report Data Audit
- `support_utilities_process_audit_batch` — Process the Next Audit Batch
- `support_utilities_get_audit_results` — Get Audit Results

## FluentBooking (`booking_*`)

### booking_calendars — Calendars (a host's booking page): list, create, update and delete, add, clone and order their event types, and the sharing and landing page settings.

- `booking_calendars_list` — List Calendars (paginated)
- `booking_calendars_create` — Create Calendar
- `booking_calendars_check_slug` — Check a Calendar Slug Is Available
- `booking_calendars_get_location_fields` — Get Event Location Field Options
- `booking_calendars_get(id)` — Get Calendar
- `booking_calendars_update(id)` — Update Calendar
- `booking_calendars_delete(id)` ⚠ — Delete Calendar
- `booking_calendars_create_event(id)` — Create an Event Type in a Calendar
- `booking_calendars_get_event_schema(id)` — Get the New Event Type Schema
- `booking_calendars_save_event_order(id)` — Save the Order of a Calendar's Event Types
- `booking_calendars_clone_event(id, event_id)` — Clone an Event Type (optionally into another calendar)
- `booking_calendars_get_sharing_settings(id)` — Get Calendar Sharing and Landing Page Settings
- `booking_calendars_save_sharing_settings(id)` — Save Calendar Sharing and Landing Page Settings

### booking_events — Event types (what people book): read, patch and delete, details, limits, host assignments, advanced and recurring settings, booking form fields, and per-event availability and open slots. Assignments, advanced and recurring settings, available slots and the Pro availability options need FluentBooking Pro.

- `booking_events_get(id, event_id)` — Get Event Type
- `booking_events_patch(id, event_id)` — Patch Event Type (e.g. status)
- `booking_events_delete(id, event_id)` ⚠ — Delete Event Type
- `booking_events_find(event_id)` — Get Event Type by ID (no calendar needed)
- `booking_events_update_details(id, event_id)` — Update Event Type Details (title, duration, status, location, description)
- `booking_events_update_limits(id, event_id)` — Update Event Type Limits (buffers, slot interval, booking frequency and duration, timezone lock)
- `booking_events_update_assignments(id, event_id)` — Update Event Type Host Assignments
- `booking_events_update_advanced_settings(id, event_id)` — Update Event Type Advanced Settings
- `booking_events_update_recurring_settings(id, event_id)` — Update Event Type Recurring Settings
- `booking_events_get_fields(id, event_id)` — Get Event Type Booking Form Fields
- `booking_events_save_fields(id, event_id)` — Save Event Type Booking Form Fields
- `booking_events_get_availability(id, event_id)` — Get Event Type Availability Settings
- `booking_events_update_availability(id, event_id)` — Update Event Type Availability Settings
- `booking_events_get_available_slots(id, event_id)` — Get Event Type Available Slots
- `booking_events_update_schedule_availability(id, event_id)` — Update Event Type Availability (Pro schedule options)

### booking_notifications — Per-event automations: email and SMS notifications, webhook feeds, and integration feeds (FluentCRM and other connected apps), including copying them from another event type. SMS notifications and webhooks need FluentBooking Pro.

- `booking_notifications_get_email(id, event_id)` — Get Event Type Email Notifications
- `booking_notifications_save_email(id, event_id)` — Save Event Type Email Notifications
- `booking_notifications_clone_email(id, event_id)` — Copy Email Notifications from Another Event Type
- `booking_notifications_get_sms(id, event_id)` — Get Event Type SMS Notifications
- `booking_notifications_save_sms(id, event_id)` — Save Event Type SMS Notifications
- `booking_notifications_clone_sms(id, event_id)` — Copy SMS Notifications from Another Event Type
- `booking_notifications_list_webhooks(id, event_id)` — List Event Type Webhook Feeds (paginated)
- `booking_notifications_save_webhook(id, event_id)` — Save an Event Type Webhook Feed
- `booking_notifications_clone_webhooks(id, event_id)` — Copy Webhook Feeds from Another Event Type
- `booking_notifications_delete_webhook(id, event_id, webhook_id)` ⚠ — Delete an Event Type Webhook Feed
- `booking_notifications_list_integration_feeds(id, event_id)` — List Event Type Integration Feeds (paginated)
- `booking_notifications_clone_integration_feeds(id, event_id)` — Copy Integration Feeds from Another Event Type
- `booking_notifications_get_integration_feed(id, event_id, integration_id)` — Get an Event Type Integration Feed
- `booking_notifications_save_integration_feed(id, event_id, integration_id)` — Save an Event Type Integration Feed
- `booking_notifications_delete_integration_feed(id, event_id, integration_id)` ⚠ — Delete an Event Type Integration Feed
- `booking_notifications_get_integration_merge_fields(id, event_id, integration_id)` — Get an Integration's Merge Fields
- `booking_notifications_get_integration_field_options(id, event_id, integration_id)` — Get an Integration's Config Field Options
- `booking_notifications_create_crm_taxonomy(id, event_id, integration_id)` — Create a CRM Taxonomy for an Integration Feed

### booking_meetings — Booked meetings: list, search and export, read, patch and delete, create and reschedule a booking, open slots, notes, activity, group attendees, confirmation emails, and the attendee's FluentCRM contact, tags and lists. Booking notes need FluentBooking Pro.

- `booking_meetings_list` — List Bookings (booked meetings) (paginated)
- `booking_meetings_export` — Export Bookings
- `booking_meetings_get_crm_contact_prefill` — Get FluentCRM Contact Prefill for a New Booking
- `booking_meetings_search_crm_contacts` — Search FluentCRM Contacts (paginated)
- `booking_meetings_get(id)` — Get Booking
- `booking_meetings_update(id)` — Patch Booking
- `booking_meetings_delete(id)` ⚠ — Delete Booking
- `booking_meetings_get_activities(id)` — Get Booking Activity Log
- `booking_meetings_get_meta_info(id)` — Get Booking Meta Info
- `booking_meetings_get_crm_contact(id)` — Get the Booking's FluentCRM Contact
- `booking_meetings_get_crm_options(id)` — Get FluentCRM Tag and List Options for a Booking
- `booking_meetings_update_crm_tags(id)` — Update the Booking Contact's FluentCRM Tags
- `booking_meetings_update_crm_lists(id)` — Update the Booking Contact's FluentCRM Lists
- `booking_meetings_send_confirmation_email(id)` ⚠ — Send the Booking Confirmation Email
- `booking_meetings_list_group_attendees(group_id)` — List a Group Booking's Attendees (paginated)
- `booking_meetings_list_notes(id)` — List Booking Notes (paginated)
- `booking_meetings_add_note(id)` — Add a Booking Note
- `booking_meetings_update_note(id, note_id)` — Update a Booking Note
- `booking_meetings_delete_note(id, note_id)` ⚠ — Delete a Booking Note
- `booking_meetings_get_index` — Get Bookings (Bookings module index)
- `booking_meetings_get_bookable_event(event_id)` — Get an Event Type for Booking
- `booking_meetings_get_event_slots(event_id)` — Get Open Slots for an Event Type
- `booking_meetings_create(event_id)` — Create a Booking for an Event Type
- `booking_meetings_get_reschedule_slots(event_id, id)` — Get Open Slots to Reschedule a Booking
- `booking_meetings_reschedule(event_id, id)` — Reschedule a Booking

### booking_availability — Availability schedules (working hours): list, create, update, rename, clone, make default and delete, and see which event types use them.

- `booking_availability_list_schedules` — List Availability Schedules (paginated)
- `booking_availability_create_schedule` — Create Availability Schedule
- `booking_availability_get_schedule(schedule_id)` — Get Availability Schedule
- `booking_availability_get_schedule_usages(schedule_id)` — Get Availability Schedule Usages
- `booking_availability_update_schedule(schedule_id)` — Update Availability Schedule
- `booking_availability_update_schedule_title(schedule_id)` — Rename Availability Schedule
- `booking_availability_update_schedule_default(schedule_id)` — Update an Availability Schedule's Default Status
- `booking_availability_clone_schedule(schedule_id)` — Clone Availability Schedule
- `booking_availability_delete_schedule(schedule_id)` ⚠ — Delete Availability Schedule

### booking_integrations — Connected services: global integrations, per-host integration settings, Zoom accounts, and each calendar's remote calendars (Google, Outlook, CalDAV), conflict checking and Zoom connection. Per-host settings, Zoom and calendar integrations need FluentBooking Pro.

- `booking_integrations_list` — List Global Integrations (paginated)
- `booking_integrations_save` — Update Global Integration Settings
- `booking_integrations_get_host_settings(host_id)` — Get a Host's Integration Settings
- `booking_integrations_save_host_settings(host_id)` — Save a Host's Integration Settings
- `booking_integrations_disconnect_host(host_id)` ⚠ — Disconnect (revoke) a Host's Integration
- `booking_integrations_get_menu` — Get the Integrations Menu
- `booking_integrations_list_zoom_users` — List Connected Zoom Accounts (paginated)
- `booking_integrations_save_zoom_account` — Connect a Zoom Account
- `booking_integrations_disconnect_zoom_account` ⚠ — Disconnect a Zoom Account
- `booking_integrations_list_remote_calendars(id)` — List a Calendar's Connected Remote Calendars (Google, Outlook, CalDAV) (paginated)
- `booking_integrations_update_remote_calendar_conflicts(id)` — Patch Remote Calendar Conflict Settings
- `booking_integrations_update_remote_calendar_settings(id)` — Patch Remote Calendar Additional Settings
- `booking_integrations_update_remote_calendar_sync(id)` — Sync Remote Calendar Settings
- `booking_integrations_disconnect_remote_calendar(id)` ⚠ — Disconnect a Remote Calendar
- `booking_integrations_add_caldav_credential(id)` — Connect a CalDAV Calendar
- `booking_integrations_get_calendar_zoom_connection(id)` — Get a Calendar's Zoom Connection
- `booking_integrations_add_calendar_zoom_connection(id)` — Connect Zoom to a Calendar
- `booking_integrations_disconnect_calendar_zoom_connection(id)` ⚠ — Disconnect Zoom from a Calendar
- `booking_integrations_get_calendar_feed(id)` — Get a Calendar's General Integration Feed
- `booking_integrations_disconnect_calendar_feed(id)` ⚠ — Disconnect a Calendar's General Integration Feed

### booking_payments — Paid bookings: an event type's payment settings, payment methods and their connection, currencies, WooCommerce and FluentCart products, and a booking's payment transaction. Everything except reading an event type's payment settings and the FluentCart operations needs FluentBooking Pro; the FluentCart operations are in the free plugin but need FluentCart active.

- `booking_payments_get_event_settings(id, event_id)` — Get Event Type Payment Settings
- `booking_payments_update_event_settings(id, event_id)` ⚠ — Update Event Type Payment Settings
- `booking_payments_update_transaction(id, transaction_id)` ⚠ — Update a Booking's Payment Transaction
- `booking_payments_list_methods` — List Payment Methods (paginated)
- `booking_payments_get_method_settings` — Get Payment Method Settings
- `booking_payments_save_method_settings` — Save Payment Method Settings
- `booking_payments_get_connect_info` — Get Payment Method Connection Info
- `booking_payments_disconnect_method` ⚠ — Disconnect a Payment Method
- `booking_payments_list_currencies` — List Currencies (paginated)
- `booking_payments_list_woo_products` — List WooCommerce Products (paginated)
- `booking_payments_save_event_cart_settings(id, event_id)` ⚠ — Save an Event Type's FluentCart Payment Settings
- `booking_payments_list_cart_products` — List FluentCart Products for Paid Bookings (query: search, include_id; up to 20) (paginated)
- `booking_payments_create_cart_product` ⚠ — Create a FluentCart Product for Paid Bookings

### booking_settings — Global settings: general, payment and theme settings, feature modules, add-ons, team members and hosts, spam protection, the Pro license, and the site-side MCP adapter. Team, spam protection and license settings need FluentBooking Pro.

- `booking_settings_get_general` — Get General Settings
- `booking_settings_save_general` — Save General Settings
- `booking_settings_save_payment` — Save Global Payment Settings
- `booking_settings_save_theme` — Save Theme Settings
- `booking_settings_get_menu` — Get the Settings Menu
- `booking_settings_get_global_modules` — Get Global Modules (feature switches)
- `booking_settings_save_global_modules` — Save Global Modules (feature switches)
- `booking_settings_list_pages` — List WordPress Pages (paginated)
- `booking_settings_save_addons` — Save Add-on Settings
- `booking_settings_install_plugin` ⚠ 🔒 — Install Plugin
- `booking_settings_save_optin` — Update Opt-in
- `booking_settings_get_mcp` — Get the Site-side MCP Settings
- `booking_settings_save_mcp` ⚠ — Save the Site-side MCP Settings
- `booking_settings_install_mcp_adapter` ⚠ — Install the MCP Adapter Plugin
- `booking_settings_list_team_members` — List Team Members (paginated)
- `booking_settings_update_team_member` ⚠ — Update a Team Member's Permissions
- `booking_settings_delete_team_member(id)` ⚠ — Remove a Team Member
- `booking_settings_get_spam_protection` — Get Spam Protection Settings
- `booking_settings_save_spam_protection` — Save Spam Protection Settings
- `booking_settings_verify_spam_protection_keys` — Verify Spam Protection (captcha) Keys
- `booking_settings_get_license` — Get the Pro License Status
- `booking_settings_save_license` — Save the Pro License
- `booking_settings_deactivate_license` ⚠ — Deactivate the Pro License
- `booking_settings_list_remaining_hosts` — List Remaining Hosts (paginated)
- `booking_settings_list_other_hosts` — List Other Hosts (paginated)
- `booking_settings_list_all_hosts` — List All Hosts (paginated)

### booking_reports — Read-only reporting: booking totals for a period, graph data, and the latest booking activity.

- `booking_reports_get` — Get Booking Report Totals (startTime and endTime together)
- `booking_reports_get_graph` — Get Booking Graph Data (date_range[])
- `booking_reports_list_activities` — List the Latest 100 Booking Activities (paginated)

## FluentAffiliate (`affiliate_*`)

### affiliate_affiliates — Affiliates end to end: list, export, create for a WordPress user, update (status, commission rate, group, payment details), change status, delete, their referrals, visits, payout transactions, customers and stats, and their FluentCRM contact, tags and lists. Linking customers to an affiliate needs FluentAffiliate Pro.

- `affiliate_affiliates_list` — List Affiliates (paginated)
- `affiliate_affiliates_export` — Export Affiliates
- `affiliate_affiliates_create` — Create an Affiliate for a WordPress User
- `affiliate_affiliates_get(id)` — Get Affiliate
- `affiliate_affiliates_update(id)` — Update Affiliate (status, rate, group, payment details)
- `affiliate_affiliates_delete(id)` ⚠ — Delete Affiliate (with their visits and referrals)
- `affiliate_affiliates_update_status(id)` — Change Affiliate Status
- `affiliate_affiliates_list_transactions(id)` — List an Affiliate's Payout Transactions (paginated)
- `affiliate_affiliates_list_visits(id)` — List an Affiliate's Visits (paginated)
- `affiliate_affiliates_list_referrals(id)` — List an Affiliate's Referrals (paginated)
- `affiliate_affiliates_list_customers(id)` — List an Affiliate's Customers (paginated)
- `affiliate_affiliates_get_overview_stats(id)` — Get an Affiliate's Overview Stats
- `affiliate_affiliates_get_statistics(id)` — Get an Affiliate's Statistics
- `affiliate_affiliates_search_customers(id)` — Search Customers to Link to an Affiliate (Pro) (paginated)
- `affiliate_affiliates_link_customer(id)` — Link a Customer to an Affiliate (Pro)
- `affiliate_affiliates_remove_customer(id, customerId)` ⚠ — Remove a Customer Link from an Affiliate (Pro)
- `affiliate_affiliates_get_crm_contact(id)` — Get an Affiliate's FluentCRM Contact
- `affiliate_affiliates_get_crm_options(id)` — List FluentCRM Tags and Lists Available for an Affiliate
- `affiliate_affiliates_update_crm_tags(id)` — Update an Affiliate's FluentCRM Tags
- `affiliate_affiliates_update_crm_lists(id)` — Update an Affiliate's FluentCRM Lists

### affiliate_referrals — Referrals (commissions) and visits (tracked clicks): list, export, create, update and delete referrals, and list and export visits.

- `affiliate_referrals_list` — List Referrals (paginated)
- `affiliate_referrals_export` — Export Referrals
- `affiliate_referrals_create` ⚠ — Create a Referral (commission) for an Affiliate
- `affiliate_referrals_get(id)` — Get Referral
- `affiliate_referrals_update(id)` ⚠ — Update Referral (amount, status, type, description)
- `affiliate_referrals_delete(id)` ⚠ — Delete Referral
- `affiliate_referrals_list_visits` — List Visits (paginated)
- `affiliate_referrals_export_visits` — Export Visits

### affiliate_payouts — Payouts: list and read, create a payout from unpaid referrals, validate a payout configuration, rename, list a payout's referrals and transactions, export them, set a transaction to processing or paid, mark all paid, remove a transaction, and the PayPal actions on a payout. PayPal sending, batching and syncing need FluentAffiliate Pro.

- `affiliate_payouts_list` — List Payouts (paginated)
- `affiliate_payouts_validate_config` — Validate a Payout Configuration (no payout is created)
- `affiliate_payouts_process` ⚠ — Create a Payout from Unpaid Referrals
- `affiliate_payouts_get(id)` — Get Payout
- `affiliate_payouts_update(id)` — Update Payout Title and Description
- `affiliate_payouts_list_referrals(id)` — List a Payout's Referrals (paginated)
- `affiliate_payouts_list_transactions(id)` — List a Payout's Transactions (paginated)
- `affiliate_payouts_export_transactions(id)` — Export a Payout's Transactions
- `affiliate_payouts_delete_transaction(id, transaction_id)` ⚠ — Remove a Transaction from a Payout
- `affiliate_payouts_update_transaction_status(id, transaction_id)` ⚠ — Set a Payout Transaction to Processing or Paid
- `affiliate_payouts_bulk_update_transactions(id)` ⚠ — Mark All of a Payout's Transactions Paid
- `affiliate_payouts_paypal_send(id)` ⚠ — Send PayPal Payout (Pro): queues the payout's `processing` transactions for sending in one PayPal batch
- `affiliate_payouts_paypal_batch(id)` ⚠ — Recover PayPal Batch (Pro): saves a lost PayPal batch_id and settles the transactions from it
- `affiliate_payouts_paypal_sync(id)` ⚠ — Sync PayPal Payout (Pro): reads the batch from PayPal and settles each transaction
- `affiliate_payouts_paypal_mark_not_sent(id)` ⚠ — Mark PayPal Payout Not Sent (Pro): open transactions become `failed`

### affiliate_reports — Read-only dashboard reports: headline stats and the chart series.

- `affiliate_reports_get_dashboard_stats` — Get Dashboard Stats
- `affiliate_reports_get_dashboard_chart_stats` — Get Dashboard Chart Stats

### affiliate_groups — Affiliate groups (an affiliate's commission rate can come from its group) with their affiliates, overview and statistics, and creatives (shareable with groups or specific affiliates). Groups and creatives need FluentAffiliate Pro.

- `affiliate_groups_list_groups` — List Affiliate Groups (Pro) (paginated)
- `affiliate_groups_create` — Create an Affiliate Group (Pro)
- `affiliate_groups_get(id)` — Get Affiliate Group (Pro)
- `affiliate_groups_update(id)` — Update Affiliate Group (Pro)
- `affiliate_groups_delete(id)` ⚠ — Delete Affiliate Group (Pro)
- `affiliate_groups_list_group_affiliates(id)` — List an Affiliate Group's Affiliates (Pro) (paginated)
- `affiliate_groups_get_overview(id)` — Get an Affiliate Group's Overview (Pro)
- `affiliate_groups_get_statistics(id)` — Get an Affiliate Group's Statistics (Pro)
- `affiliate_groups_list_group_options` — List Affiliate Groups as Select Options (Pro) (paginated)
- `affiliate_groups_list_creatives` — List Creatives (Pro) (paginated)
- `affiliate_groups_create_creative` — Create a Creative (Pro)
- `affiliate_groups_get_creative(id)` — Get Creative (Pro)
- `affiliate_groups_update_creative(id)` — Update Creative (Pro)
- `affiliate_groups_delete_creative(id)` ⚠ — Delete Creative (Pro)

### affiliate_settings — Program settings: referral settings (rates, cookie, payout method), email sender and notification emails, features, portal and registration pages and form fields, integrations (FluentCart, WooCommerce and others), captcha, and select-option lookups. Captcha and saving registration fields need FluentAffiliate Pro.

- `affiliate_settings_get_email_config` — Get Email Sender Settings
- `affiliate_settings_update_email_config` — Update Email Sender Settings
- `affiliate_settings_list_notification_emails` — List Notification Emails (paginated)
- `affiliate_settings_update_notification_email` — Update One Notification Email
- `affiliate_settings_list_features` — List Features (paginated)
- `affiliate_settings_get_feature(feature_key)` — Get a Feature's Settings
- `affiliate_settings_update_feature(feature_key)` — Turn a Feature On or Off and Save Its Settings
- `affiliate_settings_get_referral_config` — Get Referral Settings (rates, cookie, payout method, …)
- `affiliate_settings_save_referral_config` ⚠ — Save Referral Settings
- `affiliate_settings_list_pages` — List Pages for the Affiliate Portal and Registration (paginated)
- `affiliate_settings_create_page` — Create the Affiliate Portal Page
- `affiliate_settings_get_registration_fields` — Get Affiliate Registration Form Fields
- `affiliate_settings_save_registration_fields` — Save Affiliate Registration Form Fields (Pro)
- `affiliate_settings_list_affiliate_options` — List Affiliates as Select Options (paginated)
- `affiliate_settings_list_user_options` — List WordPress Users as Select Options (paginated)
- `affiliate_settings_list_integrations` — List Integrations (FluentCart, WooCommerce, forms, …) (paginated)
- `affiliate_settings_get_integration_config` — Get an Integration's Settings
- `affiliate_settings_save_integration_config` — Save an Integration's Settings
- `affiliate_settings_update_integration_status` — Turn an Integration On or Off
- `affiliate_settings_list_integration_product_category_options` — List Product and Category Options for Custom Commissions (paginated)
- `affiliate_settings_get_captcha` — Get Registration Captcha Settings (Pro)
- `affiliate_settings_save_captcha` — Save Registration Captcha Settings (Pro)
- `affiliate_settings_validate_captcha_keys` — Check Captcha Keys (Pro)

### affiliate_admin — Administration: affiliate managers, license, PayPal payout settings, connected sites, addon installs, the plugin's own MCP switch, and migrations from other affiliate plugins (including the data wipe). Managers, license, PayPal payouts and connected sites need FluentAffiliate Pro. The data wipe, the addon installer and the MCP toolkit installer are locked by default.

- `affiliate_admin_list_managers` — List Affiliate Managers (Pro) (paginated)
- `affiliate_admin_add_manager` ⚠ — Add or Update an Affiliate Manager (Pro)
- `affiliate_admin_remove_manager(id)` ⚠ — Remove an Affiliate Manager (Pro)
- `affiliate_admin_get_license` — Get License Status (Pro)
- `affiliate_admin_activate_license` ⚠ — Activate License (Pro)
- `affiliate_admin_deactivate_license` ⚠ — Deactivate License (Pro)
- `affiliate_admin_get_paypal_payout_settings` — Get PayPal Payout Settings (Pro)
- `affiliate_admin_save_paypal_payout_settings` ⚠ — Save PayPal Payout Settings (Pro): `settings.mode` and test_*/live_* client ID and secret; checked with PayPal first
- `affiliate_admin_disconnect_paypal_payouts` ⚠ — PayPal Payout Settings (Pro): removes the PayPal keys and their registered webhooks
- `affiliate_admin_test_paypal_payout_connection` — Test the PayPal Payout Connection (Pro)
- `affiliate_admin_paypal_payout_webhook` ⚠ — Register PayPal Webhook (Pro): registers the webhook at PayPal for `mode` test or live
- `affiliate_admin_get_connected_sites_config` — Get Connected Sites Settings (Pro)
- `affiliate_admin_update_connected_sites_config` ⚠ — Update Connected Sites Status (Pro): the global connected-sites status
- `affiliate_admin_update_connected_site` ⚠ — Update a Connected Site (Pro): one connected site's config
- `affiliate_admin_disconnect_connected_site` ⚠ — Disconnect a Connected Site (Pro)
- `affiliate_admin_issue_connected_site` ⚠ 🔒 — Issue Site Token (Pro): validates and issues a token for a new site (locked by default)
- `affiliate_admin_install_addons` ⚠ 🔒 — Install FluentAffiliate Addon Plugins
- `affiliate_admin_get_mcp_settings` — Get the Plugin's MCP Settings
- `affiliate_admin_save_mcp_settings` ⚠ — Turn the Plugin's MCP On or Off
- `affiliate_admin_enable_mcp_hub` ⚠ — Turn On the FluentHub MCP Server for FluentAffiliate
- `affiliate_admin_install_mcp_toolkit` ⚠ 🔒 — Install the MCP Toolkit Plugin
- `affiliate_admin_list_migrations` — List Available Migrations (AffiliateWP, SliceWP, …) (paginated)
- `affiliate_admin_start_migration` ⚠ — Start or Resume a Migration from Another Affiliate Plugin
- `affiliate_admin_get_migration_status` — Get Migration Progress
- `affiliate_admin_get_migration_statistics` — Get Migration Statistics
- `affiliate_admin_wipe_data` ⚠ 🔒 — Wipe All FluentAffiliate Data (SuperAdminPolicy; needs the confirmation text)

### affiliate_portal — The affiliate portal as the signed-in user sees it: their own stats, referrals, transactions, visits, creatives and settings. These routes act as the WordPress user of the Application Password (an affiliate's own record), not as an administrator over all affiliates.

- `affiliate_portal_get_bootstrap` — Get Affiliate Portal Bootstrap Data
- `affiliate_portal_get_stats` — Get the Signed-in Affiliate's Stats
- `affiliate_portal_list_referrals` — List the Signed-in Affiliate's Referrals (paginated)
- `affiliate_portal_list_transactions` — List the Signed-in Affiliate's Transactions (paginated)
- `affiliate_portal_list_visits` — List the Signed-in Affiliate's Visits (paginated)
- `affiliate_portal_get_settings` — Get the Signed-in Affiliate's Settings
- `affiliate_portal_update_settings` — Update the Signed-in Affiliate's Settings
- `affiliate_portal_list_creatives` — List Creatives for the Signed-in Affiliate (Pro) (paginated)

## FluentPlayer (`player_*`)

### player_media — Videos and audio in FluentPlayer: list, search, read, create from a URL or provider, update (title, source, player settings, layers), trash, restore, delete for good, duplicate, bulk actions, tags, subtitles and imported YouTube or Vimeo captions, timed content, and page-builder previews. Subtitles, captions, timed content and duplicating need FluentPlayer Pro.

- `player_media_list` — List Media (paginated)
- `player_media_create` — Create Media (a video or audio item from a URL or provider)
- `player_media_get_metadata` — Get Media Metadata (provider details for a URL)
- `player_media_get_page_builder_preview` — Get Media Page-Builder Preview
- `player_media_get_playlist_page_builder_preview` — Get Playlist Page-Builder Preview
- `player_media_search` — Search Media (paginated)
- `player_media_bulk_action` ⚠ — Bulk Action on Media (trash, restore, delete, tag)
- `player_media_list_tags` — List Media Tags (paginated)
- `player_media_create_tag` — Create Media Tag
- `player_media_rename_tag` — Rename Media Tag
- `player_media_delete_tag` ⚠ — Delete Media Tag
- `player_media_get(id)` — Get Media
- `player_media_update(id)` — Update Media (title, source, player settings, layers)
- `player_media_delete(id)` ⚠ — Move Media to Trash
- `player_media_restore(id)` — Restore Media from Trash
- `player_media_force_delete(id)` ⚠ — Permanently Delete Media
- `player_media_upload_subtitle(id)` — Add a Subtitle Track to Media (Pro)
- `player_media_delete_subtitle(id, subtitleId)` ⚠ — Delete a Subtitle Track (Pro)
- `player_media_list_youtube_captions(id)` — List YouTube Captions for Media (Pro) (paginated)
- `player_media_import_youtube_captions(id)` — Import YouTube Captions into Media (Pro)
- `player_media_list_vimeo_captions(id)` — List Vimeo Captions for Media (Pro) (paginated)
- `player_media_import_vimeo_captions(id)` — Import Vimeo Captions into Media (Pro)
- `player_media_generate_youtube_storyboard(id)` — Generate YouTube Storyboard Thumbnails for Media (Pro)
- `player_media_update_timed_content(id)` — Update Media Timed Content (Pro)
- `player_media_duplicate(id)` — Duplicate Media (Pro)

### player_playlists — Playlists: list, read, create, update, duplicate, bulk actions, trash, restore and delete for good. Playlists need FluentPlayer Pro.

- `player_playlists_list` — List Playlists (Pro) (paginated)
- `player_playlists_create` — Create Playlist (Pro)
- `player_playlists_bulk_action` ⚠ — Bulk Action on Playlists (Pro)
- `player_playlists_get(id)` — Get Playlist (Pro)
- `player_playlists_update(id)` — Update Playlist (Pro)
- `player_playlists_delete(id)` ⚠ — Move Playlist to Trash (Pro)
- `player_playlists_duplicate(id)` — Duplicate Playlist (Pro)
- `player_playlists_restore(id)` — Restore Playlist from Trash (Pro)
- `player_playlists_force_delete(id)` ⚠ — Permanently Delete Playlist (Pro)

### player_presets — Player presets (saved player looks and behaviour): list, read, create, update and delete. Creating, changing and deleting presets needs FluentPlayer Pro.

- `player_presets_list` — List Player Presets (paginated)
- `player_presets_create` — Create Player Preset (Pro)
- `player_presets_get(slug)` — Get Player Preset
- `player_presets_update(slug)` — Update Player Preset (Pro)
- `player_presets_delete(slug)` ⚠ — Delete Player Preset (Pro)

### player_analytics — Read-only viewing analytics: overall stats, top videos and viewers, locations, devices, new vs returning viewers, retention and performance over time, for all media, one video or one viewer. Analytics need FluentPlayer Pro.

- `player_analytics_get_stats` — Get Overall Viewing Stats (Pro)
- `player_analytics_get_top_videos` — Get Top Videos (Pro)
- `player_analytics_get_top_users` — Get Top Viewers (Pro)
- `player_analytics_get_location_breakdown` — Get Viewer Location Breakdown (Pro)
- `player_analytics_get_new_returning_viewers` — Get New vs Returning Viewers (Pro)
- `player_analytics_get_performance_over_time` — Get Performance Over Time, All Media (Pro)
- `player_analytics_get_scoped_performance_over_time(scope)` — Get Performance Over Time for a Scope (Pro)
- `player_analytics_get_item_performance_over_time(scope, id)` — Get Performance Over Time for One Video or User (Pro)
- `player_analytics_get_retention` — Get Audience Retention (Pro)
- `player_analytics_get_devices` — Get Device Breakdown (Pro)
- `player_analytics_get_video_stats(id)` — Get One Video's Stats (Pro)
- `player_analytics_get_video_retention(id)` — Get One Video's Retention (Pro)
- `player_analytics_get_video_devices(id)` — Get One Video's Devices (Pro)
- `player_analytics_get_video_location_breakdown(id)` — Get One Video's Viewer Locations (Pro)
- `player_analytics_get_video_top_users(id)` — Get One Video's Top Viewers (Pro)
- `player_analytics_get_user(id)` — Get One Viewer (Pro)
- `player_analytics_get_user_stats(id)` — Get One Viewer's Stats (Pro)
- `player_analytics_get_user_top_videos(id)` — Get One Viewer's Top Videos (Pro)
- `player_analytics_get_user_retention(id)` — Get One Viewer's Retention (Pro)

### player_settings — Player settings and connections: global settings (read, update, reset), smartcodes, the connected YouTube channel, integrations and email providers (settings, lists and tags, connection tests, captured-email export), and the forms, shortcodes and FluentCart products and coupons that can be shown as layers over a video.

- `player_settings_get` — Get Player Settings
- `player_settings_update` — Update Player Settings
- `player_settings_reset` ⚠ — Reset Player Settings to Defaults
- `player_settings_list_smartcodes` — List Smartcodes (paginated)
- `player_settings_get_youtube_channel_info` — Get Connected YouTube Channel Info
- `player_settings_list_integrations` — List Integrations (paginated)
- `player_settings_get_integration_fields` — Get Integration Settings Fields
- `player_settings_save_integration(integration)` ⚠ — Save Integration Settings
- `player_settings_test_integration_connection(integration)` — Test an Integration Connection
- `player_settings_get_email_providers` — Get Email Provider Settings
- `player_settings_save_email_provider` ⚠ — Save Email Provider Settings
- `player_settings_export_emails` — Export Captured Emails
- `player_settings_get_email_provider_resource(provider, resource)` — Get an Email Provider Resource (lists, tags, …)
- `player_settings_validate_email_provider_field(provider, field)` — Validate an Email Provider Field
- `player_settings_list_layer_forms(type)` — List Forms Available for a Layer (paginated)
- `player_settings_get_layer_form_preview` — Get Layer Form Preview
- `player_settings_get_layer_shortcode_preview` — Get Layer Shortcode Preview
- `player_settings_list_layer_fluentcart_products` — List FluentCart Products for a Layer (paginated)
- `player_settings_list_layer_fluentcart_coupons` — List FluentCart Coupons for a Layer (paginated)
- `player_settings_get_layer_fluentcart_preview` — Get FluentCart Layer Preview

### player_admin — Administration: the plugin's own MCP server (status, on/off, client snippets, activity log, adapter install) and the Pro license.

- `player_admin_get_mcp_status` — Get the Plugin's Own MCP Status
- `player_admin_toggle_mcp` ⚠ — Turn the Plugin's Own MCP Server On or Off
- `player_admin_install_mcp_adapter` ⚠ 🔒 — Install the MCP Adapter Plugin
- `player_admin_get_mcp_config_snippets` — Get MCP Client Config Snippets
- `player_admin_get_mcp_activity` — Get the Plugin's MCP Activity Log
- `player_admin_get_license` — Get License Status (Pro)
- `player_admin_save_license` ⚠ — Activate a License Key (Pro)
- `player_admin_deactivate_license` ⚠ — Deactivate the License (Pro)

### player_migration — Import from other WordPress video players: list and detect sources, scan one, migrate presets, settings, media, playlists, visits and captured emails, rewrite post content to FluentPlayer, and reset a migration.

- `player_migration_list_sources` — List Migration Sources (paginated)
- `player_migration_detect_sources` — Detect Installed Video Players to Migrate From
- `player_migration_scan_source` — Scan a Source for Items to Migrate
- `player_migration_migrate_presets` ⚠ — Migrate Presets
- `player_migration_migrate_settings` ⚠ — Migrate Settings
- `player_migration_migrate_media` ⚠ — Migrate Media
- `player_migration_migrate_playlists` ⚠ — Migrate Playlists
- `player_migration_migrate_visits` ⚠ — Migrate Visits
- `player_migration_migrate_email_submissions` ⚠ — Migrate Email Submissions
- `player_migration_rewrite_content` ⚠ — Rewrite Post Content to FluentPlayer Shortcodes and Blocks
- `player_migration_reset` ⚠ — Reset Migration (remove migrated items)

### player_hosting — Video hosts connected to FluentPlayer: Bunny Stream and Bunny Storage, Cloudflare R2, Cloudflare Stream, Mux (assets, uploads, tracks and captions, live streams, signing keys, playback restrictions, delivery usage) and Gumlet (assets, uploads, live streams). Video hosts need FluentPlayer Pro and the host connected in FluentPlayer's settings. Upload routes take a multipart file from the browser; through this server create from a URL instead (Mux create asset, or media create).

- `player_hosting_list_bunny_stream_libraries` — List Bunny Stream Libraries (Pro) (paginated)
- `player_hosting_list_bunny_stream_videos` — List Bunny Stream Videos (Pro) (paginated)
- `player_hosting_create_bunny_stream_video` — Create Bunny Stream Video (Pro)
- `player_hosting_upload_bunny_stream_video` — Upload Bunny Stream Video (Pro)
- `player_hosting_list_bunny_stream_collections` — List Bunny Stream Collections (Pro) (paginated)
- `player_hosting_create_bunny_stream_collection` — Create Bunny Stream Collection (Pro)
- `player_hosting_update_bunny_stream_video(id)` — Update Bunny Stream Video (Pro)
- `player_hosting_delete_bunny_stream_video(id)` ⚠ — Delete Bunny Stream Video (Pro)
- `player_hosting_update_bunny_stream_collection(id)` — Update Bunny Stream Collection (Pro)
- `player_hosting_delete_bunny_stream_collection(id)` ⚠ — Delete Bunny Stream Collection (Pro)
- `player_hosting_list_bunny_storage_zones` — List Bunny Storage Zones (Pro) (paginated)
- `player_hosting_list_bunny_storage_videos` — List Bunny Storage Videos (Pro) (paginated)
- `player_hosting_upload_bunny_storage_video` — Upload Video to Bunny Storage (Pro)
- `player_hosting_get_bunny_storage_video` — Get Bunny Storage Video (Pro)
- `player_hosting_create_bunny_storage_directory` — Create Bunny Storage Directory (Pro)
- `player_hosting_delete_bunny_storage_video` ⚠ — Delete Bunny Storage Video (Pro)
- `player_hosting_get_bunny_storage_stream` — Get Bunny Storage Stream URL (Pro)
- `player_hosting_upload_r2_object` — Upload to Cloudflare R2 (Pro)
- `player_hosting_list_r2_objects` — List Cloudflare R2 Objects (Pro) (paginated)
- `player_hosting_create_r2_folder` — Create Cloudflare R2 Folder (Pro)
- `player_hosting_delete_r2_folder` ⚠ — Delete Cloudflare R2 Folder (Pro)
- `player_hosting_rename_r2_folder` — Rename Cloudflare R2 Folder (Pro)
- `player_hosting_delete_r2_object` ⚠ — Delete Cloudflare R2 Object (Pro)
- `player_hosting_create_cloudflare_stream_upload_url` — Create a Cloudflare Stream Direct-Upload URL (Pro)
- `player_hosting_upload_cloudflare_stream_video` — Upload Video to Cloudflare Stream (Pro)
- `player_hosting_list_cloudflare_stream_videos` — List Cloudflare Stream Videos (Pro) (paginated)
- `player_hosting_get_cloudflare_stream_video(id)` — Get Cloudflare Stream Video (Pro)
- `player_hosting_delete_cloudflare_stream_video(id)` ⚠ — Delete Cloudflare Stream Video (Pro)
- `player_hosting_rename_cloudflare_stream_video(id)` — Rename Cloudflare Stream Video (Pro)
- `player_hosting_list_mux_assets` — List Mux Assets (Pro) (paginated)
- `player_hosting_create_mux_asset` — Create Mux Asset from a URL (Pro)
- `player_hosting_get_mux_asset(id)` — Get Mux Asset (Pro)
- `player_hosting_update_mux_asset(id)` — Update Mux Asset (Pro)
- `player_hosting_delete_mux_asset(id)` ⚠ — Delete Mux Asset (Pro)
- `player_hosting_create_mux_upload` — Create a Mux Direct Upload (Pro)
- `player_hosting_create_mux_upload_from_attachment` — Send a Media Library Attachment to Mux (Pro)
- `player_hosting_get_mux_upload(id)` — Get Mux Upload Status (Pro)
- `player_hosting_create_mux_asset_track(id)` — Add a Text or Audio Track to a Mux Asset (Pro)
- `player_hosting_generate_mux_track_subtitles(assetId, trackId)` — Generate Subtitles for a Mux Track (Pro)
- `player_hosting_delete_mux_asset_track(assetId, trackId)` ⚠ — Delete a Mux Asset Track (Pro)
- `player_hosting_list_mux_asset_captions(id)` — List Mux Asset Captions (Pro) (paginated)
- `player_hosting_update_mux_asset_mp4_support(id)` — Set Mux Asset MP4 Support (Pro)
- `player_hosting_list_mux_live_streams` — List Mux Live Streams (Pro) (paginated)
- `player_hosting_create_mux_live_stream` — Create Mux Live Stream (Pro)
- `player_hosting_get_mux_live_stream(id)` — Get Mux Live Stream (Pro)
- `player_hosting_delete_mux_live_stream(id)` ⚠ — Delete Mux Live Stream (Pro)
- `player_hosting_reset_mux_live_stream_key(id)` ⚠ — Reset a Mux Live Stream Key (Pro)
- `player_hosting_get_mux_delivery_usage` — Get Mux Delivery Usage (Pro)
- `player_hosting_generate_mux_signing_key` ⚠ — Generate a Mux Signing Key (Pro)
- `player_hosting_list_mux_signing_keys` — List Mux Signing Keys (Pro) (paginated)
- `player_hosting_save_mux_signing_key` ⚠ — Save a Mux Signing Key (Pro)
- `player_hosting_delete_mux_signing_key(id)` ⚠ — Delete a Mux Signing Key (Pro)
- `player_hosting_list_mux_playback_restrictions` — List Mux Playback Restrictions (Pro) (paginated)
- `player_hosting_create_mux_playback_restriction` — Create a Mux Playback Restriction (Pro)
- `player_hosting_delete_mux_playback_restriction(id)` ⚠ — Delete a Mux Playback Restriction (Pro)
- `player_hosting_list_gumlet_assets` — List Gumlet Assets (Pro) (paginated)
- `player_hosting_get_gumlet_asset(id)` — Get Gumlet Asset (Pro)
- `player_hosting_delete_gumlet_asset(id)` ⚠ — Delete Gumlet Asset (Pro)
- `player_hosting_get_gumlet_asset_status(id)` — Get Gumlet Asset Processing Status (Pro)
- `player_hosting_upload_gumlet_asset` — Upload to Gumlet (Pro)
- `player_hosting_rename_gumlet_asset(id)` — Rename Gumlet Asset (Pro)
- `player_hosting_create_gumlet_live_stream` — Create Gumlet Live Stream (Pro)
- `player_hosting_get_gumlet_live_stream(id)` — Get Gumlet Live Stream (Pro)
- `player_hosting_delete_gumlet_live_stream(id)` ⚠ — Delete Gumlet Live Stream (Pro)

## Server built-ins

- `tool_map` — This map — overview, per-area drill-down, keyword search
- `verify_setup` — Check credentials, connectivity, and plugin presence per product
- `support_report` — Redacted diagnostic report (version, connection checks, recent errors) to paste into a support request or GitHub issue
- `wp_media_upload_from_url(source_url)` — Upload an image from a URL (server-side fetch)
- `wp_media_get(id)` — Get one media attachment
- `wp_media_list` — List or search the media library (paginated)
