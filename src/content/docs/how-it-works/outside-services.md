---
title: Outside services and what happens when they fail
description: What in Tract Stack depends on a service you do not control, and what happens when that service is down?
type: explanation
reader: site owner, operator
sources:
  [
    C-COMMERCE-23,
    C-TENANCY-10,
    C-TENANCY-11,
    C-AI-17,
    C-MODEL-16,
    C-COMMERCE-01,
    C-COMMERCE-02,
    C-COMMERCE-07,
    C-COMMERCE-08,
    C-COMMERCE-09,
    C-COMMERCE-10,
    C-COMMERCE-12,
    C-COMMERCE-14,
    C-COMMERCE-15,
    C-COMMERCE-16,
    C-COMMERCE-17,
    C-COMMERCE-18,
    C-COMMERCE-20,
    C-COMMERCE-22,
    C-VIDEO-02,
    C-VIDEO-04,
    C-VIDEO-05,
    C-VIDEO-13,
    C-VIDEO-14,
    C-VIDEO-15,
    C-VIDEO-16,
    C-EXTEND-07,
    C-SESSION-08,
    C-STORYKEEP-15,
    "01 What is unusual items 8 to 10",
    "01 Contradiction 3",
  ]
needs: nothing to read this page; each feature needs its own service
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners and operators. **Needs:** nothing to read this page.

## The idea

Tract Stack works with six outside services. Each one powers a named part of the product. A feature that needs a service is switched on only while that service is connected. Work that depends on a service is written to your database first and then carried out by a background worker, which retries on failure. When retries run out, a person is emailed.

## The six services

| Service                       | What it is for                                                                                                                                    | Turns on                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| AssemblyAI                    | Video transcription, and every AI call (through AssemblyAI's model gateway) when the site has no Claude key                                       | Transcription, and the AI cards in the editor when there is no Claude key |
| Claude, OpenAI, Google Gemini | Every AI call that writes a design or copy, when it is the service the owner chose                                                                | The AI cards in the editor, unless another text service has a key         |
| Bunny Stream                  | Video hosting and the video player                                                                                                                | **Video**                                                                 |
| Shopify                       | Products, and payment on Shopify's checkout page                                                                                                  | **Store**                                                                 |
| Google (Calendar and Meet)    | Open times checked against your calendar; booked events; Meet links                                                                               | **Bookings**, with Resend                                                 |
| Resend                        | Every email the site sends                                                                                                                        | **Bookings**, with Google; also password and codeword resets              |
| YouTube                       | Your channel's videos, playlists and live broadcasts, read-only. A separate API key lets the start screen and the sandbox read any public channel | **YouTube**                                                               |

Two others are asked only when an admin does something: **Fontsource**, when a font is searched for or added in Branding, and **a website you name**, when a first draft is made from it.

The keys are stored per site and never shown back. Only the main admin can change them. They are stored in plain text in the site's config file, which only the server's user can read. Each service has a **Set up ...** guide inside **Advanced** > **API Integrations** with the numbered steps for that service.

## Features switch on only while their services are connected

The **Capabilities** panel in **Advanced** holds four switches: **Store**, **Bookings**, **Video** and **YouTube**.

- **Store** needs Shopify.
- **Bookings** needs Google Calendar, Resend, and a booking time zone.
- **Video** needs Bunny Stream.
- **YouTube** needs YouTube.

Switching a feature on is refused while a service it needs is missing, and the missing services are listed. If a service is disconnected later, the switch stays stored but the feature reads as off until the service returns. While a feature is off, its routes, webhooks, workers and page blocks are closed. Resend counts as connected only once the sender email and sender name are also set.

AssemblyAI and Claude have no switch. With neither key, the editor hides the AI design cards. Without the AssemblyAI key, transcription is refused. A call that fails on Claude is not tried again on AssemblyAI.

## Webhooks are stored first, then worked through

A webhook is a message a service sends to your site when something happens, such as a paid order.

1. Shopify sends a message to your site.
2. The site checks the message's signature. A message that fails the check is refused.
3. The site stores the message once and answers at once. A message delivered twice is stored once.
4. A worker picks it up straight away, and checks for waiting messages every 60 seconds.
5. If handling fails, the worker tries again after 1, 5, 30 and 120 minutes: five tries in all.
6. If the last try fails, the admin is emailed (**Shopify Webhook Failed**).
7. Handled and failed messages are deleted after 7 days.

Messages from Bunny Stream and AssemblyAI do not drive the work directly. They are recorded and wake the video job. For each Bunny Stream step, the job asks Bunny Stream for the video's current state itself.

## Outgoing email waits in an outbox

1. When the site needs to send an email, it writes it to the site's outbox table. A booking email is written in the same database step as the booking change it reports.
2. A worker sends waiting emails straight away, and checks every 60 seconds.
3. Each email carries an id that Resend uses to drop a second copy.
4. A failed send is tried again after 1, 5, 30 and 120 minutes: five tries in all.
5. Sent and failed emails are deleted from the outbox after 14 days.

## A booking hold and the two payment paths

1. A visitor picks a time. The site offers only times inside your weekly hours that are free in your Google Calendar.
2. The server holds that time for the visitor and gives the browser a one-time secret. Two server processes cannot both take the same time.
3. The server, not the browser, decides whether the booking is free or paid.
4. **Free:** the visitor clicks **Complete Booking** and the booking is confirmed at once.
5. **Paid:** the visitor pays on Shopify's checkout. The booking is confirmed only when Shopify reports a paid order whose lines cover the booked services. If they do not, the admin is emailed (**Payment Needs Review**). A payment for a hold that has already expired also emails the admin (**Orphaned Payment**).
6. A confirmed booking is added to your Google Calendar, with a Meet link for a remote appointment, and the visitor gets an email.

A hold that is not taken to checkout expires after 50 minutes. A hold sent to checkout expires 24 hours after the hold was made. A sweep removes expired holds every 5 minutes. The calendar event has a fixed id, so a retry cannot create it twice. A 5-minute sweep finishes calendar work that a restart interrupted.

## The transcription pipeline can be replayed

1. You upload a video. The file goes from your browser straight to Bunny Stream. It never passes through your server.
2. A job row in your database follows the video: uploading, encoding, probing, submitting, transcribing, fetching, done.
3. A worker moves each job on every 60 seconds. Messages from Bunny Stream and AssemblyAI only wake the job early.
4. A temporary failure waits 60 seconds, then twice as long each time, up to 30 minutes between tries. After 8 failed tries the job stops with a plain message that says what to do.
5. After a server restart, every waiting job is tried again at once.

If AssemblyAI already holds a transcript of a video, **Recover transcripts** brings it back without paying to transcribe again. **Transcribe** checks for one first.

## Products and channels stay in step

- **Shopify.** A changed product is updated on your site. A product Shopify withdraws is hidden, not deleted. A full check runs every 48 hours. It hides nothing when the store returns no products at all, or when more than two and more than half of your tracked products vanish in one check.
- **YouTube.** Imported videos and playlists are read again every 6 hours. When YouTube announces a new upload, it can be imported at once. That needs a server reachable from the internet. Live broadcasts are checked once a minute when tracking is on.

## When a person is emailed

To the admin (the site's sender address):

- **Orphaned Payment:** a payment arrived for a hold that had expired.
- **Payment Needs Review:** an order did not cover its booking, or the booking was already cancelled or confirmed.
- **Shopify Webhook Failed:** a Shopify message failed five times.

To the visitor: booking confirmation and cancellation, and codeword reset links.

To a staff member: password reset links.

A reset link is sent only when the site has a registered address of its own. Without one, nothing is sent.

## What leaves your site

- Video files go from the browser to Bunny Stream.
- Video audio is fetched by AssemblyAI from Bunny Stream for transcription.
- AI briefs, prompts and the transcript words a recipe needs go to Claude when the site has a Claude key, and to AssemblyAI's gateway when it does not.
- On save, the text of panes that still have system names goes to the same service to name them.
- Checkout sends the cart to Shopify.
- Booking details go into your Google Calendar event.
- Every email goes through Resend.

## Limits of this design

- Shopify's checkout is the only way to take payment.
- While **Store** is off, Shopify messages are answered and not recorded, and messages already stored wait unhandled. An order paid in that time never becomes a sale on your site.
- Cancelling a booking in StoryKeep does not refund the Shopify order.
- There are no booking reminders and no rescheduling. The visitor is not added to the calendar event, so they get an email, not a calendar invite.
- **Disconnect** for Google Calendar clears the site's tokens but does not revoke them at Google.
- If the server restarts while you are connecting Google, the connection fails and you start again.
- Email is sent as HTML only, with no plain-text part and no Reply-To.
- Resend's own rate limit is handled only by the retry waits.
- There is no cap on holds per visitor.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Connected modules: `shopify`, `calendar`, `resend`, `bunny`, `aai`, `youtube`. Feature switches: `ENABLE_STORE`, `ENABLE_BOOKINGS`, `ENABLE_VIDEO`, `ENABLE_YOUTUBE`; `GET`/`PUT /api/v1/config/features`.
- Webhooks: `POST /api/v1/hooks/shopify?tenantId=`, `/api/v1/hooks/bunny?tenantId=`, `/api/v1/hooks/aai?tenantId=`, `/api/v1/hooks/youtube?tenantId=`. Shopify table: `shopify_webhooks`.
- Outbox table: `email_outbox`. Sender: brand `ADMIN_EMAIL`, `ADMIN_EMAIL_NAME`.
- Holds: `POST /api/v1/bookings/hold`, `BOOKING_HOLD_TIMEOUT_MINUTES` (50). Shopify sync: `SHOPIFY_RECONCILE_INTERVAL_HOURS` (48).
  :::

## Related

- [Turn features on and connect services](/guides/site/features-and-services/)
- [Server settings](/reference/server-settings/)
- [Take bookings](/guides/commerce/bookings/)
- [Upload and transcribe a video](/guides/video/upload-and-transcribe/)
