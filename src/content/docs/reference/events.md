---
title: Events
description: What a Tract Stack site records about visits, reading, clicks and answers, and when.
type: reference
reader: developer, site owner
sources:
  [
    C-ANALYTICS-01,
    C-ANALYTICS-02,
    C-ANALYTICS-03,
    C-ANALYTICS-04,
    C-ANALYTICS-05,
    C-ADAPT-05,
    C-ADAPT-07,
    C-ADAPT-08,
    C-ADAPT-11,
    C-ADAPT-12,
    C-ADAPT-13,
    C-ADAPT-15,
    C-SESSION-01,
    C-SESSION-03,
    C-ANALYTICS-19,
    C-VIDEO-12,
    C-RENDER-18,
    ADAPT FTD "Verbs",
    ANALYTICS FTD,
    RENDER FTD "SSE events",
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists every event a site records, what triggers it, and the live-update messages the server sends to a visitor's browser.

The site records visits, reading time, clicks and answers for every visitor, sets two first-party cookies on the first page view, and keeps the records of what they do with no time limit: no job deletes them, there is no retention setting, and there is no way to erase one visitor's analytics rows. Analytics show only the last 674 hours. The "Remember me in this browser" switch changes how long the cookies last. It does not stop or delete what the server stores.

## Action events

The browser sends these to `POST /api/v1/state`. Each is stored as one row in the `actions` table, with the visitor id (`fingerprint`; a random id, not device fingerprinting), the visit, the verb and a UTC time.

| Verb         | Object type     | Sent when                                                                                                                 | Notes                                                                                             |
| ------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `PAGEVIEWED` | `StoryFragment` | Every page load and every in-site navigation.                                                                             | Context pages send none.                                                                          |
| `ENTERED`    | `StoryFragment` | The first page view in a browser.                                                                                         | Once per browser, not per visit. Remembered by the localStorage key `tractstack_entered_tracked`. |
| `GLOSSED`    | `Pane`          | A pane was on screen for 7,000 ms or more, and less than 42,000 ms.                                                       | The duration in ms is stored.                                                                     |
| `READ`       | `Pane`          | A pane was on screen for 42,000 ms or more.                                                                               | The duration in ms is stored.                                                                     |
| `CLICKED`    | `Pane`          | A visitor clicks a button whose action is `goto`, or presses on a link that carries an action.                            |                                                                                                   |
| `CLICKED`    | `Impression`    | A visitor clicks the link in an impression whose action is `goto home`, `goto storyFragment` or `goto storyFragmentPane`. | Stored, but shown in no chart or count.                                                           |
| `WATCHED`    | `Pane`          | A visitor clicks the thumbnail to play a video in the `youtube-single`, `youtube-latest` or `youtube-playlist` code hook. |                                                                                                   |

### How reading time is measured

- A pane is timed while at least 10% of it is in view and the tab is visible.
- The time is reported when the pane leaves view, the tab is hidden, or the page is left.
- Under 7,000 ms, nothing is sent.
- Reports sent while leaving a page use `fetch` with `keepalive`.
- The thresholds are fixed in the browser code. They cannot be changed.
- Reading time never changes what a visitor sees.

### What is not recorded

| Action                                                                   | Recorded?                                |
| ------------------------------------------------------------------------ | ---------------------------------------- |
| Playing a Bunny video, or clicking a seek button                         | No                                       |
| Playing a video in the **YouTube Video** widget inside a pane            | No                                       |
| Clicking an impression link whose action is `goto url` or `goto context` | No                                       |
| Any event when JavaScript is off                                         | No                                       |
| Any event when the visitor's session is not in the server's memory       | No. The event is dropped with a warning. |

## Answer events

When a visitor answers a question, the browser posts to `POST /api/v1/state` with `beliefType=Belief`. The server updates the visitor's answers in memory. If the value changed, it appends a row to the `heldbeliefs` table with the belief, visitor id, verb, object and time. A repeated identical answer adds no row. Unknown belief slugs and values over 128 bytes are refused.

| Verb                                                                                           | Sent by                                                                                               |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `STRONGLY_AGREES`, `AGREES`, `NEITHER_AGREES_NOR_DISAGREES`, `DISAGREES`, `STRONGLY_DISAGREES` | A belief on the `likert` scale.                                                                       |
| `AGREES`, `DISAGREES`                                                                          | A belief on the `agreement` scale.                                                                    |
| `INTERESTED`, `NOT_INTERESTED`                                                                 | A belief on the `interest` scale.                                                                     |
| `BELIEVES_YES`, `BELIEVES_NO`                                                                  | A belief on the `yn` scale, and the **Toggle Belief Widget**.                                         |
| `BELIEVES_TRUE`, `BELIEVES_FALSE`                                                              | A belief on the `tf` scale.                                                                           |
| `IDENTIFY_AS`                                                                                  | The **Identify As Widget**, and the `identifyAs` action. The chosen value is stored as the object.    |
| `UNSET`                                                                                        | The empty first choice of a dropdown, a **Go Back** button, and the step before an `identifyAs` post. |

Any Belief post with a non-empty `beliefObject` is stored as `IDENTIFY_AS`. The server does not check an answer against the belief's scale. See [Beliefs and rules](/reference/beliefs-and-rules/).

Answers are stored for every visitor, whatever the **Remember me in this browser** switch says. The stored history is never compacted.

## `POST /api/v1/state` fields

Form fields:

| Field                          | Value                                                       |
| ------------------------------ | ----------------------------------------------------------- |
| `beliefId`                     | The belief slug, or the id of the pane, page or impression. |
| `beliefType`                   | `Belief`, `Pane`, `StoryFragment` or `Impression`.          |
| `beliefValue`                  | The verb. `""` or `"0"` on a Belief post means unset.       |
| `beliefObject`                 | The value for `IDENTIFY_AS`.                                |
| `duration`                     | Milliseconds on screen, for `GLOSSED` and `READ`.           |
| `paneId`                       | The pane the control is in.                                 |
| `unsetBeliefIds`               | Belief slugs to unset (sent by **Go Back**).                |
| `goBack`                       | `"1"` when sent by **Go Back**.                             |
| `sessionId`, `storyfragmentId` | Sent as fields when the page is being left.                 |

`beliefVerb` is also sent by the Identify As controls. The server ignores it.

Headers: `X-Tenant-ID`, `X-TractStack-Session-ID`, `X-StoryFragment-ID`.

## Live-update stream

Each browser session opens one stream: `GET /api/v1/auth/sse?sessionId=<id>&storyfragmentId=<id>&tenantId=<site>`.

| Event           | When                                                                                                            | Payload                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `connected`     | The stream opens.                                                                                               |                                                                                   |
| `heartbeat`     | Every 30 seconds (`SSE_HEARTBEAT_INTERVAL_SECONDS`).                                                            |                                                                                   |
| `panes_updated` | An answer changed which panes a visitor should see. Sent to every open stream of every session of that visitor. | `{"updates": [{storyfragmentId, affectedPanes, gotoPaneId, CodeHookVisibility}]}` |

| Payload field        | Meaning                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `storyfragmentId`    | The page the update is for. The browser ignores updates for other pages.                                                  |
| `affectedPanes`      | Pane ids to fetch again.                                                                                                  |
| `gotoPaneId`         | A pane to scroll to: the pane just revealed, or the pane a **Go Back** returns to. Sent only to the session that clicked. |
| `CodeHookVisibility` | Code hook panes to show or hide in place.                                                                                 |

Stream limits:

| Limit                            | Value                                                                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Stream cycled after              | 30 minutes (`SSE_CONNECTION_TIMEOUT_MINUTES`)                                                                                        |
| Open streams per site            | 1000 (`MAX_SESSIONS_PER_TENANT`). Above it: 429.                                                                                     |
| Unknown session                  | 404                                                                                                                                  |
| Messages buffered per stream     | 10. Further messages are dropped with a warning.                                                                                     |
| Browser reconnect wait           | A random wait of at least 250 ms and at most 1 s, then at most 2 s, 4 s ... up to 30 s. Starts over after a stream stayed open 60 s. |
| A click while the stream is down | Waits up to 5 s for the stream, then is sent anyway.                                                                                 |

## Browser events

| Event                      | Where                | Fired by                                                                         |
| -------------------------- | -------------------- | -------------------------------------------------------------------------------- |
| `refresh`                  | htmx event on a pane | A `panes_updated` message. The pane fetches `/api/v1/fragments/panes/:id` again. |
| `tractstack:panes-updated` | `window`             | A `panes_updated` message.                                                       |
| `open-modal`               | DOM                  | A `modal` action.                                                                |
| `update-video`             | DOM                  | A `bunnyMoment` action. The Bunny player seeks and plays.                        |

## Funnels (`epinet`)

A funnel (`epinet`) has a `title`, a `promoted` flag and ordered steps. The journey chart under **User Journey Analytics** is built from it. Since 2.19.0 its steps are edited above the chart: [Edit the steps of your journey](/guides/adaptive/edit-your-epinet/). A save, there or through the API, is refused when it breaks one of the rules listed there.

| Step field   | Value                                                             |
| ------------ | ----------------------------------------------------------------- |
| `gateType`   | `commitmentAction`, `conversionAction`, `belief` or `identifyAs`. |
| `title`      | Step name.                                                        |
| `values`     | Verbs, or belief values.                                          |
| `objectType` | `StoryFragment`, `Pane` and so on.                                |
| `objectIds`  | Ids the step is limited to.                                       |
| `beliefSlug` | The belief, for `belief` and `identifyAs` steps.                  |

Every new site has the funnel "My Tract Stack" (promoted), with three steps:

| Step                | Matches                                          |
| ------------------- | ------------------------------------------------ |
| Entered Site        | `StoryFragment` `ENTERED`                        |
| Experienced Site    | `StoryFragment` `PAGEVIEWED`                     |
| Experienced Content | `Pane` `READ`, `GLOSSED`, `CLICKED` or `WATCHED` |

Journey chart node ids have the forms `gate_objectType_verb_contentId` and `gate_slug_value`. Two extra nodes are added: `commitmentAction-Previously-Entered` ("Previously Entered") and `identifyAs-Anonymous-Traffic` ("Anonymous Traffic").

Analytics are grouped by hour. An hour key is `YYYY-MM-DD-HH` in UTC. The dashboard reads up to 674 hours back.

## Known limits

| Fault                                                                                     | Ledger         |
| ----------------------------------------------------------------------------------------- | -------------- |
| Impression clicks are stored but reach no chart, bin or count.                            | C-ANALYTICS-03 |
| The server accepts any verb string for a `Pane` event; there is no list of allowed verbs. | C-ANALYTICS-02 |
| A failed insert of an event is logged and not retried.                                    | C-ANALYTICS-01 |

## Related

- [Beliefs and rules](/reference/beliefs-and-rules/)
- [Actions language](/reference/actions/)
- [HTTP API](/reference/http-api/)
- [Read your analytics](/guides/adaptive/read-analytics/)
- [How measurement works](/how-it-works/measurement/)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)
