---
title: Take bookings
description: How do visitors book my time, and pay for it when the service is paid?
type: how-to
reader: site owner
sources:
  [
    C-COMMERCE-01,
    C-COMMERCE-05,
    C-COMMERCE-06,
    C-COMMERCE-09,
    C-COMMERCE-07,
    C-COMMERCE-13,
    C-COMMERCE-14,
    C-COMMERCE-15,
    C-COMMERCE-16,
    C-COMMERCE-17,
    C-COMMERCE-18,
    C-COMMERCE-19,
    C-COMMERCE-20,
    C-TENANCY-10,
    C-TENANCY-11,
  ]
needs:
  [
    Google OAuth client and calendar,
    Resend,
    a booking time zone,
    Shopify for paid services,
    all install modes,
  ]
checked: 2026-12-13, branch four
---

**For:** site owners who sell their time: calls, lessons, appointments.
**Needs:** a Google account with a calendar, a Resend account, and an admin account in StoryKeep. Paid services also need Store. See [Connect Shopify and import products](/guides/commerce/connect-shopify/).

:::note[Needs: Google Calendar and Resend]

- **Google:** your own Google OAuth client (a client id and a client secret) and the id of the calendar to use. Tract Stack asks Google for two scopes: `calendar.events` and `calendar.readonly`.
- **Resend:** an API key, a From email address and a From name. See [Send and edit email](/guides/commerce/email/).
- **A booking time zone.**
- **Who enters the keys:** the main admin. Any admin can change the **Google Calendar ID**.
- **Switch:** **Bookings** in the **Capabilities** panel.
- **While these are not connected:** Bookings stays off. The service list shows nothing and the Bookings area of StoryKeep is closed.
- **What leaves your site:** Tract Stack reads your calendar's busy times from Google. For each confirmed booking it writes an event to your calendar. The event title holds the service and the visitor's name. The event description holds the time, the format, the services, the visitor's contact details, and the order and booking references. Booking emails go through Resend to the visitor's address.
  :::

The steps for Google's and Resend's own consoles are inside StoryKeep, under **Set up a Google OAuth client**, **Set up Google Calendar + Meet** and **Set up Resend**. This page does not repeat them.

## Connect Google and Resend

1. As the main admin, go to **Advanced** (`/storykeep/advanced`).
2. Under **API Integrations**, turn on **Set up Resend** in **Resend (Transactional Email)**. Fill in **API Key**, **From Email** and **From Name**. Click **Save**.
3. Turn on **Set up a Google OAuth client** in **Google (OAuth client)**. Enter the client id and secret from your Google OAuth client.
4. Turn on **Set up Google Calendar + Meet** in **Google Calendar + Meet (Bookings)**. Fill in **Google Calendar ID**. Click **Save**.
5. Click **Connect Google**. Google asks you to agree. You come back to `/storykeep/advanced?google=connected`.

:::caution[Not yet]

- The sign-in state is kept in the server's memory. If the server restarts while you are on Google's screen, that sign-in fails.
- **Disconnect** clears the stored Google tokens on your site. It does not revoke them at Google.
  :::

## Switch Bookings on

1. In the **Capabilities** panel, turn on **Enable** for **Bookings**.
2. If no time zone or no opening hours are stored, **When can people book you?** opens. Pick your zone, set the days and hours you are open (it starts at Monday to Friday, 09:00 to 17:00) and click **Enable Bookings**. Hours are asked for since 2.18.0. A site that was switched on without them stays on, and the panel says "No opening hours: nobody can book." with **Set opening hours**.
3. If Google Calendar or Resend is not fully connected, the switch is refused and the missing parts are listed.

## Define your services

1. Go to the Bookings area (`/storykeep/bookings`). Admins and editors can use it.
2. Open the **Services** tab and click **Create Service**.
3. Fill in the fields:

| Field                  | What it does                                                      |
| ---------------------- | ----------------------------------------------------------------- |
| `bookingLengthMinutes` | Length of the appointment, from 15 to 120 minutes. Starts at 15.  |
| `allowRemote`          | The visitor can choose a remote appointment.                      |
| `remoteOnly`           | The appointment is always remote.                                 |
| `group`                | A label to show this service in one service list and not another. |

4. Save.

A service made this way is free. Visitors confirm it without paying.

### Paid services

A paid service is linked to a Shopify product. Import it from the Store area with **Service (Bookable)**, which creates the linked product as well. A service that a product includes is also paid. See [Connect Shopify and import products](/guides/commerce/connect-shopify/).

While Store is off, the **Services** and **Bookings** tabs show "To take payment for bookings, enable Store. Store needs Shopify." Paid services are hidden from visitors until Store is on.

## Set the weekly schedule

1. As an admin, open the **Schedule** tab. Editors do not see it.
2. Set:
   - **Timezone**: the time zone of your hours. All times are shown to visitors in this zone.
   - **Buffer Gap (Minutes)**: free time kept after a booking.
   - **Max Duration (Minutes)**: the longest total time one cart may book. `0` means no limit. A schedule never saved starts at 180.
   - **Allow Remote Booking** and **Remote Only**: the remote rules for the whole site.
   - **Weekly Business Hours**: opening and closing time for each weekday.
   - **Blackout Dates**: click **Add Blackout** for each period you are away.
3. Click **Save Schedule**.

:::caution[Not yet]

- There is one schedule per site. There are no separate calendars per service or per staff member.
- Every booking blocks the whole site's calendar for its time.
- **Buffer Gap** is kept only after a new booking. A new booking can start at the minute an earlier booking, blackout or busy time ends.
  :::

## Place the service list

The service list is a ready-made block (**Ready-made Block**), placed as a pane, a section of a page.

1. Open the page in the editor. Add a section and choose **Ready-made Block**.
2. Pick `service-list`. It is offered only while Bookings is on.
3. Under **Options**, set `group` to show only one group of services, `title` for a heading, and `bgColor` for the background.
4. Save the page.

The list shows each service with its length in minutes and a switch to add it to the cart. A service already in the cart shows **In Cart**. Services that a product includes are not listed; the product adds them.

:::caution[Not yet]
The service list shows no price.
:::

## How a visitor books

1. The visitor adds services to the cart. The cart refuses a service that would take the total past **Max Duration**. It refuses a mix of remote-only and in-person-only services.
2. At checkout, after signing in or creating a profile, the visitor sees **Select an Appointment**.
3. The calendar shows open times for the next 30 days, on a 15-minute grid. Neither can be changed. Your Google Calendar busy times, other bookings and blackout dates are already removed. When the visitor's own time zone differs, their local time is shown beside yours.
4. The visitor picks a time and, where the services allow it, an **Appointment Mode**. The server holds that time for them.
5. The visitor confirms:
   - **Free services:** **Complete Booking**. The booking is confirmed at once. The visitor sees "Confirmed! Confirmation sent to ..." with their email address.
   - **Paid services:** **Complete Payment**. The visitor pays on Shopify's checkout page and sees "Your appointment time is held while you complete checkout." The booking is confirmed only when Shopify reports the order paid, and only if the order's lines cover every booked service.

How long a time is held:

- Until the visitor goes to payment: 50 minutes from when the hold was made. The operator can change this with `BOOKING_HOLD_TIMEOUT_MINUTES`. See [Server settings](/reference/server-settings/).
- Once the visitor has gone to Shopify's checkout: 24 hours from when the hold was made, not from when checkout began. This cannot be changed.

When a hold runs out, the time is free again. A payment that arrives after that sends the admin the **Orphaned Payment** email. See [Handle orders, refunds and cancellations](/guides/commerce/orders-refunds-cancellations/).

Two visitors cannot both take the same time, even on a server running several processes.

Messages a visitor may see:

| Message                                                    | When                                   |
| ---------------------------------------------------------- | -------------------------------------- |
| "This time is no longer available."                        | Someone else took the time first.      |
| "This service is not available right now."                 | Its Shopify product was withdrawn.     |
| "Appointments start on the quarter hour."                  | The time is not on the 15-minute grid. |
| "This time is outside business hours."                     | The time is outside your weekly hours. |
| "This time is no longer held. Please choose a time again." | The hold ran out before payment.       |
| "Appointment times can't be shown right now."              | Google Calendar could not be read.     |
| "We are currently fully booked for the next 30 days!"      | No open time in the next 30 days.      |

## What happens after a booking is confirmed

- An event is added to your Google Calendar. A remote booking gets a Google Meet link.
- The visitor gets the **Booking Confirmed** email. For a remote booking they get **Booking Remote Confirmed**, with a **Join link** and a **Join Meeting** button. Tract Stack waits up to 60 seconds for the Meet link before sending it.
- When a booking is cancelled, the event is deleted and the visitor gets **Booking Cancelled**.

:::caution[Not yet]

- The visitor is not added to the calendar event. They get no calendar invite, only the email.
- No reminder email is sent before the appointment.
- There is no limit on how many times one visitor can hold. A script with a visitor profile can keep times blocked.
  :::

## See and manage bookings

1. In `/storykeep/bookings`, open **Bookings**. Filter by **All Statuses**, **Confirmed**, **Pending**, **In checkout** or **Cancelled**.
2. **Dashboard** shows "Booking Funnel": bookings confirmed this week, month and year, pending and confirmed in the last 24 hours, and a conversion figure.

To cancel a booking, see [Handle orders, refunds and cancellations](/guides/commerce/orders-refunds-cancellations/).

:::caution[Not yet]
You cannot reschedule a booking, and you cannot create a booking for someone in StoryKeep.
:::

## Check it worked

1. Create a free service and place the service list on a page.
2. As a visitor in a private window, add the service and go through checkout.
3. **Confirmed!** appears. The booking shows as Confirmed in **Bookings**, the event is in your Google Calendar, and the confirmation email arrives.

## Related

- [Code hooks](/reference/code-hooks/)
- [Email templates](/reference/email-templates/)
- [Server settings](/reference/server-settings/)
- [Limits](/reference/limits/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
