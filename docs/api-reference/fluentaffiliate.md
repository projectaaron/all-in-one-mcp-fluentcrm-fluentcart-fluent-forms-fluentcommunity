# FluentAffiliate REST API reference

**Generated** by `scripts/gen-fluentaffiliate-docs.mjs` — do not edit by hand.

FluentAffiliate publishes no REST reference, so this inventory is captured
from the live route index (`GET /wp-json/fluent-affiliate/v2`, free + Pro) and named
from the free plugin's route file (FluentAffiliate 1.8.0). Request and
response body shapes are not documented upstream: read a record first
(`detail:"full"`) and mirror its shape.

- Base URL: `https://{website}/wp-json/fluent-affiliate/v2`
- Auth: WordPress Application Passwords over HTTP Basic, capability-checked
  per route policy (administrators and affiliate managers). See
  [`api-reference/auth.md`](../auth.md).
- `portal/*` serves the affiliate portal (UserPolicy): it acts as the
  signed-in user's own affiliate record, so under an administrator's
  Application Password it returns that user's data (or an error if they are
  not an affiliate). `settings/*` needs an administrator; `settings/migrations/wipe`
  needs a super administrator.
- Operations marked (Pro) need FluentAffiliate Pro (404 without it): affiliate
  groups, creatives, PayPal payouts, managers, license, captcha, connected
  sites, customer links and the Pro registration-field editor.

## reports

| Method | Path | Summary |
|---|---|---|
| GET | `/reports/dashboard-stats` | Get Dashboard Stats |
| GET | `/reports/dashboard-chart-stats` | Get Dashboard Chart Stats |

## affiliates

| Method | Path | Summary |
|---|---|---|
| GET | `/affiliates` | List Affiliates |
| GET | `/affiliates/export` | Export Affiliates |
| POST | `/affiliates` | Create an Affiliate for a WordPress User |
| GET | `/affiliates/{id}` | Get Affiliate |
| PATCH | `/affiliates/{id}` | Update Affiliate (status, rate, group, payment details) |
| DELETE | `/affiliates/{id}` | Delete Affiliate (with their visits and referrals) |
| PATCH | `/affiliates/{id}/status` | Change Affiliate Status |
| GET | `/affiliates/{id}/transactions` | List an Affiliate's Payout Transactions |
| GET | `/affiliates/{id}/visits` | List an Affiliate's Visits |
| GET | `/affiliates/{id}/referrals` | List an Affiliate's Referrals |
| GET | `/affiliates/{id}/customers` | List an Affiliate's Customers |
| GET | `/affiliates/{id}/stats` | Get an Affiliate's Overview Stats |
| GET | `/affiliates/{id}/statistics` | Get an Affiliate's Statistics |
| GET | `/affiliates/{id}/customers/search` | Search Customers to Link to an Affiliate (Pro) |
| POST | `/affiliates/{id}/customers/link` | Link a Customer to an Affiliate (Pro) |
| DELETE | `/affiliates/{id}/customers/{customerId}` | Remove a Customer Link from an Affiliate (Pro) |

## affiliate-crm

| Method | Path | Summary |
|---|---|---|
| GET | `/affiliates/{id}/crm-contact` | Get an Affiliate's FluentCRM Contact |
| GET | `/affiliates/{id}/crm-options` | List FluentCRM Tags and Lists Available for an Affiliate |
| POST | `/affiliates/{id}/crm-contact/tags` | Update an Affiliate's FluentCRM Tags |
| POST | `/affiliates/{id}/crm-contact/lists` | Update an Affiliate's FluentCRM Lists |

## referrals

| Method | Path | Summary |
|---|---|---|
| GET | `/referrals` | List Referrals |
| GET | `/referrals/export` | Export Referrals |
| POST | `/referrals` | Create a Referral (commission) for an Affiliate |
| GET | `/referrals/{id}` | Get Referral |
| PATCH | `/referrals/{id}` | Update Referral (amount, status, type, description) |
| DELETE | `/referrals/{id}` | Delete Referral |

## visits

| Method | Path | Summary |
|---|---|---|
| GET | `/visits` | List Visits |
| GET | `/visits/export` | Export Visits |

## payouts

| Method | Path | Summary |
|---|---|---|
| GET | `/payouts` | List Payouts |
| POST | `/payouts/validate-payout-config` | Validate a Payout Configuration (no payout is created) |
| POST | `/payouts/process-payout` | Create a Payout from Unpaid Referrals |
| GET | `/payouts/{id}` | Get Payout |
| PATCH | `/payouts/{id}` | Update Payout Title and Description |
| GET | `/payouts/{id}/referrals` | List a Payout's Referrals |
| GET | `/payouts/{id}/transactions` | List a Payout's Transactions |
| GET | `/payouts/{id}/transactions-export` | Export a Payout's Transactions |
| DELETE | `/payouts/{id}/transactions/{transaction_id}` | Remove a Transaction from a Payout |
| PATCH | `/payouts/{id}/transactions/{transaction_id}` | Set a Payout Transaction to Processing or Paid |
| PATCH | `/payouts/{id}/transactions/bulk-action` | Mark All of a Payout's Transactions Paid |

## paypal

| Method | Path | Summary |
|---|---|---|
| POST | `/payouts/{id}/paypal-send` | Send PayPal Payout (Pro): queues the payout's `processing` transactions for sending in one PayPal batch |
| POST | `/payouts/{id}/paypal-batch` | Recover PayPal Batch (Pro): saves a lost PayPal batch_id and settles the transactions from it |
| POST | `/payouts/{id}/paypal-sync` | Sync PayPal Payout (Pro): reads the batch from PayPal and settles each transaction |
| POST | `/payouts/{id}/paypal-not-sent` | Mark PayPal Payout Not Sent (Pro): open transactions become `failed` |

## groups

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/groups` | List Affiliate Groups (Pro) |
| POST | `/settings/groups` | Create an Affiliate Group (Pro) |
| GET | `/settings/groups/{id}` | Get Affiliate Group (Pro) |
| PATCH | `/settings/groups/{id}` | Update Affiliate Group (Pro) |
| DELETE | `/settings/groups/{id}` | Delete Affiliate Group (Pro) |
| GET | `/settings/groups/{id}/affiliates` | List an Affiliate Group's Affiliates (Pro) |
| GET | `/settings/groups/{id}/overview` | Get an Affiliate Group's Overview (Pro) |
| GET | `/settings/groups/{id}/statistics` | Get an Affiliate Group's Statistics (Pro) |
| GET | `/settings/options/affiliate-groups` | List Affiliate Groups as Select Options (Pro) |

## creatives

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/creatives` | List Creatives (Pro) |
| POST | `/settings/creatives` | Create a Creative (Pro) |
| GET | `/settings/creatives/{id}` | Get Creative (Pro) |
| PATCH | `/settings/creatives/{id}` | Update Creative (Pro) |
| DELETE | `/settings/creatives/{id}` | Delete Creative (Pro) |

## email

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/email-config` | Get Email Sender Settings |
| POST | `/settings/email-config` | Update Email Sender Settings |
| GET | `/settings/email-config/emails` | List Notification Emails |
| PATCH | `/settings/email-config/emails` | Update One Notification Email |

## features

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/features` | List Features |
| GET | `/settings/features/{feature_key}` | Get a Feature's Settings |
| POST | `/settings/features/{feature_key}` | Turn a Feature On or Off and Save Its Settings |

## referral-config

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/referral-config` | Get Referral Settings (rates, cookie, payout method, …) |
| POST | `/settings/referral-config` | Save Referral Settings |

## pages

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/pages` | List Pages for the Affiliate Portal and Registration |
| POST | `/settings/create-page` | Create the Affiliate Portal Page |

## registration

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/registration-fields` | Get Affiliate Registration Form Fields |
| POST | `/settings/registration-fields` | Save Affiliate Registration Form Fields (Pro) |

## options

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/options/affiliates` | List Affiliates as Select Options |
| GET | `/settings/options/users` | List WordPress Users as Select Options |

## integrations

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/integrations` | List Integrations (FluentCart, WooCommerce, forms, …) |
| GET | `/settings/integration/config` | Get an Integration's Settings |
| POST | `/settings/integration/config` | Save an Integration's Settings |
| POST | `/settings/integration/update-status` | Turn an Integration On or Off |
| GET | `/settings/integration/product_cat_options` | List Product and Category Options for Custom Commissions |

## captcha

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/captcha` | Get Registration Captcha Settings (Pro) |
| POST | `/settings/captcha` | Save Registration Captcha Settings (Pro) |
| POST | `/settings/captcha/validate` | Check Captcha Keys (Pro) |

## managers

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/managers` | List Affiliate Managers (Pro) |
| POST | `/settings/managers` | Add or Update an Affiliate Manager (Pro) |
| DELETE | `/settings/managers/{id}` | Remove an Affiliate Manager (Pro) |

## license

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/license` | Get License Status (Pro) |
| POST | `/settings/license` | Activate License (Pro) |
| DELETE | `/settings/license` | Deactivate License (Pro) |

## paypal-payouts

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/paypal-payouts` | Get PayPal Payout Settings (Pro) |
| POST | `/settings/paypal-payouts` | Save PayPal Payout Settings (Pro): `settings.mode` and test_*/live_* client ID and secret; checked with PayPal first |
| DELETE | `/settings/paypal-payouts` | PayPal Payout Settings (Pro): removes the PayPal keys and their registered webhooks |
| POST | `/settings/paypal-payouts/test` | Test the PayPal Payout Connection (Pro) |
| POST | `/settings/paypal-payouts/webhook` | Register PayPal Webhook (Pro): registers the webhook at PayPal for `mode` test or live |

## connected-sites

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/connected-sites-config` | Get Connected Sites Settings (Pro) |
| PATCH | `/settings/connected-sites-config` | Update Connected Sites Status (Pro): the global connected-sites status |
| PATCH | `/settings/connected-sites-config/update` | Update a Connected Site (Pro): one connected site's config |
| POST | `/settings/connected-sites-config/disconnect` | Disconnect a Connected Site (Pro) |
| POST | `/settings/connected-sites-config/issue` | Issue Site Token (Pro): validates and issues a token for a new site (locked by default) |

## addons

| Method | Path | Summary |
|---|---|---|
| POST | `/settings/addons/install` | Install FluentAffiliate Addon Plugins |

## mcp

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/mcp` | Get the Plugin's MCP Settings |
| POST | `/settings/mcp` | Turn the Plugin's MCP On or Off |
| POST | `/settings/mcp/enable-hub` | Turn On the FluentHub MCP Server for FluentAffiliate |
| POST | `/settings/mcp/install-toolkit` | Install the MCP Toolkit Plugin |

## migrations

| Method | Path | Summary |
|---|---|---|
| GET | `/settings/migrations` | List Available Migrations (AffiliateWP, SliceWP, …) |
| POST | `/settings/migrations/start` | Start or Resume a Migration from Another Affiliate Plugin |
| GET | `/settings/migrations/status` | Get Migration Progress |
| GET | `/settings/migrations/statistics` | Get Migration Statistics |
| POST | `/settings/migrations/wipe` | Wipe All FluentAffiliate Data (SuperAdminPolicy; needs the confirmation text) |

## portal

| Method | Path | Summary |
|---|---|---|
| GET | `/portal/bootstrap` | Get Affiliate Portal Bootstrap Data |
| GET | `/portal/stats` | Get the Signed-in Affiliate's Stats |
| GET | `/portal/referrals` | List the Signed-in Affiliate's Referrals |
| GET | `/portal/transactions` | List the Signed-in Affiliate's Transactions |
| GET | `/portal/visits` | List the Signed-in Affiliate's Visits |
| GET | `/portal/settings` | Get the Signed-in Affiliate's Settings |
| POST | `/portal/settings` | Update the Signed-in Affiliate's Settings |
| GET | `/portal/creatives` | List Creatives for the Signed-in Affiliate (Pro) |
