---
title: How AI output becomes editable content
description: What does the AI in Tract Stack actually do, and what do you get back?
type: explanation
reader: site owner, developer
sources:
  [
    C-AI-01,
    C-AI-02,
    C-AI-03,
    C-AI-04,
    C-AI-05,
    C-AI-06,
    C-AI-08,
    C-AI-09,
    C-AI-10,
    C-AI-11,
    C-AI-13,
    C-AI-16,
    C-AI-17,
    C-AI-18,
    C-AI-19,
    C-MODEL-16,
    C-VIDEO-07,
    C-VIDEO-09,
    C-VIDEO-10,
    C-VIDEO-11,
    C-RENDER-03,
    C-RENDER-04,
    C-RENDER-11,
    C-WEBPRESS-12,
    C-ADAPT-02,
    "AI Summary",
    "AI Defaults",
    "01 What is unusual item 7",
    "01 Contradiction 2",
    "fix A3 (Built, not smoke-tested)",
  ]
needs: an AssemblyAI key, entered by the main admin in Advanced > API Integrations
checked: 2026-12-13, branch four
---

**For:** site owners and developers. **Needs:** the site's AssemblyAI key. Every AI call goes through AssemblyAI with that key. There is no other model key. Without it, the editor hides the three **Design with AI** cards.

## The idea

Every AI call in Tract Stack is one request and one reply. You ask for a section, the product makes one or a few such calls, and code turns the replies into content. What you get back depends on the kind of pane (a section of a page):

- In a **standard pane**, the reply becomes the editor's own blocks. You edit an AI pane exactly like a pane you made by hand.
- In a **creative pane**, the reply is kept as HTML. Before visitors see it, the server cleans it with an HTML filter.

No model calls tools, and no model decides what happens next.

## How it works: one standard pane

1. In the editor, you choose **Insert Pane here** > **+ Design New**, then the **Standard Layout** card.
2. You write a short brief: the topic, the kind of section, and optional design notes and colours.
3. The editor sends its request. With **Style with AI** on, that is two calls: one for a design shell (background, wrapper classes and default classes per tag), then one for the copy. With it off, the editor uses its own default shell and makes one call. You can see and change the full prompts first under **Advanced: Edit Full Prompts**.
4. The model replies to the copy call with HTML.
5. The editor reads the reply and keeps only paragraphs, headings, lists, links, buttons and inline emphasis. A level-1 heading becomes level 2. Levels 5 and 6 become level 4. Any other tag is removed and its text kept.
6. Each class in the reply is checked against the editor's own list of style settings. A class that is not on the list is dropped.
7. The result is a normal pane made of the editor's blocks. You change words, styles and buttons with the usual tools, then **Save**.

The same path serves **Two-Column Grid**, turning your own Markdown into a styled section, **Re-Color**, and writing new copy into a saved design.

## How it works: one creative pane

1. You choose the **Creative Design** card and write a brief.
2. The model replies with HTML and Tailwind classes.
3. The editor compiles CSS for that pane alone, with hashed class names.
4. You see a preview through the same HTML filter visitors get, then choose **Accept**, **Redo with same params** or **Cancel**.
5. Links in the reply point to `#` and images are placeholders. You set them by hand.
6. When a visitor first asks for the pane, the server runs the stored HTML through its filter, then stores the clean result like any other pane's HTML.

You can change a creative pane later by describing the change (**Re-Style**).

### New in Tract Stack 4: what the filter keeps

With `astro-tractstack` 2.13.0 and the matching backend, the filter keeps more of what the author wrote:

- `role` and the ARIA attributes (`aria-label`, `aria-describedby`, `aria-hidden` and the rest of the names ARIA defines) reach the visitor's page.
- An image's `alt` text is kept as written. A colon, an ampersand, a question mark or an en dash no longer removes it.
- An image's `srcset` is kept when every address in it is a path or an http(s) address.
- `rel="nofollow"` is added only to links that name a host. Links to your own pages written as paths (`/about`) are followable.

Still removed: `script`, `style` and `iframe` tags; every `on...` event attribute; `hx-*` attributes written by hand; `javascript:` addresses. Not kept: `sizes`, `loading`, `tabindex`, `type` on buttons, and `id`. The tags `nav`, `main`, `header` and `footer` are removed and their contents kept.

A creative pane made before this release has no `role` or ARIA attributes stored. Make it again from its HTML to get them. A link written with your site's full address (`https://your-site/...`) counts as external and gets `nofollow`.

This change is built and not yet tested on a live site.

## Page recipes: design and copy kept apart

A page recipe (**Page recipes** tab) turns a video's transcript and the moments you marked into a page.

1. You mark the moments in the transcript by hand. The model does not choose them.
2. The recipe names a saved design for each section. The design is the container.
3. The model is called once per section: once for the intro from the whole transcript, then once for each moment. It writes copy only.
4. Code, not the model, puts the copy into the design, adds a button that jumps to the moment in the video, takes each section's first heading as a chapter title, and stripes the page.
5. If you marked a quote, the page checks that the quote appears word for word and warns you if not. The warning never blocks.

**Auto-generate first draft for all N** runs the same call for each unwritten section, in order. It is a fixed loop, not a model deciding what to do.

The model does not fill in the page description, topics or social image.

## Each generated pane remembers its source

A page made by a recipe stores, for each section, which moment it came from and a hash of the transcript words it was written from.

When you correct the transcript later, the site recomputes those hashes without calling a model. A section whose words changed shows an amber dot titled "The transcript changed since this was written". You can redo that one section with **Rewrite from the moment**. Your hand edits in other sections stay.

## Pane names on save

When you save, panes that still carry a system-made name get a title and an address slug from the model, in one batch. If the call fails, the system names stay and the save goes on. The text of those panes is sent to AssemblyAI for this.

## What the model never decides

- What runs next. No model calls tools, and nothing loops on a model's judgement.
- Which panes a visitor sees. Show-or-hide rules are set by hand.
- Which moments matter. You mark them.
- Where links go and which images appear in a creative pane.
- The page description, topics and social image of a video page.

## Where your text goes

- Your brief, the prompt and the model's reply go through AssemblyAI's gateway.
- For a recipe, the browser sends only ids. The server reads the transcript and sends the needed words to the model.
- On save, the text of panes that still have system names is sent to name them.

## What follows from this

- An AI pane leaves nothing behind that you cannot edit in the editor.
- A video page can be updated one section at a time.
- A standard AI pane is stored as the editor's own blocks, the same as a hand-made pane.

## Limits of this design

- There is no assistant, no chat and no model that uses tools.
- Classes and tags the editor drops from a reply are not reported to you.
- The model is asked for readable colour contrast. Nothing checks the result.
- A creative pane can carry a second `h1` on the page. Nothing maps it to a lower level.
- A reply cut off at the model's length limit is accepted as it is.
- When the AI styles your own Markdown, nothing checks that your words came back unchanged.
- A `$&` in text you type into a prompt step corrupts the prompt.
- One vendor key: AssemblyAI. **Re-Style** and **Re-Color** are shown even without the key; **Re-Color** then answers with the error "assembly AI API key not configured".
- The automatic naming can also rename a pane you named yourself, when your name looks like a system name.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Standard pane parser: `aiPaneParser.ts` (`parseAiCopyHtml`). Kept tags: `ul ol li h2 h3 h4 p span em strong button a`. Classes are looked up at three breakpoints (no prefix, `md:`, `xl:`).
- Creative pane: stored as `htmlAst` (`css`, `viewportCss`, `tree`, `editableElements`); CSS from `POST /api/css`; served through a bluemonday policy in `hast_renderer.go`.
- Recipe call: `POST /api/v1/recipes/run-section`, once per section. Stale check: `POST /api/v1/recipes/input-hashes` (up to 500 sections, no model call).
- Key: `AAI_API_KEY` per site; the browser sees `HAS_AAI`.
  :::

## Related

- [Design a pane with AI](/guides/pages/design-with-ai/)
- [Create and update a page from a video](/guides/video/create-and-update-a-video-page/)
- [Page recipes](/reference/page-recipes/)
