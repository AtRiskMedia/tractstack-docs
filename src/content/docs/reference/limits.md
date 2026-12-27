---
title: Limits
description: How big, how many and how long, for every part of Tract Stack.
type: reference
reader: all readers
sources:
  [
    C-EDITOR-08,
    C-WEBPRESS-07,
    C-WEBPRESS-11,
    C-SESSION-14,
    C-ANALYTICS-19,
    C-COMMERCE-14,
    C-COMMERCE-20,
    C-EXTEND-17,
    C-EXTEND-18,
    C-EXTEND-19,
    C-EXTEND-20,
    C-EXTEND-21,
    C-EXTEND-22,
    C-VIDEO-08,
    C-AI-12,
    C-MODEL-18,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists every fixed number in Tract Stack, by area. Where a server setting changes a number, the setting is named. "Fixed" means no setting changes it.

## Editor

| Limit                                | Number                                                 | At the limit                           | Setting |
| ------------------------------------ | ------------------------------------------------------ | -------------------------------------- | ------- |
| Undo steps                           | 500 per editing session                                | History clears when you save or reload | Fixed   |
| Text edits merged into one undo step | Within 2,000 ms on the same block                      |                                        | Fixed   |
| Page title                           | 35 to 60 characters valid; 70 maximum                  |                                        | Fixed   |
| New page title                       | At least 5 characters                                  |                                        | Fixed   |
| Page slug                            | 3 to 60 characters valid; warning 61 to 75; 75 maximum | Input stops at 75                      | Fixed   |
| Pane title                           | 5 to 35 characters valid; 50 maximum                   |                                        | Fixed   |
| Pane slug                            | 3 to 40 characters valid; 50 maximum                   |                                        | Fixed   |
| Social share image                   | 1200 x 630 px; jpg, jpeg or png; 2,048 KB              |                                        | Fixed   |
| Image types in the editor            | jpeg, png, webp                                        |                                        | Fixed   |
| Design library                       | 12 designs per page                                    |                                        | Fixed   |
| Grid columns                         | 1 to 12 per breakpoint                                 |                                        | Fixed   |
| Breakpoints                          | `md:` 801 px, `xl:` 1367 px                            |                                        | Fixed   |

## Images

| Limit                           | Number                                      | At the limit                           | Setting                                         |
| ------------------------------- | ------------------------------------------- | -------------------------------------- | ----------------------------------------------- |
| Upload size                     | 10 MiB                                      | Refused                                | Fixed                                           |
| Upload dimensions               | 12,000 px a side; 40 megapixels             | Refused                                | Fixed                                           |
| Sizes made                      | WebP 1920, 1080 and 600 px wide, quality 85 | Smaller images are enlarged to 1920 px | Fixed                                           |
| Logo, wordmark, Open Graph logo | 1 MB                                        |                                        | Fixed                                           |
| Favicon                         | 100 KB                                      |                                        | Fixed                                           |
| Open Graph image                | 3 MB; 1200 x 630 px                         |                                        | Fixed                                           |
| Open Graph logo                 | 512 x 512 px                                |                                        | Fixed                                           |
| nginx request body              | 10 MiB                                      |                                        | Installer nginx config (`client_max_body_size`) |

## Pages and slugs

| Limit                        | Number                                                                                                                                                                                                          | At the limit               | Setting |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------- |
| Slug pattern                 | `^[a-z0-9]+(?:-[a-z0-9]+)*$`                                                                                                                                                                                    | Checked in the editor only | Fixed   |
| Reserved page slugs          | `api`, `privacy`, `terms`, `collections`, `create`, `edit`, `concierge`, `context`, `products`, `storykeep`, `cart`, `404`, `transcribe`, `sitemap`, `sandbox`, `robots`, `llm`, `custom`, `media`, `codehooks` | Refused in the editor      | Fixed   |
| Pane slug clash              | Renamed `slug-2`, `slug-3` and so on                                                                                                                                                                            |                            | Fixed   |
| Page value (page meta)       | Key `[a-z0-9-]{1,64}`; value 256 KiB of JSON                                                                                                                                                                    |                            | Fixed   |
| Panes in one preview request | 200 panes; 50,000 nodes; 5,000 nodes per pane                                                                                                                                                                   | Refused                    | Fixed   |
| Render depth                 | 64                                                                                                                                                                                                              |                            | Fixed   |
| Slogan and footer text       | 142 characters                                                                                                                                                                                                  |                            | Fixed   |

## Beliefs and visitor answers

| Limit                                | Number          | At the limit | Setting |
| ------------------------------------ | --------------- | ------------ | ------- |
| Answer value                         | 128 bytes       | Refused      | Fixed   |
| Glossed                              | 7 s on screen   |              | Fixed   |
| Read                                 | 42 s on screen  |              | Fixed   |
| Pane counts as on screen             | 10% visible     |              | Fixed   |
| Impression cycle                     | 5,000 ms        |              | Fixed   |
| A click while the connection is lost | Waits up to 5 s |              | Fixed   |
| Reconnect back-off                   | Up to 30 s      |              | Fixed   |

## AI

| Limit                             | Number                                                                                                     | At the limit                                                                                                                                                                 | Setting                                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Model when none is set            | `claude-sonnet-5-5` with Claude and AssemblyAI, `gpt-6.2-sol` with OpenAI, `gemini-4-hydrogen` with Google |                                                                                                                                                                              | Per recipe (`llm.model`)                        |
| Reply length when none is set     | 4,000 tokens                                                                                               | A cut-off reply is not used: "The reply was too long for this step, so nothing was used. Ask for less in one pane, or split it into two."                                    | Per call                                        |
| Editor design call                | 5,000 tokens. No temperature is sent                                                                       |                                                                                                                                                                              | Fixed                                           |
| Second try                        | At most one per generation                                                                                 | The better of the two replies is kept                                                                                                                                        | Fixed                                           |
| Page description                  | 155 characters; up to 5 tags; 600 tokens; the first 12,000 characters of the page's text are sent          | A longer description is cut at the last whole word                                                                                                                           | Fixed                                           |
| Creative design                   | 20,000 tokens; refine 20,000 (8,000 before 2.17.0); design library 2,000                                   |                                                                                                                                                                              | Fixed                                           |
| Call timeout                      | 90 s                                                                                                       | A reply longer than about 19,000 tokens does not arrive in that time (measured on Claude at 203 to 219 tokens a second) and ends as "No reply came back in time. Try again." | Recipes: `timeoutSeconds` can only raise it     |
| Model list cache                  | 1 hour                                                                                                     |                                                                                                                                                                              | Fixed                                           |
| Sandbox, the editor's other tools | 300 calls a day per Astro process                                                                          | "The sandbox has used up its AI generations for today. Please try again tomorrow."                                                                                           | `PRIVATE_SANDBOX_DAILY_AI_CALLS` (0 = no limit) |
| Sandbox request                   | 20,000 tokens; 256 KB input                                                                                |                                                                                                                                                                              | Fixed                                           |
| Sandbox token                     | 2 hours; an open page renews it                                                                            |                                                                                                                                                                              | Fixed                                           |

## First drafts

New in 2.19.0. See [Start from what you have](/guides/pages/first-draft/).

| Limit                         | Number                                                   | At the limit                                            | Setting |
| ----------------------------- | -------------------------------------------------------- | ------------------------------------------------------- | ------- |
| Drafts under way              | 1 per account, or per sandbox visitor                    | "You have a draft under way already."                   | Fixed   |
| Pages in a draft              | 3                                                        |                                                         | Fixed   |
| Pages read from a website     | 15, 5 MB each, 60 seconds in all                         | The rest are left out                                   | Fixed   |
| Videos read from a channel    | The newest 50                                            |                                                         | Fixed   |
| Pictures copied               | 30                                                       | The rest are left out                                   | Fixed   |
| Pasted words                  | 20 words to 100,000 characters                           | Refused                                                 | Fixed   |
| Kinds of visitor              | 3                                                        | Refused                                                 | Fixed   |
| Drafting calls at once        | 6; 2 for two minutes after the service says to slow down | They wait, and the screen says "Going a little slower." | Fixed   |
| Draft kept                    | 30 days; 7 in the sandbox                                | Deleted                                                 | Fixed   |
| Suitcase file                 | 8 MB made, 10 MB brought                                 | Refused                                                 | Fixed   |
| Sandbox: drafts a day         | 50 in all, 2 per browser, 3 per network address          | The page says when it starts again                      | Fixed   |
| Sandbox: changes to one draft | 10 to sections, 2 to who comes                           | Editing by hand goes on                                 | Fixed   |

## Video and YouTube

| Limit                                             | Number                                       | At the limit  | Setting                                                          |
| ------------------------------------------------- | -------------------------------------------- | ------------- | ---------------------------------------------------------------- |
| Videos per recipe                                 | 1                                            |               | Fixed                                                            |
| Recipe input hashes                               | 500 items                                    |               | Fixed                                                            |
| Bunny libraries per site                          | 1                                            |               | Fixed                                                            |
| Videos per library page                           | 25                                           |               | Fixed                                                            |
| Transcript words per stored row                   | 2,000                                        |               | Fixed                                                            |
| Transcript search                                 | 200 hits                                     |               | Fixed                                                            |
| Pipeline tries                                    | 8                                            | The job stops | `VIDEO_PIPELINE_MAX_ATTEMPTS`                                    |
| Pipeline tick                                     | 60 s                                         |               | `VIDEO_PIPELINE_TICK`                                            |
| Upload link lifetime                              | 24 hours                                     |               | `BUNNY_UPLOAD_SIGNATURE_LIFETIME_HOURS`                          |
| Bunny webhook events kept                         | 7 days                                       |               | `BUNNY_WEBHOOK_EVENT_RETENTION_DAYS`                             |
| YouTube channels per site                         | 1                                            |               | Fixed                                                            |
| YouTube re-read                                   | Every 6 hours                                |               | `YOUTUBE_RECONCILE_INTERVAL_HOURS`                               |
| Live broadcast check                              | Every 60 s; a status can be 3 minutes old    |               | `YOUTUBE_BROADCAST_POLL_INTERVAL`, `YOUTUBE_BROADCAST_FRESH_FOR` |
| Imported videos after access is removed at Google | Deleted after 30 days                        |               | `YOUTUBE_REVOKED_PURGE_DAYS`                                     |
| A video counts as new                             | 7 days                                       |               | `YOUTUBE_NEW_UPLOAD_DAYS`                                        |
| Shorts                                            | 60 s or less; 180 s or less after 2024-10-15 |               | Fixed                                                            |

## Store and bookings

| Limit                      | Number                                 | At the limit                                               | Setting                             |
| -------------------------- | -------------------------------------- | ---------------------------------------------------------- | ----------------------------------- |
| Appointment grid           | 15 minutes                             | "Appointments start on the quarter hour."                  | Fixed                               |
| Calendar look-ahead        | 30 days                                | "We are currently fully booked for the next 30 days!"      | Fixed                               |
| Service length             | 15 to 120 minutes, default 15          |                                                            | Fixed                               |
| Longest booking when unset | 180 minutes                            |                                                            | Brand `SCHEDULING.maxLengthMinutes` |
| Time held during checkout  | 24 hours                               | "This time is no longer held. Please choose a time again." | Fixed                               |
| Booking hold timeout       | 50 minutes                             |                                                            | `BOOKING_HOLD_TIMEOUT_MINUTES`      |
| Busy-time cache            | 60 s over 32 days                      |                                                            | Fixed                               |
| Product search             | 25 per page, cached 60 s               |                                                            | Fixed                               |
| Sales and booking lists    | 50 per page by default, 200 at most    |                                                            | Fixed                               |
| Webhook and email retries  | 5 tries, waiting 1, 5, 30, 120 minutes | Admin is emailed (webhooks)                                | Fixed                               |
| Webhooks kept              | 7 days                                 |                                                            | Fixed                               |
| Emails kept                | 14 days                                |                                                            | Fixed                               |
| Shopify re-check           | Every 48 hours                         |                                                            | `SHOPIFY_RECONCILE_INTERVAL_HOURS`  |

## Search

| Limit               | Number                   | At the limit                          | Setting                                  |
| ------------------- | ------------------------ | ------------------------------------- | ---------------------------------------- |
| Query length        | 100 letters              | Cut                                   | Fixed                                    |
| Words indexed       | 3 bytes to 50 letters    | Shorter and longer words are left out | Fixed                                    |
| Hits                | 10 per search table      |                                       | Fixed                                    |
| Suggestions start   | After 3 letters          |                                       | Fixed                                    |
| Suggestion requests | 1 per second per session |                                       | Fixed                                    |
| Resources in search | Only categories listed   |                                       | `COLLECTION_ROUTES` (needs a Go restart) |

## Sessions and sign-in

| Limit                   | Number                                                  | At the limit                               | Setting                          |
| ----------------------- | ------------------------------------------------------- | ------------------------------------------ | -------------------------------- |
| Visitor cookies         | 24 hours; 365 days with **Remember me in this browser** |                                            | Fixed                            |
| Visit grouping          | A visit within 2 hours of the last reuses it            |                                            | Fixed                            |
| Visitor state in memory | 168 hours                                               |                                            | `USER_STATE_TTL_HOURS`           |
| Live streams per site   | 1,000                                                   |                                            | `MAX_SESSIONS_PER_TENANT`        |
| Stream timeout          | 30 minutes                                              |                                            | `SSE_CONNECTION_TIMEOUT_MINUTES` |
| Stream heartbeat        | 30 s                                                    |                                            | `SSE_HEARTBEAT_INTERVAL_SECONDS` |
| Staff sign-in           | 24 hours                                                | Sign in again                              | Fixed                            |
| Profile token           | 30 days at create; 7 days at sign-in                    |                                            | Fixed                            |
| Reset links             | 60 minutes                                              |                                            | Fixed                            |
| Wrong passwords         | 10 in 15 minutes                                        | 429 "Too many attempts" with `Retry-After` | Fixed                            |
| Staff password          | At least 8 characters                                   |                                            | Fixed                            |
| Session id              | 1 to 64 characters, `A-Za-z0-9_-`                       | 400 "invalid session ID"                   | Fixed                            |
| Default request body    | 1 MiB                                                   |                                            | Fixed (raised per route)         |

## Analytics

| Limit                                         | Number                                   | At the limit                                      | Setting                    |
| --------------------------------------------- | ---------------------------------------- | ------------------------------------------------- | -------------------------- |
| History shown                                 | 674 hours                                | Older data stays in the database and is not shown | Fixed                      |
| Raw events kept                               | No limit                                 | Never deleted                                     | No setting                 |
| Hourly data cache                             | 28 days                                  |                                                   | `ANALYTICS_BIN_TTL_DAYS`   |
| Current hour refresh                          | 5 minutes                                |                                                   | `CURRENT_HOUR_TTL_MINUTES` |
| Per-visitor counts in one answer              | 1,000                                    | `userCountsTruncated` is set                      | Fixed                      |
| Answers, leads and campaigns in the Dashboard | Up to 5 minutes old                      |                                                   | `CURRENT_HOUR_TTL_MINUTES` |
| Steps in a journey                            | 1 to 8, names of 60 characters, one goal | Refused, with the reason                          | Fixed                      |
| Pages on the Content screen                   | 24, then the rest on request             |                                                   | Fixed                      |
| Campaign name; link ending                    | 80 characters; 40                        | Refused                                           | Fixed                      |
| Referring sites recorded                      | 200                                      | New ones are not added                            | Fixed                      |

## Mailing list and fonts

New in 2.19.0.

| Limit            | Number                                               | At the limit   | Setting |
| ---------------- | ---------------------------------------------------- | -------------- | ------- |
| Joining the list | 5 an hour from one address, 100 an hour for the site | 429            | Fixed   |
| Welcome email    | 1 a day to one address                               | Not sent again | Fixed   |
| Font file        | 2 MB, `woff2`                                        | Refused        | Fixed   |
| Added fonts      | 30                                                   | Refused        | Fixed   |

## Extend

| Limit                                 | Number                      | At the limit             | Setting                                 |
| ------------------------------------- | --------------------------- | ------------------------ | --------------------------------------- |
| Source file                           | 2 MiB                       | Refused                  | Fixed                                   |
| Source tree                           | 20,000 entries              |                          | Fixed                                   |
| `custom.css`                          | 2 MiB                       | Refused                  | Fixed                                   |
| One upload                            | 512 MiB                     | Refused                  | Fixed                                   |
| Zip expanded                          | 2 GiB; 20,000 entries       | Refused                  | Fixed                                   |
| Folder depth                          | 12                          | Refused                  | Fixed                                   |
| Path segment                          | 128 characters              | Refused                  | Fixed                                   |
| File history                          | 3 versions per file         | Oldest dropped           | `EXTEND_FILE_HISTORY_SLOTS` (minimum 1) |
| Site points                           | 3                           | Oldest dropped           | `EXTEND_SITE_HISTORY_SLOTS`             |
| Rebuilds at once                      | 1 per install               | 409                      | Fixed                                   |
| Build heartbeat                       | Failed after 30 s with none | The job is marked failed | Fixed                                   |
| Build log shown                       | Last 200 lines              |                          | Fixed                                   |
| Releases kept                         | 3 plus the live one         |                          | Fixed                                   |
| Build jobs kept                       | 20                          |                          | Fixed                                   |
| Resource image                        | 10 MiB after decoding       | Refused                  | Fixed                                   |
| Resource write                        | 25 MiB                      | Refused                  | Fixed                                   |
| Resource answer cache in the template | 5 minutes                   |                          | `RESOURCE_TTL_MS` in `customHelpers.ts` |

## Server

| Limit                              | Number                                                                                            | At the limit | Setting                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------- |
| Sites on one server                | No limit (100 on a multi-site install)                                                            |              | `MAX_TENANTS` (0 = no limit)                                         |
| Database connections               | 40 open, 10 idle                                                                                  |              | `DB_MAX_OPEN_CONNS`, `DB_MAX_IDLE_CONNS`                             |
| Query deadline                     | 15 s                                                                                              |              | Fixed                                                                |
| Server timeouts                    | Read 30 s, write 120 s, idle 120 s                                                                |              | `SERVER_READ_TIMEOUT`, `SERVER_WRITE_TIMEOUT`, `SERVER_IDLE_TIMEOUT` |
| Content cache                      | 24 hours                                                                                          |              | `CONTENT_CACHE_TTL_HOURS`                                            |
| Pane HTML cache                    | 1 hour                                                                                            |              | `HTML_CHUNK_TTL_HOURS`                                               |
| Site start wait                    | 15 s, then back-off from 30 s to 10 minutes                                                       |              | Fixed                                                                |
| Shutdown                           | 30 s plus 10 s                                                                                    |              | Fixed                                                                |
| Site id                            | 3 to 12 characters, `a-z 0-9`, with `-` only between the first and the last; not `t8k` or `sysop` | Refused      | Fixed                                                                |
| `sitemap.xml` and `llms.txt` cache | 1 hour                                                                                            |              | Fixed                                                                |
| `/media/` browser cache            | 30 days                                                                                           |              | Installer nginx config                                               |
| Outage page retries                | Every 30 s, 240 times                                                                             |              | Fixed                                                                |

## Related

- [Server settings](/reference/server-settings/)
- [Defaults: what holds without setup](/reference/defaults/)
