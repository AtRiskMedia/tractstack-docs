---
title: Cookies and browser storage
description: What a Tract Stack site puts in a visitor's browser, and which outside requests a page makes.
type: reference
reader: site owner writing a privacy notice, developer
sources:
  [
    C-SESSION-01,
    C-SESSION-03,
    C-ANALYTICS-17,
    C-ANALYTICS-19,
    C-WEBPRESS-10,
    C-VIDEO-12,
    C-VIDEO-17,
    C-ADAPT-08,
    C-SESSION-04,
    C-SESSION-10,
    C-AI-14,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists every cookie, `localStorage` key and `sessionStorage` key a site sets, and the requests a page makes to other hosts. It states what is stored and for how long. Whether your site needs a notice is your decision.

The site records visits, reading time, clicks and answers for every visitor, sets two first-party cookies on the first page view, and keeps the records of what they do until you remove them from the database. The **Remember me in this browser** switch changes how long the cookies last. It does not stop or delete what the server stores.

## Visitor cookies

| Name                     | Purpose                                                 | Lifetime                                                   | Flags                                                                 | Set when                         |
| ------------------------ | ------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------- |
| `tractstack_session_id`  | The visitor's session id                                | 24 hours; 365 days with **Remember me in this browser** on | SameSite Lax; readable by script (not HttpOnly); Secure in production | The first public page view       |
| `tractstack_fingerprint` | The visitor id (a random id, not device fingerprinting) | 24 hours; 365 days with **Remember me in this browser** on | SameSite Lax; readable by script (not HttpOnly); Secure in production | The first public page view       |
| `tractstack_profile`     | A flag that the visitor has a profile                   | 24 hours                                                   |                                                                       | A profile is created or unlocked |
| `sandbox_sid`            | Finds a visitor's draft in the sandbox again            | 7 days from the last visit to `/sandbox`                   | SameSite Lax; HttpOnly; Secure on https                               | A visit to `/sandbox`            |

## Staff cookies

| Name                     | Purpose             | Lifetime | Flags    |
| ------------------------ | ------------------- | -------- | -------- |
| `admin_auth_<tenantId>`  | An admin's sign-in  | 24 hours | HttpOnly |
| `editor_auth_<tenantId>` | An editor's sign-in | 24 hours | HttpOnly |

The staff cookie is marked Secure only when the Go server itself serves TLS.

## localStorage: session and answers

| Key                           | Holds                                                                         |
| ----------------------------- | ----------------------------------------------------------------------------- |
| `tractstack_session_id`       | The session id. Written for every visitor, whatever the switch says           |
| `tractstack_consent`          | `1` when **Remember me in this browser** is on. Removed when it is turned off |
| `tractstack_remember_asked`   | That the bar asked once whether to remember them. New in 2.19.0               |
| `tractstack_sections_changed` | Sections changed by the visitor's answers                                     |
| `tractstack_entered_tracked`  | That the "entered" event was already sent                                     |

## localStorage: profile

| Key                                  | Holds                                   |
| ------------------------------------ | --------------------------------------- |
| `tractstack_encrypted_email`         | The profile email, encrypted            |
| `tractstack_encrypted_code`          | The profile codeword, encrypted         |
| `tractstack_profile_token`           | The profile token                       |
| `tractstack_has_profile`             | That a profile exists                   |
| `tractstack_unlocked_profile`        | That the profile is unlocked            |
| `tractstack_show_unlock`             | Whether to show **Unlock your profile** |
| `tractstack_last_email`              | The last email typed                    |
| `tractstack_profile_firstname`       | First name                              |
| `tractstack_profile_contact_persona` | The contact choice                      |
| `tractstack_profile_email`           | Email                                   |
| `tractstack_profile_short_bio`       | Short bio                               |

## localStorage: store and bookings

Set only when Store or Bookings is on and the visitor uses the cart.

| Key                                    | Holds                                  |
| -------------------------------------- | -------------------------------------- |
| `tractstack_commerce_queue`            | Cart actions waiting to be sent        |
| `tractstack_commerce_cart`             | The cart                               |
| `tractstack_commerce_queue_state`      | The state of the queue                 |
| `tractstack_commerce_cart_state`       | The state of the cart                  |
| `tractstack_commerce_trace_id`         | The checkout's trace id                |
| `tractstack_commerce_hold_secret`      | The secret for a held appointment time |
| `tractstack_commerce_appointment_mode` | In person or remote                    |
| `tractstack_commerce_customer`         | Customer details for checkout          |

## sessionStorage

| Key                        | Holds                                                     |
| -------------------------- | --------------------------------------------------------- |
| `tractstack:inSiteFrom`    | The page the visitor came from inside the site            |
| `tractstack_remember_open` | That the bar's question is still unanswered in this visit |
| `sandbox-hinted`           | That the sandbox editor showed its hint                   |

## What turning off "Remember me in this browser" clears

The switch is at `/storykeep/profile` (the lightning-bolt link in the header, "You and this site"). Turning it off removes, in this browser only:

- every `tractstack_*` profile key, `tractstack_consent` included;
- the session and visitor id keys and cookies;
- the cart and booking keys.

The page then reloads. Nothing on the server is deleted.

Creating a profile or signing in to one turns the switch on.

## Requests to other hosts

| Host                       | When                                                                                            | What it is                                    |
| -------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `cdn.jsdelivr.net`         | Every page                                                                                      | The Bootstrap Icons stylesheet and its fonts  |
| `www.googletagmanager.com` | Every page that uses the site layout, when **Google Analytics Tag** (`GTAG`) is set in Branding | The Google tag. It loads with no consent step |
| Bunny Stream               | A page with a Bunny Video pane, when the page loads                                             | The Bunny player frame (`loading="lazy"`)     |
| `youtube-nocookie.com`     | Only when the visitor clicks a YouTube thumbnail                                                | The YouTube player                            |

The site's fonts, Inter or those you choose, are served from the site itself.

## What the server keeps

The cookies above are not the only record. For every session, the server writes a visitor row (`fingerprints`) and a visit row (`visits`). Clicks, reading time and answers are stored in `actions` and `heldbeliefs`. No job deletes these rows. The only delete is of the `heldbeliefs` rows of a belief that is deleted in StoryKeep. No delete is per visitor. See [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/).

## Related

- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)
- [Add a Google Analytics tag](/guides/site/google-analytics/)
- [Database tables](/reference/database-tables/)
- [Events](/reference/events/)
