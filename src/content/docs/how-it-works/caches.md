---
title: The caches, and why they cannot go stale
description: What does the Tract Stack server keep in memory, and how can you trust it right after a save?
type: explanation
reader: developer, operator, curious site owner
sources:
  [
    C-MODEL-08,
    C-MODEL-19,
    C-RENDER-01,
    C-RENDER-03,
    C-RENDER-04,
    C-RENDER-05,
    C-RENDER-10,
    C-ADAPT-14,
    C-ANALYTICS-06,
    C-ANALYTICS-07,
    C-ANALYTICS-08,
    C-ANALYTICS-18,
    C-ANALYTICS-20,
    C-WEBPRESS-05,
    C-SESSION-02,
    C-TENANCY-09,
    "01 Contradictions 1 and 2",
    "01 What is unusual item 5",
    "ANALYTICS For the docs",
    "RENDER Defaults",
  ]
needs: nothing; applies to every install mode
checked: 2026-12-13, branch four
---

**For:** developers, operators and curious site owners. **Needs:** nothing.

## The idea

The server keeps three kinds of site data in memory, so it does not read the database on every request:

1. **Content records:** pages, panes (sections of a page), menus, questions and the other things you edit.
2. **Each pane's default HTML:** the finished HTML of a pane as a visitor with no answers would see it.
3. **Hourly analytics counts:** how many distinct visitors did each step of a funnel in each hour.

One rule keeps them safe: **a value read before a later write is never stored.** If a save lands while the server is still reading, the server serves what it read but does not keep it. The next request reads again.

## How it works: you save one pane

1. You click **Save** in the editor.
2. The server writes the pane to the database inside a transaction.
3. When the transaction ends, the content cache drops that pane, whether the save worked or not.
4. The pane HTML cache drops that pane's HTML, and the HTML of anything that depends on it. It also moves a version counter forward.
5. A visitor request that started before the save may finish with the old HTML. Because the version moved, its result is not stored.
6. The server rebuilds the show-or-hide rule list of every page that holds the pane.
7. The next request for the pane builds fresh HTML and stores it.

Nothing else on the site is dropped. Other panes keep their stored HTML.

Two other saves clear more:

- A save that stores at least one pane also rebuilds the site stylesheet. See [How the stylesheet is built](/how-it-works/styles/).
- Changing which page is the home page clears every pane's stored HTML.

## How the content cache refuses stale data

Each site has a write counter. When the server misses in the cache, it notes the counter, reads the database, then checks the counter again. If a write happened in between, it serves the result without storing it.

## What is never cached

- **The page as a whole.** Each page is built on every request from the stored pane HTML. No HTTP cache header is set on pages, because each page sets per-visitor cookies.
- **A visitor's own version of a pane.** Only the default version is stored. The show-or-hide wrapper and the **Go Back** button are added for each request.
- **Panes with answer widgets.** A pane that holds a question widget is built fresh for each visitor, so it can show their current answer. Every real page view has a session, so in practice these panes are always built fresh.
- **Pane fetches from the browser.** Their responses tell the browser not to store them.

Creative panes (free-form HTML) are cleaned by the server's HTML filter when their HTML is first built. The cleaned result is then stored like any other pane's HTML. They are not cleaned again on every request.

## Analytics counts

- Counts are built the first time someone asks for analytics after a restart, from the raw event tables.
- Only one build runs per site at a time.
- If a build fails, no new build starts for 60 seconds.
- While a build runs, the dashboard shows the counts it already has, marked as refreshing.
- The current hour's count expires after 5 minutes.
- A past hour that was counted before it ended is counted once more after it ends.

## Keeping memory bounded

A cleanup job runs every 30 minutes by default. It removes:

- analytics hours older than the 674 hours charts can show;
- analytics counts for a site nobody has asked about for 24 hours;
- content not updated for 24 hours;
- pane HTML after 1 hour;
- visitor sessions not seen for 168 hours.

Removing a session from memory does not forget the visitor. See [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/).

## After a restart

Every cache starts empty.

- At start, the server loads each site's content and each page's show-or-hide rule list.
- Pane HTML is built again on the first request for each pane.
- The first analytics request answers "loading" until the counts are built.
- Visitor sessions come back one by one, from each visitor's signed cookie.

## What an operator can tune

| Setting                       | Default    | What it controls                             |
| ----------------------------- | ---------- | -------------------------------------------- |
| `CONTENT_CACHE_TTL_HOURS`     | 24         | Content not updated for this long is dropped |
| `HTML_CHUNK_TTL_HOURS`        | 1          | Pane HTML lifetime                           |
| `USER_STATE_TTL_HOURS`        | 168        | Sessions not seen for this long leave memory |
| `ANALYTICS_BIN_TTL_DAYS`      | 28         | Analytics count lifetime                     |
| `CURRENT_HOUR_TTL_MINUTES`    | 5          | Lifetime of the current hour's count         |
| `REPOSITORY_CLEANUP_INTERVAL` | 30 minutes | How often the cleanup job runs               |

These are server settings for the Go backend. See [Server settings](/reference/server-settings/).

## What follows from this

- A save is visible on the next request. You do not clear a cache by hand.
- Saving one pane rebuilds only that pane's HTML. Other panes keep theirs.
- Settings you change in StoryKeep apply at once, without a restart.

## Limits of this design

- The caches live in the memory of one server process. They are not shared between processes.
- After a restart, every cache is empty. Pane HTML is built again, and analytics show "loading" until their counts are built.
- After a restart, the 7-day and 28-day visitor cards can show too few visitors until a wider time range is asked for.
- Pages carry no HTTP cache headers, so a browser or proxy does not store pages.
- A change made by hand to a site's config files on disk is not seen until the site is reloaded or the server restarts.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- One cache manager per process, with five per-site stores: content, analytics, config, sessions and fragments (pane HTML).
- Content guard: `ContentVersion` in `caching/stores/content.go`.
- Pane HTML: stored under `paneId:default`; `InvalidatePane` drops the pane and its dependents and bumps the version (`caching/stores/fragments.go`, `services/fragment_service.go`).
- Analytics: one count set per funnel per UTC hour, key `epinetId:YYYY-MM-DD-HH`; build lock `warm:analytics:<tenant>`; a failed build gives `503` for 60 seconds when no counts exist.
- Browser pane fetches are answered with `Cache-Control: no-cache, no-store`.
  :::

## Related

- [Server settings](/reference/server-settings/)
- [Watch a running site](/guides/operate/monitor/)
- [A page is a list of panes](/how-it-works/panes/)
