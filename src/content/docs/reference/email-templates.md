---
title: Email templates
description: Which emails Tract Stack sends, which variables each can use, and where your edits are stored.
type: reference
reader: site owner, developer
sources: [C-COMMERCE-20, C-COMMERCE-21, C-COMMERCE-22, C-COMMERCE-23]
needs: Resend connected (Advanced > API Integrations > Resend (Transactional Email)); the Store or Bookings feature to reach the editor
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the emails a site sends, the variables each template uses, and how a template is stored.

Where to edit: the **Emails** tab of `/storykeep/bookings` or `/storykeep/shopify`. Admins and editors can save templates.

## Templates

| Category   | Name                       | Title in StoryKeep       | Sent to                                                                                                                                                |
| ---------- | -------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bookings` | `booking-confirmed`        | Booking Confirmed        | The visitor                                                                                                                                            |
| `bookings` | `booking-remote-confirmed` | Booking Remote Confirmed | The visitor                                                                                                                                            |
| `bookings` | `booking-cancelled`        | Booking Cancelled        | The visitor                                                                                                                                            |
| `shopify`  | `orphaned-payment`         | Orphaned Payment         | The site admin                                                                                                                                         |
| `shopify`  | `payment-review`           | Payment Needs Review     | The site admin                                                                                                                                         |
| `shopify`  | `webhook-failed`           | Shopify Webhook Failed   | The site admin                                                                                                                                         |
| `system`   | `admin-password-reset`     | Admin Password Reset     | A staff member                                                                                                                                         |
| `system`   | `lead-codeword-reset`      | Lead Codeword Reset      | A visitor with a profile                                                                                                                               |
| `system`   | `contact-message`          | Contact Message          | The site admin (**From Email**), when a visitor sends the `contact-form` code hook. New in Tract Stack 4. Subject "New message from your contact form" |
| `system`   | `list-welcome`             | Mailing List Welcome     | A new subscriber. New in 2.19.0                                                                                                                        |

## Variables used by each shipped template

Write a variable as `{{.Name}}`.

| Template                   | Variables                                                                                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `booking-confirmed`        | `LeadName`, `BookingID`, `BookingTimezone`, `BookingStartDisplay`, `BookingEndDisplay`, `BookingForDisplayString`, `ShopifyOrderID`, `ServicesDisplay`, `PickupProductsDisplay` |
| `booking-remote-confirmed` | The same as `booking-confirmed`, plus `GoogleMeetURL`                                                                                                                           |
| `booking-cancelled`        | `LeadName`, `BookingForDisplayString`, `ShopifyOrderID`                                                                                                                         |
| `orphaned-payment`         | `ShopifyOrderID`, `TraceID`                                                                                                                                                     |
| `payment-review`           | `ShopifyOrderID`, `TraceID`, `Reason`                                                                                                                                           |
| `webhook-failed`           | `Topic`, `WebhookID`, `LastError`                                                                                                                                               |
| `admin-password-reset`     | `DisplayName`, `ResetURL`, `ExpiresMinutes`                                                                                                                                     |
| `lead-codeword-reset`      | `FirstName`, `ResetURL`, `ExpiresMinutes`                                                                                                                                       |
| `list-welcome`             | `SiteName`, `LeaveURL`                                                                                                                                                          |

## Block types

A template is a list of blocks. The types are `text`, `button` and `divider`. In the editor a block can be moved, deleted, aligned, coloured and made bold.

The editor also has **Subject Line**, **Preview** (with **Mock Data** and **Generate Preview**) and **Save Template**.

## Where templates are stored

| File                                                               | Holds                                                               |
| ------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `pkg/emails/manifest.json` and `pkg/emails/<category>/<name>.json` | The shipped templates, read relative to the server's working folder |
| `config/<tenant>/emails/<category>/<name>.json`                    | Your saved version. It overrides the shipped one for this site      |
| `config/<tenant>/emails/manifest.json`                             | The site's own manifest                                             |

## How values are handled

- Variable values are HTML-escaped. Braces in values are made harmless.
- Links are resolved against the site's own address.
- A template whose image would carry a variable is refused: "An image cannot use a variable...".

## Sending

| Item            | Value                                                                              |
| --------------- | ---------------------------------------------------------------------------------- |
| Sender          | `ADMIN_EMAIL_NAME <ADMIN_EMAIL>` (Branding: **Admin Email Name**, **Admin Email**) |
| Queue           | Each email is a row in the site's `email_outbox` table                             |
| Worker          | Sends due rows at once and every 60 s, 10 per site per pass                        |
| Retries         | 5 tries, waiting 1, 5, 30 and 120 minutes                                          |
| Stuck rows      | Reset after 10 minutes                                                             |
| Kept            | 14 days, then purged                                                               |
| Fails at once   | When the template is missing or Resend is not connected                            |
| Idempotency key | The row id, sent to Resend                                                         |

## Routes

All under `/api/v1`, signed in:

- `GET /emails/templates`
- `GET`, `POST /emails/templates/:category/:template`
- `POST /emails/preview`

## Known limits

| Limit                                                                                                                                 | Ledger        |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| The editor is reached only from the Bookings and Store areas. A site with neither cannot edit its password and codeword reset emails. | C-COMMERCE-21 |
| There is no "reset to default" action.                                                                                                | C-COMMERCE-21 |
| `pkg/emails/system/lead-activation.json` ships but nothing sends it, and it is not in the manifest.                                   | C-COMMERCE-23 |
| Emails have an HTML part only: no plain-text part and no Reply-To.                                                                    | C-COMMERCE-20 |
| Every email says "Powered by TractStack" unless other text is passed, and its HTML title is "Email from TractStack".                  | C-COMMERCE-21 |
| Resend's own rate limit is handled only by the retry waits.                                                                           | C-COMMERCE-20 |

## Related

- [Send and edit email](/guides/commerce/email/)
- [Turn features on and connect services](/guides/site/features-and-services/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
