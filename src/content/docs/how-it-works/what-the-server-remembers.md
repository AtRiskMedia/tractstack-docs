---
title: What the server remembers about a visitor
description: What does a Tract Stack site store about its visitors, where, and for how long?
type: explanation
reader: site owner, buyer, anyone writing a privacy notice
sources:
  [
    C-SESSION-01,
    C-SESSION-02,
    C-SESSION-03,
    C-SESSION-04,
    C-SESSION-05,
    C-SESSION-06,
    C-SESSION-07,
    C-SESSION-09,
    C-SESSION-17,
    C-ADAPT-02,
    C-ADAPT-08,
    C-ADAPT-13,
    C-ANALYTICS-01,
    C-ANALYTICS-02,
    C-ANALYTICS-03,
    C-ANALYTICS-04,
    C-ANALYTICS-13,
    C-ANALYTICS-16,
    C-ANALYTICS-17,
    C-ANALYTICS-19,
    C-WEBPRESS-10,
    C-VIDEO-12,
    C-VIDEO-17,
    C-TENANCY-03,
    C-TENANCY-04,
    C-RENDER-05,
    "02 Privacy table",
    "SESSION Defaults",
    "SESSION For the docs",
  ]
needs: nothing; applies to every install mode
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners, buyers, and anyone writing a privacy notice for a Tract Stack site. **Needs:** nothing.

This page states what the code stores. It makes no legal claim in either direction. Whether your site needs a cookie notice or a consent step is your decision.

## The idea

The first time someone opens a page, the server gives them a session and a random visitor id. They do not sign up for this. From then on, the site records what that visitor does on its pages and every answer they give, in the site's own database. The visitor's browser holds two cookies that point back to those records. The records stay until you remove them from the database.

The code calls the visitor id a "fingerprint". It is a random id made by the server. It is not device fingerprinting: nothing is read from the visitor's device to make it.

## How it works: the first page view

1. A visitor opens a page.
2. The site asks its server for a new session.
3. The server makes a random session id and a random visitor id.
4. The browser stores two cookies, `tractstack_session_id` and `tractstack_fingerprint`. They last 24 hours.
5. When the page reports its first event, the server writes one visitor row and one visit row to the database.

There is no consent step before this. **Changed in 2.19.0:** a crawler that runs no script sends no event, so it leaves no rows. Before, every request with no cookies made two.

## The cookies

| Cookie                   | What it holds                         | How long                                                   |
| ------------------------ | ------------------------------------- | ---------------------------------------------------------- |
| `tractstack_session_id`  | The session id                        | 24 hours; 365 days with **Remember me in this browser** on |
| `tractstack_fingerprint` | The visitor id, signed by the site    | 24 hours; 365 days with **Remember me in this browser** on |
| `tractstack_profile`     | A flag that the visitor has a profile | 24 hours                                                   |

These cookies are set by the site itself, on its own domain. Tract Stack sets no third-party cookie. Page scripts can read these cookies (they are not HttpOnly). They are sent only to the same site (SameSite Lax) and only over HTTPS in production.

The browser also keeps some values in local storage, such as the **Remember me in this browser** setting and, for visitors with a profile, their name and email. The full list is in [Cookies and browser storage](/reference/cookies-and-storage/).

## What is written to the site's database

For every visitor, whatever they chose:

- **Visits.** One row per visit, with the campaign it came by. For someone who followed a link from another website, that is the website's host name, such as `example.org`; the page they were on is not kept. A site keeps 200 such names at most.
- **The visitor row.** One row per visitor id.
- **Page events.** Each page view, and the first entry to the site from that browser.
- **Pane events.** How long each pane (a section of a page) was on screen, once it passes 7 seconds. 7 seconds counts as glossed, 42 seconds as read. The duration is stored.
- **Clicks.** Clicks on buttons and links that carry an action, impression clicks, and plays started from the YouTube blocks.
- **Answers.** Every change to an answer, as one more row in a history. A repeated identical answer adds no row.

## What "Remember me in this browser" changes

A visitor reaches this switch from the lightning-bolt link in the site header, which opens **You and this site** (`/storykeep/profile`). The bar that asks "May we remember you for your next visit?" does the same as turning it on.

- **On:** the two cookies last 365 days instead of 24 hours. A visitor who returns within that time is recognised and gets their earlier answers back.
- **Off:** the browser deletes its own copy: the cookies, the profile values in local storage, and the cart. Then the page reloads.

What it does not change:

- It does not change what the server records. Visits, events and answers are written with the switch on or off.
- Turning it off does not delete anything on the server.
- Creating a profile or signing in turns it on, without the visitor touching the switch.

## What a profile adds

A visitor can create a profile from **You and this site**, or during a booking checkout. The profile is a lead in your database. It holds:

- first name, email and an optional short bio;
- a codeword (the visitor's password), which the server stores only as a one-way hash;
- a contact preference: **Major Updates Only**, **All Updates**, **DMs open** or **None**, with the date and place of each change.

The email is stored as typed, and also as an encrypted copy. There is no email check: nothing confirms the address belongs to the visitor. The browser keeps a sign-in token and an encrypted copy of the email and codeword, so the visitor is signed in again on return.

A person who joins the mailing list is a lead too, with a first name, an email and a preference. From 2.19.0 the lead is linked to the visitor's record in that browser, so their visits are known to be theirs in the counts of **Known Leads**.

As an admin, you can list leads, take one off the list, and download them as a CSV file (`leads.csv`: ID, First Name, Email, Created At, Preference, Joined From). You cannot delete a lead from StoryKeep.

## How a restart is survived

The server keeps sessions in memory. If the server restarts, the next request carries the visitor's `tractstack_fingerprint` cookie. That cookie is signed with a key that belongs to your site. The server checks the signature, finds the visitor, reloads their stored answers, and rebuilds the session. A forged cookie, or one from another site on the same server, is ignored.

A session the server has not seen for 168 hours leaves memory. The database records stay.

Whoever holds the cookie value is that visitor to the site. The cookie works like a key.

## How analytics hides ids

The analytics answers behind the charts do not carry the stored visitor id. Each visitor is shown by an alias made from the id with a key that belongs to your site. This covers the analytics routes only; what the admin-only live operations panel (**SysOp**) sends was not checked.

With the `EXPOSE_ANALYTICS` setting on, the analytics answers are public. Anyone can then read the counts and the aliases.

## Requests to other services

These requests leave your site when a page loads:

- **Bootstrap Icons.** The icon stylesheet loads from `cdn.jsdelivr.net` on every page, so every visitor's browser contacts that service.
- **Google Analytics.** If you set a **Google Analytics Tag** in Branding, Google's tag loads on every page, with no consent step. Once set, it cannot be cleared from the form.
- **Bunny Stream.** A page with a Bunny video player loads the player when the page loads.
- **YouTube.** The YouTube blocks load a player from `youtube-nocookie.com` only when the visitor clicks to play.

## How long records are kept

- Nothing is purged. No job deletes visits, visitor rows, events or answers.
- There is no retention setting.
- There is no way to erase one person's records from StoryKeep.
- The only automatic delete: when you delete a question (a belief), the answers to it are deleted.
- Analytics charts show the last 674 hours. Older records stay in the database.

## Where the records are

In your site's own database. That is a SQLite file on your server, or a Turso database if one was chosen when the site was set up. Each site on a shared server has its own database.

## What you must decide

- Whether your site needs a cookie notice or a consent step, and what it says. Tract Stack asks a visitor once whether to remember them, after they first answer a question. That is about how long the cookies last. It is not a cookie banner, and the records are kept whatever they say.
- How long to keep visitor records, and how to remove them. Today that means removing rows from the database yourself.
- How to answer a person who asks for their records to be deleted. There is no built-in path.
- Whether to set a Google Analytics tag.

## In one paragraph

Analytics are first-party and are stored in your site's own database. There is no tag to install. Pages change only on what a visitor chooses to tell them. Reading time is measured, and it never decides what anyone sees. Reports show visitors by alias, not by stored id. YouTube players load only on click.

The site records visits, reading time, clicks and answers for every visitor, sets two first-party cookies on the first page view, and keeps the records of what they do until you remove them from the database. The "Remember me in this browser" switch changes how long the cookies last. It does not stop or delete what the server stores.

## Limits of this design

- Cookies are set on the first page view with no consent step.
- Events and answers are stored for every visitor, whatever the switch says.
- Nothing is purged, and there is no per-person erase.
- A pane that is not shown to a visitor is still in the page source.
- A visitor who signs in on a second device does not get the answers they gave on the first. Leads made before 2.19.0 were usually not linked to their visits, so **Known Leads** counts them only once they come back signed in.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Tables: `fingerprints` (visitor rows), `visits`, `actions` (page and pane events), `heldbeliefs` (answers), `leads`, `lead_consents` (each change to a preference), `campaigns` and `campaign_links`.
- Session start: `POST /api/v1/auth/visit`. Profile: `POST /api/v1/auth/profile`.
- Visitor id cookie format: `<ULID>.<HMAC>`, keyed by the site's `JWT_SECRET`.
- The switch is stored in local storage as `tractstack_consent`. The server does not receive it.
- Session memory: `USER_STATE_TTL_HOURS` (168).
- Analytics alias: `security/visitor_alias.go`, applied in `services/analytics_alias.go` to the `/api/v1/analytics/*` answers.
  :::

## Related

- [Cookies and browser storage](/reference/cookies-and-storage/)
- [Database tables](/reference/database-tables/)
- [Visitor profiles and leads](/guides/adaptive/visitor-profiles-and-leads/)
- [How measurement works](/how-it-works/measurement/)
