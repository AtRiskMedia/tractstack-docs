---
title: A page is a list of panes
description: What is a page made of in Tract Stack, and why does that matter?
type: explanation
reader: site owner first, then developer
sources:
  [
    C-MODEL-01,
    C-MODEL-08,
    C-MODEL-02,
    C-MODEL-03,
    C-MODEL-04,
    C-MODEL-05,
    C-MODEL-06,
    C-MODEL-07,
    C-MODEL-12,
    C-EDITOR-03,
    C-EDITOR-07,
    C-EDITOR-09,
    C-EDITOR-11,
    C-EDITOR-12,
    C-EDITOR-13,
    C-EDITOR-22,
    C-AI-01,
    C-AI-04,
    C-AI-11,
    C-AI-18,
    C-VIDEO-09,
    C-VIDEO-10,
    C-VIDEO-11,
    C-EXTEND-06,
    C-EXTEND-07,
    C-ADAPT-02,
    C-ADAPT-07,
    C-ADAPT-12,
    C-ANALYTICS-02,
    C-ANALYTICS-03,
    C-RENDER-01,
    C-RENDER-04,
    C-RENDER-05,
    C-RENDER-09,
    C-STORYKEEP-06,
    C-STORYKEEP-07,
    C-STORYKEEP-12,
    "MODEL Defaults",
    "01 How the page is decomposed",
    "01 What is unusual item 1",
  ]
needs: nothing; applies to every install mode
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners first, then developers. **Needs:** nothing.

## The idea

A page in Tract Stack is an ordered list of sections. Each section is a pane (**Pane** on screen, as in **Insert Pane here** and **Re-use Pane**). A pane is self-contained: its words, its layout, its show-or-hide rule and its widgets are stored together as one record. So each pane can be written, fed with live data, shown or hidden for a visitor, and measured on its own.

In StoryKeep, pages are the first list under **Content**. These docs say "page".

```text
One page, five panes

  /workshop
  +--------------------------------------------------------------+
  | 1  Intro                   written by hand                    |
  | 2  Two-column offer        written by AI, then edited         |
  | 3  Product grid            fed by a code hook (Shopify)       |
  | 4  "For teams"             shown only to visitors who         |
  |                            answered "team"                    |
  | 5  Contact details         re-used: the same pane is on       |
  |                            other pages too                    |
  +--------------------------------------------------------------+
```

## How it works: one page request

1. A visitor asks for `/workshop`.
2. The server reads the page's list of panes, in order.
3. For each pane, it takes the pane's finished HTML. It uses a stored copy when it has one, and builds it otherwise.
4. It decides whether this visitor should see the pane, from the pane's rule and the visitor's answers.
5. It joins the panes into one complete HTML page and sends it.

The page arrives complete. A reader without JavaScript still gets the content of every pane shown to them. A hidden pane's HTML is in the page too, inside a hidden wrapper.

## The two kinds of pane

- **Standard pane.** Built in the visual editor from blocks: paragraphs, headings, lists, images, buttons, widgets, grids and background art. Each block is styled from a fixed list of style settings, per screen size.
- **Creative pane.** Free-form HTML with its own CSS, made with **Creative Design** or pasted in. You edit its text, images, links and buttons in place. Its structure is fixed, and it has no style panels, no **Magic Paths** and no **Impression**.

You add a pane from **Insert Pane here**, which opens one menu of tiles: **Standard Layout**, **Two-Column Grid**, **Creative Design**, **Design Library**, **Paste HTML**, **Ready-made Block**, **Visual Break** and **Re-use Pane**, with a **Blank Slate** link under them. The first three tiles need a key for Claude, ChatGPT, Gemini or AssemblyAI on the site.

## The four things a pane can be on its own

**Written.** A pane can be written by hand in place, made from a saved design in the design library, or written by AI from a short brief. An AI pane is stored as the editor's own blocks, so you edit it like a hand-made one. A pane can also be written from a moment you marked in a video transcript. Later, that one pane can be rewritten from its moment while the rest of the page stays as it is.

_Example:_ the intro of a video page is written from the whole transcript, and each later pane from one marked moment.

**Fed.** A pane can be a code hook (**Ready-made Block**): a ready-made block whose content is fetched each time the page is requested. Built-in hooks show a list of pages, a featured page, a search box, a journey chart, Shopify products, bookable services and five YouTube views. Store, bookings and YouTube hooks work only while that feature is on.

_Example:_ a product grid pane shows your current Shopify products without you editing the page.

**Shown or hidden.** A pane can carry visibility rules (the **Who sees this** panel, with **Show Content When** and **Hide Content When**). The server applies them for each visitor before the page is sent.

_Example:_ a "For teams" pane is shown only to visitors who chose "team" on a persona button.

**Measured.** The page times how long each pane is on screen. 7 seconds counts as glossed. 42 seconds counts as read. Clicks on buttons and links that carry an action are recorded too. A pane can also carry an impression: a notification that appears in the header once the pane has been seen.

_Example:_ the dashboard shows that visitors read pane 2 and only glossed pane 4.

## A pane on several pages

**Re-use Pane** places an existing pane on another page. It is the same pane, not a copy. When you edit it, it changes on every page that holds it. There is no step to detach a copy. **Re-use Pane** is not offered on context pages.

## A pane with its own address

A context page (**Context Page**) is a single pane served on its own at `/context/<slug>`. You create one with **+ New Context Page** in StoryKeep. It holds exactly one pane. It is included in site search and the sitemap. A visitor gets a **Close** button that leads back to the page they came from.

## What follows from this

- **Only part of a page needs to change.** When a visitor answers a question, the browser fetches only the panes that depend on the answer. See [What happens when a visitor answers](/how-it-works/visitor-answers/).
- **Only part of a page needs to be refreshed in memory.** Each pane's HTML is kept in memory and dropped only when that pane is saved. See [The caches](/how-it-works/caches/).
- **Only part of a page needs to be rewritten.** One section of a video page can be rewritten from its moment. Your hand edits in other panes stay. See [How AI output becomes editable content](/how-it-works/ai-content/).
- **Only part of a page is counted.** Reading time is recorded per pane, not per page. See [How measurement works](/how-it-works/measurement/).

## What made a pane

Since 2.17.0 a pane that an editor step made keeps a record of it: which step (Standard Design, Design Library, Creative Design, Re-Style, Re-Color, Paste HTML, a video page, Rewrite from the moment), which model answered each generation the step ran and whether it was asked a second time, which release's prompts ran, when, and what the check listed as lost. A step that asked no model, such as Paste HTML, is recorded with no model. The pane keeps the last ten, newest first.

The record does not hold what you typed into the step. It says what made the pane, not what was asked.

It is kept beside the pane, in its own table (`pane_meta`), not in the pane's options, because the pane reads are public and send the options whole. Only a signed-in admin or editor is sent it, with the page the editor loads. A pane reused on another page is the same stored pane, so it has the same record. A design saved to the library carries none.

A hand edit does not remove the record. The pane's own changed date says it was touched since.

A section of a first draft also keeps its brief: its part of the plan, its facts, and what was asked since. **Change this section** works from it. Like the record above, it is sent only to a signed-in admin or editor. New in 2.19.0.

## Limits of this design

- Show-or-hide rules are offered only on standard panes of pages. They are not offered on creative panes, context pages or templates.
- The server does not check a pane's stored record against a schema. The save accepts any JSON.
- There are no revisions. A new page is a draft until it is published (since 2.18.0); after that a save is live at once. Nothing detects two people editing the same page.
- A page is one flat list. Pages do not nest, and a page address is one segment, such as `/workshop`.
- A pane holds at most one code hook.
- **Delete Pane** takes a pane off the page. The pane stays stored. **Content** > **Sections** lists panes not linked to any page for deletion. Context pages are listed there as unused too, and can be selected and deleted with the rest.
- A hidden pane's full HTML is in the page source, so hidden text can be read in view-source and by crawlers.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Page: table `storyfragments`; `storyfragment` in the API. Its panes: `storyfragment_panes(storyfragment_id, pane_id, weight)`. A save deletes the page's rows and writes them again with `weight` as the position.
- Pane: table `panes`. Everything except id, title and slug is one JSON document in `panes.options_payload`: `bgColour`, `isDecorative`, `codeHookTarget`, `codeHookPayload`, `heldBeliefs`, `withheldBeliefs`, and either `nodes` (a standard pane) or `htmlAst` (a creative pane).
- Context page: `is_context_pane = 1`, served by `/context/<slug>`.
- Editor routes: `/<slug>/edit`, `/context/<slug>/edit`.
- Save APIs: `POST /api/v1/nodes/panes/bulk`, `PUT /api/v1/nodes/storyfragments/:id/complete`.
  :::

## Related

- [Add and arrange panes](/guides/pages/add-and-arrange-panes/)
- [Database tables](/reference/database-tables/)
- [Words used in these docs](/start/glossary/)
