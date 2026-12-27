---
title: How measurement works
description: How does Tract Stack turn what visitors do into the charts in StoryKeep?
type: explanation
reader: site owner, developer
sources:
  [
    C-ANALYTICS-01,
    C-ANALYTICS-02,
    C-ANALYTICS-03,
    C-ANALYTICS-04,
    C-ANALYTICS-05,
    C-ANALYTICS-06,
    C-ANALYTICS-07,
    C-ANALYTICS-08,
    C-ANALYTICS-09,
    C-ANALYTICS-10,
    C-ANALYTICS-11,
    C-ANALYTICS-13,
    C-ANALYTICS-14,
    C-ANALYTICS-15,
    C-ANALYTICS-17,
    C-ANALYTICS-19,
    C-RENDER-14,
    C-ADAPT-13,
    C-VIDEO-12,
    C-VIDEO-18,
    "01 What is unusual item 11",
    "ANALYTICS For the docs",
  ]
needs: nothing; applies to every install mode
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners and developers. **Needs:** nothing. Measurement is on for every site, with no tag to install.

## The idea

A small script on every visitor page reports what the visitor does to your own server: which pages they open, how long each pane (a section of a page) stays on screen, and what they click. Answers to your questions are recorded as well. Each report is one row in your site's database.

The charts are built from those rows when someone asks for them. A funnel decides which rows count. The server groups visitors by hour and step, keeps those counts in memory, and draws the charts from them. There is no separate analytics database and no outside analytics service.

## The events a page sends

| Event        | When it is sent                                                                               |
| ------------ | --------------------------------------------------------------------------------------------- |
| `ENTERED`    | The first page this browser ever opens on the site. Sent once per browser, not once per visit |
| `PAGEVIEWED` | Every page view. Context pages send none                                                      |
| `GLOSSED`    | A pane was on screen for 7 seconds or more, and less than 42                                  |
| `READ`       | A pane was on screen for 42 seconds or more                                                   |
| `CLICKED`    | A click on a button or link that carries an action, or on an impression's link                |
| `WATCHED`    | A visitor started a video in a YouTube block                                                  |

"On screen" means at least 10% of the pane is visible and the browser tab is in front. Under 7 seconds, nothing is sent. The time is reported when the pane leaves the screen, the tab is hidden, or the visitor leaves the page. The duration is stored with the event.

Answers are recorded separately. Every change to a visitor's answer adds one row to the answer history.

## How it works: from a read pane to a chart

1. A visitor reads your pricing pane for 50 seconds, then scrolls on.
2. The page sends a `READ` event for that pane, with 50 seconds, to your server.
3. The server stores one row: visitor id, visit, event, pane and time.
4. Later, you open the StoryKeep dashboard (`/storykeep`).
5. If the counts are not in memory, the server builds them from the stored rows. Until they are ready the dashboard shows "(Loading data...)".
6. For each hour and each funnel step, the server keeps the set of visitors who matched it.
7. The cards and charts count distinct visitors from those sets.

## Funnels

A funnel (`epinet` in the code) is an ordered list of steps. A step matches:

- page events, such as `ENTERED` or `PAGEVIEWED`, on chosen pages;
- pane events, such as `READ`, `GLOSSED`, `CLICKED` or `WATCHED`, on chosen panes;
- an answer to a question, or a persona a visitor chose.

Every new site starts with one funnel, "My Tract Stack", with three steps. You can [change them](/guides/adaptive/edit-your-epinet/) (new in 2.19.0). When drafts with [magic paths](/guides/adaptive/magic-paths/) are saved, a step for who people are is put in front if there is none.

1. **Entered Site:** a page `ENTERED` event.
2. **Experienced Site:** a page `PAGEVIEWED` event.
3. **Experienced Content:** a pane `READ`, `GLOSSED`, `CLICKED` or `WATCHED` event.

An event that matches no funnel step does not appear in any chart. It is still stored.

## The charts

- **Visitor cards.** Distinct visitors for the past 24 hours, 7 days and 28 days. Each is split into **Anonymous Visitors** and **Known Leads**.
- **Active Visitors.** Visitors whose page holds a live connection to the server right now. Two tabs of one browser count once.
- **Visitors (Last Full Hour).** Distinct visitors in the last whole hour.
- **Activity Over Time.** One line per event type, per hour.
- **User Journey Analytics.** A flow chart of the funnel. A visitor counts at a step if they matched it anywhere in the time range. You can look at one visitor with **View Individual User Journey**.
- **Content.** For each page: visitors, how many read something, how many clicked, and where most came from.

The bar at the top of the Dashboard chooses which visitors all of these are about: new or returning, leads or not, where they came from, and any answer. See [One site, many identities](/how-it-works/identities/).

The journey chart can also be placed on a page as a code hook. The public sees its data only if the server runs with `EXPOSE_ANALYTICS=true`, which makes every analytics route public.

## Why there is no tag and no separate database

- The events go to the server that already serves the page. There is nothing to add to the page.
- The raw rows live in the site's own database, next to its content.
- Counts are built on demand from those rows and kept in memory. See [The caches](/how-it-works/caches/).
- The analytics answers name each visitor by an alias, not by the stored visitor id.

A Google Analytics tag can be added in **Branding**. It loads Google's standard page-view snippet only. No Tract Stack event is sent to Google.

## What follows from this

- You see, per pane, which sections are glossed and which are read.
- Answers to your questions can be funnel steps and chart filters.
- Measuring starts when the site starts. There is nothing to switch on.

## Limits of this design

- The 7-second and 42-second thresholds are fixed. They cannot be changed.
- Measurement needs JavaScript and a live session. An event without a session is dropped.
- A failed write of an event is logged and not retried.
- The dashboard shows one funnel. There is no funnel picker.
- The journey chart shows no time order and no drop-off rates.
- Raw events are kept without limit. Charts show only the last 674 hours.
- Impression clicks are stored and appear in no chart.
- Context pages send no page views, so they have no counts.
- **Visitors (Last Full Hour)** shows "-" until another analytics request has loaded that hour.
- Plays of Bunny videos, and of the YouTube video widget placed inside a pane, are not measured. Only the YouTube code hooks report plays.
- Leads made before 2.19.0 were usually not linked to their visits, so **Known Leads** can be too low for them.
- After a restart, the 7-day and 28-day cards can show too few visitors until a wider time range is asked for.
- Reading time is recorded, and it never changes what a visitor sees.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Browser script: `client/view.js` (thresholds 7000 ms and 42000 ms; visibility 10%; local storage flag `tractstack_entered_tracked`).
- Event intake: `POST /api/v1/state`. Tables: `actions` (events), `heldbeliefs` (answers), `epinets` (funnels).
- Funnel step fields: `gateType` (`commitmentAction`, `conversionAction`, `belief`, `identifyAs`), `values`, `objectType`, `objectIds`, `beliefSlug`. Funnel routes: `/api/v1/nodes/epinets`.
- Chart routes: `GET /api/v1/analytics/dashboard`, `/content-summary`, `/pages`, `/epinet/:id`, `/all`, with `startHour`, `endHour`, `visitorType`, `userId`, `appliedFilters`, `arrival`, `campaign`, `split`.
- Rules for a funnel's steps: `services/epinet_rules.go`. Slices: `services/traffic_slices.go`.
- Hour keys are UTC, `YYYY-MM-DD-HH`. Code hook id: `epinet`.
  :::

## Related

- [Read your analytics](/guides/adaptive/read-analytics/)
- [Events](/reference/events/)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)
