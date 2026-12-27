---
title: What happens when a visitor answers
description: How does a Tract Stack page change, without reloading, when a visitor answers a question?
type: explanation
reader: site owner first
sources:
  [
    C-ADAPT-02,
    C-ADAPT-05,
    C-ADAPT-07,
    C-ADAPT-08,
    C-ADAPT-09,
    C-ADAPT-10,
    C-ADAPT-13,
    C-ADAPT-14,
    C-ADAPT-15,
    C-RENDER-01,
    C-RENDER-05,
    C-RENDER-06,
    C-RENDER-07,
    C-SESSION-01,
    C-SESSION-02,
    C-SESSION-05,
    C-WEBPRESS-05,
    C-EDITOR-02,
    "01 What is unusual items 2 and 3",
    "ADAPT For the docs",
  ]
needs: nothing; applies to every install mode
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners. **Needs:** nothing.

## The idea

A visitor answers a question on your page: they pick from a dropdown, flip a switch, or click a persona button. The server records the answer and works out which panes (sections of a page) depend on it. It then tells the visitor's browser which panes changed. The browser fetches only those panes and swaps them in place. The rest of the page does not move, and nothing reloads.

The questions are the ones you define as beliefs (**Visitor questions** tab in **Content**). The rules are the ones you set on each pane in the **Who sees this** panel.

```text
  Browser                                         Server
     |                                              |
     | 1  answer: "team"  ------------------------> |
     |                                              | 2  record the answer for this visitor
     |                                              | 3  find the panes that depend on it
     | <------------------------ 4  "panes 4 and 7 changed"
     |                          (sent to every open tab of this visitor)
     | 5  fetch pane 4, fetch pane 7  ------------> |
     | <------------------------ 6  HTML of pane 4 and pane 7
     |                                              |
     | swap the two panes, scroll to pane 4         |
```

## How it works: one click

1. **The visitor clicks a persona button.** This is a button in an **Identify As Widget**. The same path runs for the **Belief Widget** (a dropdown), the **Toggle Belief Widget** (a switch) and **Interactive Disclosure** (a grid of cards).
2. **The browser sends the answer** to the server. The page does not wait or reload.
3. **The server records the answer against the visitor.** Answers belong to the visitor, not to one page. Each question holds one answer at a time: a new answer replaces the old one. Every change is also written to the site's database.
4. **The server looks up which panes depend on that answer.** It keeps, for each page, a list of the rules and widgets that use each question. It finds every pane, on every page, whose rule or widget uses the question that changed.
5. **The server tells every open tab of that visitor which panes changed.** Each tab keeps one live connection to the server. If the visitor has your site open in three tabs, all three hear about the change.
6. **Each tab fetches only those panes and swaps them in.** A pane that is now shown appears. A pane that is now hidden disappears. A widget pane is rebuilt to show the visitor's current answer.
7. **The page scrolls to what appeared.** The server compares what was visible before and after the answer. The first pane that was hidden and is now shown becomes the scroll target. Only the tab where the visitor clicked scrolls.
8. **"Go Back" reverses it.** A pane revealed by an answer gets a round **Go Back** button. It takes back the answers that opened the pane. The server finds the nearest pane that gave one of those answers and the page scrolls back to it.

## Why the first page load is already right

The server decides which panes a visitor sees before it sends the page. A returning visitor who answered "team" last time, and whose cookies are still valid, gets the "team" panes in the first HTML. There is no moment where the default page shows first and is then corrected in the browser.

This also works across pages. If two pages use the same question, an answer given on one page is already applied when the visitor opens the other.

## What a search engine sees

A crawler arrives with no answers. It gets the page a first-time visitor gets.

A pane that is not shown is still in that HTML. It is wrapped in a block the browser does not display (`display:none`). So a crawler, or anyone who views the page source, can read hidden panes.

A crawler that sends no cookies starts a new visitor session on every page it fetches. Since 2.19.0 the session is kept in memory only, and nothing is written to the database until the page reports an event.

## When the connection drops

- The live connection reconnects by itself. It waits a short random time, then longer after each failure, up to 30 seconds between tries.
- Before it reconnects, the browser checks that its session is still known. After a server restart, the session is rebuilt from the visitor's cookie, with the same answers.
- A click made while the connection is down waits up to 5 seconds for it to come back. After 5 seconds the click is sent anyway.
- The server sends a heartbeat every 30 seconds and starts each connection fresh after 30 minutes.
- When a visitor returns to a page with the Back button and their answers changed meanwhile, the page reloads.

## What follows from this

- A page can serve many kinds of visitor from one address, and each sees a fitting version on first load.
- Answers follow the visitor across tabs and across a server restart. How long they last is covered in [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/).
- An answer costs at most one fetch per changed pane, not a page load. A code-hook pane is shown or hidden in place, with no fetch.

## Limits of this design

- Rules are made by hand, one pane at a time. They match exact answer values. "Agree or stronger" cannot be expressed. No model decides what a visitor sees.
- Reading time is recorded, and it never changes what is shown.
- A hidden pane's HTML is in the page source. Do not use show-or-hide rules for anything secret.
- When one answer reveals several panes at once, the page scrolls to one of them. It is not guaranteed to be the topmost.
- A pane with only a **Hide Content When** rule gets no **Go Back** button.
- There is no preview of what a visitor with given answers sees. The editor shows the page at three widths only.
- The server does not check an answer against the question's scale. It accepts any value up to 128 bytes for a question that exists.
- The server searches for affected panes only on pages whose rule list is held in memory. That list is rebuilt when a page is saved, at warm-up and by a background queue.
- A pane fetch gives up after 60 seconds.
- Each tab's connection holds 10 waiting messages. If more arrive before the tab reads them, the extra messages are dropped.
- Each site allows 1000 open live connections by default (`MAX_SESSIONS_PER_TENANT`). Over that, a new connection is refused.
- The visitor's browser must be able to reach the backend server directly.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Answer: `POST /api/v1/state`, with headers `X-Tenant-ID`, `X-TractStack-Session-ID`, `X-StoryFragment-ID`.
- Live connection: Server-Sent Events at `GET /api/v1/auth/sse?sessionId=&storyfragmentId=&tenantId=`. Events: `connected`, `heartbeat`, `panes_updated`. The payload of `panes_updated` lists `affectedPanes`, `gotoPaneId` and `CodeHookVisibility` per page.
- Pane fetch: `GET /api/v1/fragments/panes/:id`, swapped with htmx 4.0.2.
- Rules on a pane: `heldBeliefs` (show) and `withheldBeliefs` (hide). Reserved keys `MATCH-ACROSS`, `LINKED-BELIEFS`.
- Answer log: table `heldbeliefs`. Server code: `belief_broadcast_service.go`, `belief_registry_service.go`, `scroll_target_service.go`; browser code: `client/app.js`, `client/view.js`.
- Settings: `MAX_SESSIONS_PER_TENANT` (1000), `SSE_HEARTBEAT_INTERVAL_SECONDS` (30), `SSE_CONNECTION_TIMEOUT_MINUTES` (30).
  :::

## Related

- [Beliefs and rules](/reference/beliefs-and-rules/)
- [Widgets](/reference/widgets/)
- [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/)
- [A page is a list of panes](/how-it-works/panes/)
