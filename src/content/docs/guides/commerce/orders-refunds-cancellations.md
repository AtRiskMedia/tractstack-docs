---
title: Handle orders, refunds and cancellations
description: What do I do when an order or a booking changes after payment?
type: how-to
reader: site owner
sources:
  [
    C-COMMERCE-08,
    C-COMMERCE-09,
    C-COMMERCE-10,
    C-COMMERCE-17,
    C-COMMERCE-18,
    C-COMMERCE-19,
    C-COMMERCE-22,
  ]
needs:
  [Shopify, Store switched on, Resend for the alert emails, all install modes]
checked: 2026-12-13, branch four
---

**For:** site owners who take payments through Shopify, with or without bookings.
**Needs:** Store switched on, with all five Shopify webhooks set up. See [Connect Shopify and import products](/guides/commerce/connect-shopify/).

Refunds and order cancellations are made in Shopify. Your site learns about them from Shopify's webhooks and updates itself. A booking cancelled in StoryKeep does not change anything in Shopify.

## Refund an order in Shopify

1. Refund the order in the Shopify admin.
2. Shopify sends the Refund Create webhook. Your site adds each refund once.
3. The sale changes to `PARTIALLY_REFUNDED` or `REFUNDED` in the **Sales** tab of `/storykeep/shopify`.
4. A full refund also cancels the booking that the order confirmed. A partial refund leaves the booking as it is.

## Cancel an order in Shopify

1. Cancel the order in the Shopify admin.
2. Shopify sends the Order Cancellation webhook.
3. The sale changes to `CANCELLED`, and the booking that the order confirmed is cancelled.

A cancellation for an order that was never paid is ignored.

When a booking is cancelled from Shopify, the visitor gets the **Booking Cancelled** email, and the event is deleted from your Google Calendar.

## Cancel a booking in StoryKeep

1. Go to `/storykeep/bookings` and open the **Bookings** tab.
2. Find the booking and click the red cross beside it. The button has no text label.
3. The confirm question appears. For a paid booking it reads: "Are you sure you want to cancel this booking? This does not refund Shopify order ...; refund it in Shopify."
4. Confirm. The booking is cancelled. The visitor gets the **Booking Cancelled** email, and the event is deleted from your Google Calendar.
5. For a paid booking, refund the order in Shopify yourself.

Editors as well as admins can cancel bookings.

:::caution[Not yet]
Cancelling a booking in StoryKeep does not refund the Shopify order. You must refund it in Shopify. There is no reschedule action.
:::

## The three alert emails

When a payment or a webhook needs a person, the server emails the admin address (**From Email**, `ADMIN_EMAIL`). Each email names the Shopify order by its numeric id, not by the order name the buyer sees.

| Email                      | When it is sent                                                                                                                                                                                                       | What it asks of you (from the email)                                                                                    |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Orphaned Payment**       | An order was paid for a booking whose hold had already expired.                                                                                                                                                       | "Please check the Shopify admin dashboard to issue a refund or manually reschedule the customer."                       |
| **Payment Needs Review**   | A paid order did not confirm its booking. The email gives the reason: the order did not cover the booked services, or the booking was already cancelled, or another order already confirmed it. The sale is recorded. | "Please check the order in the Shopify admin and the booking in StoryKeep, then refund or rebook the customer."         |
| **Shopify Webhook Failed** | A webhook failed for the last time: after 5 tries, or at once when its body could not be read. The email gives the topic, the webhook id and the last error.                                                          | "Please check this order or product in the Shopify admin and update the sale, booking or product in StoryKeep by hand." |

A paid order sends at most one alert, even when Shopify delivers its webhook twice.

In **Sales**, a paid order that carries appointment details but is linked to no booking has the tag `orphan`.

:::caution[Not yet]

- StoryKeep has no reschedule action and no way to create a booking for someone.
- The alerts need Resend connected. See [Send and edit email](/guides/commerce/email/).
  :::

## Check it worked

1. Make a test order for a paid service and pay it.
2. Refund it in full in Shopify.
3. In **Sales**, the order shows `REFUNDED`. In **Bookings**, the booking shows Cancelled.

## Related

- [Email templates](/reference/email-templates/)
- [Limits](/reference/limits/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
- [Take bookings](/guides/commerce/bookings/)
