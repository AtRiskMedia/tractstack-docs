---
title: Send and edit email
description: Which emails does my site send, and how do I change them?
type: how-to
reader: site owner
sources:
  [
    C-COMMERCE-20,
    C-COMMERCE-21,
    C-COMMERCE-22,
    C-COMMERCE-23,
    C-SESSION-08,
    C-SESSION-13,
    C-TENANCY-10,
    C-TENANCY-12,
    "COMMERCE Docs claims checked",
  ]
needs: [Resend, Store or Bookings switched on to edit, all install modes]
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners who want password resets, booking emails and payment alerts to be sent, and who want to change their wording.
**Needs:** a Resend account and an admin account in StoryKeep. The API key can be entered only by the main admin. To edit the emails, Store or Bookings must be on.

:::note[Needs: Resend]

- **Service:** a Resend account with a sending address.
- **Keys:** a Resend API key.
- **Who enters it:** the main admin.
- **While Resend is not connected:** no email is sent. Password and codeword resets send nothing. **Forgot your codeword?** is not shown to visitors. Bookings cannot be switched on. The contact form (`contact-form` code hook) is not offered, and one already placed shows nothing.
- **What leaves your site:** each email, with the recipient's address, goes to Resend to be delivered.
  :::

The steps for Resend's own console are inside StoryKeep, under **Set up Resend**. This page does not repeat them.

## Connect Resend

1. As the main admin, go to **Advanced** (`/storykeep/advanced`).
2. Under **API Integrations**, find **Resend (Transactional Email)** and turn on **Set up Resend**.
3. Fill in:
   - **API Key**: your Resend key.
   - **From Email** (`ADMIN_EMAIL`): the address emails come from. Admin alerts are also sent to this address.
   - **From Name** (`ADMIN_EMAIL_NAME`): the name emails come from.
4. Click **Save**.

Resend counts as connected only when all three are set.

Reset emails carry a link built only on your site's own address. On an install with no registered domain, that address is **Site URL** in Branding. If no address is known, no reset email is sent.

## The emails your site sends

Tract Stack sends transactional email only: one email in answer to one event.

| Email (title in StoryKeep)   | Sent to                    | When                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Booking Confirmed**        | the visitor                | An in-person booking is confirmed.                                                                                                                                                                                                                                                                                                                                            |
| **Booking Remote Confirmed** | the visitor                | A remote booking is confirmed. Includes the Google Meet link.                                                                                                                                                                                                                                                                                                                 |
| **Booking Cancelled**        | the visitor                | A booking is cancelled, in StoryKeep or by a refund or cancellation in Shopify.                                                                                                                                                                                                                                                                                               |
| **Orphaned Payment**         | the admin                  | An order was paid after its booking hold expired.                                                                                                                                                                                                                                                                                                                             |
| **Payment Needs Review**     | the admin                  | A paid order did not confirm its booking.                                                                                                                                                                                                                                                                                                                                     |
| **Shopify Webhook Failed**   | the admin                  | A Shopify webhook failed for the last time.                                                                                                                                                                                                                                                                                                                                   |
| **Admin Password Reset**     | a staff member             | They used **Forgot password?** on the StoryKeep sign-in page. The link lasts 60 minutes.                                                                                                                                                                                                                                                                                      |
| **Lead Codeword Reset**      | a visitor                  | They used **Forgot your codeword?**. The link lasts 60 minutes.                                                                                                                                                                                                                                                                                                               |
| **Contact Message**          | the admin (**From Email**) | A visitor sent the contact form (`contact-form` code hook, new in Tract Stack 4). The visitor's address is in the body; there is no Reply-To. The message is not stored on the site, and one whose email fails after the retries is lost. Limit: 5 messages per hour from one visitor address. See [A contact form](/guides/pages/lists-search-and-featured/#a-contact-form). |
| **Mailing List Welcome**     | a new subscriber           | They joined by the `mailing-list` block. It says they are on the list, and has a button to leave it. At most one a day to an address. New in 2.19.0.                                                                                                                                                                                                                          |

:::caution[Not yet]
Tract Stack sends no newsletters, no reminders and no email sequences. Download your list and use a service made for them.
:::

## How sending works

- Every email is first stored in your site's own database, in an outbox.
- The server sends it at once, and checks the outbox again every 60 seconds.
- An email is tried up to 5 times; the waits between tries are 1, 5, 30 and 120 minutes. Each try sends Resend the same idempotency key, the email's id in the outbox.
- A send fails at once, with no retry, when its template is missing or Resend is not connected.
- Sent and failed emails are removed from the outbox after 14 days.
- Booking and paid-order emails are stored in the same step as the change they report. If the change is saved, its email is queued.

:::caution[Not yet]

- Emails have an HTML part only. There is no plain-text part and no Reply-To address.
- Every email footer says "Powered by TractStack", and the email's page title is "Email from TractStack". StoryKeep has no setting to change them.
  :::

## Edit an email

1. Go to `/storykeep/bookings` or `/storykeep/shopify` and open the **Emails** tab. The Bookings area lists the booking emails and the system emails. The Store area lists the payment alerts and the system emails.
2. Click **Edit** beside an email.
3. Change the **Subject Line**.
4. Add blocks with **+ Text**, **+ Button** and **+ Divider**. Click a block to change it: move it, delete it, set its alignment, colour or bold.
5. Click **Preview**. Choose the **Mock Data** and click **Generate Preview** to see the email with sample values.
6. Click **Save Template**.

Text in double braces, such as `{{.LeadName}}`, is filled in when the email is sent. Keep these as they are. The list of values for each email is in [Email templates](/reference/email-templates/).

Your saved version replaces the shipped one for this site only. Values are made safe before they go into the email, and links are built on your own site address. An image cannot use a value in braces; such a template is refused with "An image cannot use a variable...".

Editors as well as admins can save templates.

:::caution[Not yet]

- The email editor is only in the Bookings and Store areas. A site with neither Store nor Bookings on cannot edit its password and codeword reset emails.
- There is no "reset to default". To go back, edit the email by hand.
  :::

## Check it worked

1. On `/storykeep/login`, click **Forgot password?** and enter a staff email.
2. The **Admin Password Reset** email arrives from your **From Name** and **From Email**.

## Related

- [Email templates](/reference/email-templates/)
- [Site settings](/reference/site-settings/)
- [Limits](/reference/limits/)
- [Turn features on and connect services](/guides/site/features-and-services/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
