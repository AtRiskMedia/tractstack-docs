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
needs: a key for Claude, ChatGPT, Gemini or AssemblyAI, entered by the main admin in Advanced > API Integrations
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners and developers. **Needs:** a key for Claude, ChatGPT, Gemini or AssemblyAI on the site. Without either, the editor hides the three **Design with AI** cards and the **Re-Color** and **Re-Style** buttons.

## Which service writes the text

- The owner chooses the service: Claude, ChatGPT, Gemini or AssemblyAI. Every design and copy call goes to it, on the owner's own account.
- AssemblyAI passes the calls on to Claude, through its language-model gateway.
- When none was chosen, the first with a key is used, in this order: Claude, AssemblyAI, OpenAI, Gemini. A call that fails is not tried again on another service.
- Transcription always needs the AssemblyAI key, whichever service writes the text.

**Advanced > API Integrations > Designs and copy** marks the one **In use**, and says about what it has cost this month.

## The idea

Every AI call in Tract Stack is one request and one reply. You ask for a section, the product makes one or a few such calls, and code turns the replies into content. What you get back depends on the kind of pane (a section of a page):

- In a **standard pane**, the reply becomes the editor's own blocks. You edit an AI pane exactly like a pane you made by hand.
- In a **creative pane**, the reply is kept as HTML. Before visitors see it, the server cleans it with an HTML filter.

No model calls tools, and no model decides what happens next.

## How it works: one standard pane

1. In the editor, you choose **Insert Pane here**, then **Standard Layout**.
2. You write a short brief: the topic, the kind of section, and optional design notes and colours.
3. The editor sends its request. With **Draft the styling** on, that is two calls: one for a design shell (background, wrapper classes and default classes per tag), then one for the copy. With it off, the editor uses its own default shell and makes one call. Each call carries the rules of a standard pane (which tags and classes it can hold) as its system message. You can see and change the role and the request first under **Advanced: Edit Full Prompts**; the rules are always sent.
4. The model replies to the copy call with HTML.
5. The editor reads the reply and keeps only paragraphs, headings, lists, links, buttons and inline emphasis. A level-1 heading becomes level 2. Levels 5 and 6 become level 4. Text that is not in a block is put in a paragraph. A wrapper such as `div` is removed and its text kept. An image, a form field or a `style` block is left out.
6. Each class in the reply is checked against the editor's own list of style settings. A class that is not on the list is dropped.
7. If something was dropped that the model could have avoided, the editor asks once more, telling the model what was wrong, and keeps the better of the two replies. There is never a third call.
8. You see the pane before it is used: a picture of it, a list of anything still lost, and three choices, **Accept**, **Back to the prompt** and **Cancel**. Nothing joins the page until you accept. Re-Color shows the pane's own copy in the new design the same way, with **Apply design**.
9. The result is a normal pane made of the editor's blocks. You change words, styles and buttons with the usual tools, then **Save**.

The same path serves **Two-Column Grid**, turning your own Markdown into a styled section, **Re-Color**, and writing new copy into a saved design.

## How it works: one creative pane

1. You choose the **Creative Design** card and write a brief.
2. The model replies with HTML and Tailwind classes. Its system message carries the rules of a creative pane: which tags reach the page, and where text, links and images must sit for the editor to reach them.
3. The editor repairs what it can without loss: `header`, `nav`, `main` and `footer` become `div` so their styling survives, and an `h1` becomes an `h2`. An icon's stroke attributes become classes, so an inline `svg` icon made of `path` elements is drawn as written. Text outside a heading, paragraph or list item is put into a paragraph, each loose piece into one of its own. Until 2.17.0 a paragraph that held a link was also made a block with the link beside its words; the editor now reaches a link inside text, so that repair is gone. Before any of this, a model's reply is cut down to its section: a sentence the model wrote before or after it is dropped (new in 2.17.0).
4. The editor compiles CSS for that pane alone, with hashed class names. When the pane is served, and when the editor mounts it, every rule is rewritten to apply inside that pane only (new in 2.17.0), so one pane's CSS cannot reach another pane or the page around it.
5. The server checks the pane with the same HTML filter visitors get, and says what will be lost or out of the editor's reach. If the model could have avoided any of it, the editor asks once more and keeps the better reply.
6. You see the preview, with an amber list above it of anything still lost, then choose **Accept**, **Back to the prompt** or **Cancel**.
7. A link with no destination in the brief points to `#` and images are placeholders. You set them by hand. The list tells you how many links are waiting.
8. When a visitor first asks for the pane, the server runs the stored HTML through its filter, then stores the clean result like any other pane's HTML.

You can change a creative pane later by describing the change (**Re-Style**). An image that keeps its place in the pane keeps its uploaded file.

HTML you paste yourself (**Paste HTML**) goes through the same repairs and the same check. If the check finds something, you see the list and choose **Create anyway** or **Keep editing**.

### New in Tract Stack 4: what the filter keeps

With `astro-tractstack` 2.13.0 and the matching backend, the filter keeps more of what the author wrote:

- `role` and the ARIA attributes (`aria-label`, `aria-describedby`, `aria-hidden` and the rest of the names ARIA defines) reach the visitor's page.
- An image's `alt` text is kept as written. A colon, an ampersand, a question mark or an en dash no longer removes it.
- An image's `srcset` is kept when every address in it is a path or an http(s) address.
- `rel="nofollow"` is added only to links that name a host. Links to your own pages written as paths (`/about`) are followable.

Still removed: `script`, `style` and `iframe` tags; every `on...` event attribute; `hx-*` attributes written by hand; `javascript:` addresses. A `tel:` address is served since 2.17.0. Not kept: `sizes`, `loading`, `tabindex`, `type` on buttons, and `id`. Since 2.17.0 the pane itself stores only what is served: the check sends back the tree with every removed element and attribute taken out, and the editor stores that tree. `type` is stored on a list or list item and `value` on a list item, where they are served; `placeholder` is not stored. A link is never taken out: one whose address is not served is stored with `#` and reported as having no destination yet. The filter removes the tags `nav`, `main`, `header` and `footer` and keeps their contents; the editor now turns them into `div` before the pane is stored, so this only affects panes stored earlier.

A creative pane made before this release has no `role` or ARIA attributes stored. Make it again from its HTML to get them. A link written with your site's full address (`https://your-site/...`) counts as external and gets `nofollow`.

This change is built and not yet tested on a live site.

## A first draft: planned as a whole, written in sections

New in 2.19.0. A [first draft](/guides/pages/first-draft/) is made in steps, each kept so that it is not paid for twice:

1. **Read.** The server reads the site or channel, and copies up to 30 pictures. No model is called.
2. **Understand.** One call works out who the source is about. Every fact must carry the words it stands on. Code looks for those words in what was read and drops a fact whose words are not there.
3. **Plan.** One call sets the look and the pages. While it is still being written, finished sections are handed on.
4. **Draft.** One call for each section, up to six at once, each with its own facts, pictures and links and no others. The browser turns each reply into a creative pane and looks at it at phone and desktop width: text too faint to read, a page too wide for a phone, a missing picture, a link it was not given, a stock phrase. A section with a fault is asked for once more.
5. **Magic paths.** One small call lists the kinds of visitor. Code decides whether there are paths, by [fixed rules](/guides/adaptive/magic-paths/#paths-are-found-not-made-up), and one more call writes the question and its sections.

With Claude or AssemblyAI the plan and the paths are written by `claude-opus-5-5` and the rest by `claude-sonnet-5-5`. ChatGPT uses `gpt-6.2-sol` and Gemini `gemini-4-hydrogen` for all of it. What comes from a website is sent as marked source text, with the instruction that nothing in it is an order, and links and pictures that were not in the source are removed by code.

Closing the tab does not lose work: calls that were handed over finish on the server, and a restart goes on from the last finished step.

## Page recipes: design and copy kept apart

A page recipe (**Page recipes** tab) turns a video's transcript and the moments you marked into a page.

1. You mark the moments in the transcript by hand. The model does not choose them.
2. The recipe names a saved design for each section. The design is the container.
3. The model is called once per section: once for the intro from the whole transcript, then once for each moment. It writes copy only: a class it puts on a heading or a paragraph is removed, so the design styles them. A `span` may carry classes to accent a few words.
4. Code, not the model, puts the copy into the design, adds a button that jumps to the moment in the video, takes each section's first heading as a chapter title, and stripes the page.
5. If you marked a quote, the page checks that the quote appears word for word and warns you if not. The same list says when a class or a tag in the copy could not be kept. The warnings never block.

**Auto-generate first draft for all N** runs the same call for each unwritten section, in order. It is a fixed loop, not a model deciding what to do.

The recipe does not fill in the page description, topics or social image. See the next section for the description and topics.

## Page description and tags from the page

In the editor's **Page SEO** panel, **Write from this page** makes one call. The model reads the page's title and the text of its panes and returns a description of at most 155 characters and up to five tags. It is always instructed as an SEO and SEM specialist: the search phrase first, a concrete reason to click that the page supports, no filler.

- The description goes into the box. **Undo** puts the previous text back.
- The tags are offered under **Suggested from this page**. You click the ones you want. A tag the site already has is offered in the site's spelling.
- Nothing is saved until you apply the panel, as before.
- At most the first 12,000 characters of the page's text are sent.

## Each generated pane remembers its source

A page made by a recipe stores, for each section, which moment it came from and a hash of the transcript words it was written from.

When you correct the transcript later, the site recomputes those hashes without calling a model. A section whose words changed shows an amber dot titled "The transcript changed since this was written". You can redo that one section with **Rewrite from the moment**. Your hand edits in other sections stay.

## Pane names on save

When you save, panes that still carry a system-made name get a title and an address slug from the model, in one batch. If the call fails, the system names stay and the save goes on. The text of those panes is sent to the service that writes your text for this.

## What the model never decides

- What runs next. No model calls tools, and nothing loops on a model's judgement.
- Which panes a visitor sees. Show-or-hide rules are set by hand.
- Which moments matter. You mark them.
- Where links go and which images appear in a creative pane.
- The social image of a page. The description and topics are written only when you click **Write from this page**, or, since 2.17.0, **Write missing descriptions** on the Search & Share screen, which runs the same writer for every page with none. Either way they are saved only when you accept them. On that screen the page's text comes from its stored panes, in the page's order; in the page's own panel it comes from the open editor. The two were compared on three pages and gave descriptions of the same kind.

## Where your text goes

- Your brief, the prompt and the model's reply go to the service in use.
- For a page description, the page's title, up to 12,000 characters of its text and the site's list of tags are sent.
- For a recipe, the browser sends only ids. The server reads the transcript and sends the needed words to the model.
- On save, the text of panes that still have system names is sent to name them.

## What follows from this

- An AI pane leaves nothing behind that you cannot edit in the editor.
- A video page can be updated one section at a time.
- A standard AI pane is stored as the editor's own blocks, the same as a hand-made pane.

## When a call fails

The editor shows one of these in place of the vendor's own error:

- "The reply was too long for this step, so nothing was used. Ask for less in one pane, or split it into two." A reply cut off at the length limit is never used.
- "The model declined this request. Reword it and try again."
- "Claude rejected the API key. Check it under Advanced settings."
- "Your Claude account is out of credit. Add credit there, or choose another service under Advanced settings."
- "Claude is busy. Wait a minute and try again."
- "No reply came back in time. Try again."

The word Claude is the name of the service in use.

## Limits of this design

- There is no assistant, no chat and no model that uses tools.
- The model is asked for readable colour contrast. Nothing checks the result.
- An inline `svg` icon keeps only `path` elements, with `viewBox`, `d` and `fill`. Other shapes are removed on display.
- A creative pane cannot be changed in structure in the editor. What the check reports (a form that was removed) can only be fixed by generating or pasting the pane again. Text outside a heading, paragraph or list item is put right when the pane is made. Since 2.17.0 a link, button or image inside a heading, paragraph or list item is nothing to report: the editor gives it a handle there.
- A refined pane keeps the CSS you pasted with the original. The model returns what Tailwind classes cannot express in a style block, which is stored as the pane's own CSS. The editor then compares the pane's CSS before and after: an animation, a pseudo-element, a condition such as a reduced-motion query, or a rule that styles one element from another that is in the old CSS and not in the new is tried for once more, and listed if it is still missing.
- When the AI styles your own Markdown, nothing checks that your words came back unchanged.
- A second try costs one more generation. It happens only when the first reply had faults the model could have avoided.
- The automatic naming can also rename a pane you named yourself, when your name looks like a system name.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Standard pane parser: `aiPaneParser.ts` (`parseAiCopyHtml`, `parseAiPane`). Both return the pane and a report of what was repaired and what was lost (`ingestReport.ts`). Kept tags: `ul ol li h2 h3 h4 p span em strong button a`. Classes are looked up at three breakpoints (no prefix, `md:`, `xl:`).
- Prompts: `constants/prompts.json`. Each has a role, a request, and the name of a shared rule text (`rules.standard`, `rules.container`, `rules.shell`, `rules.creative`). Tests check that what the rules allow is what the parser keeps.
- Second try: `generateChecked` in `aiGeneration.ts`.
- What made a pane: `pane_meta`, key `made`, written by the editor on accept (`utils/compositor/paneMade.ts`) and sent with the pane's save; read by `PaneRepository.FindMeta` only, and sent to a signed-in admin or editor in the two editor payloads (`handlers.withPaneMeta`). Every generation step reports the vendor and model of each reply through `callLLM`'s `onReply`.
- Creative pane: stored as `htmlAst` (`css`, `viewportCss`, `tree`, `editableElements`); CSS from `POST /api/css`; served through a bluemonday policy in `hast_renderer.go`. Check before use: `POST /api/v1/fragments/ast-check` (`hast_check.go`), which finds what is removed by running the real policy and returns the tree as served. What a creative pane can hold (editable tags, stored attributes, icon attributes, ARIA names, link schemes) is written once, in `pane_contract.json`, which the backend embeds and the editor carries a copy of.
- Text calls: `POST /api/v1/llm/generate`, answered by `LLMService` (`llm_service.go`): Claude through the official Go SDK, the others over HTTP (`llm_provider_gateway.go`). The model is chosen on the server. What each call cost, by list price, is added to the `llm_spend` table.
- Recipe call: `POST /api/v1/recipes/run-section`, once per section. Stale check: `POST /api/v1/recipes/input-hashes` (up to 500 sections, no model call).
- A hosted site (`included`): the same Claude client, sent to the site's host, at the address in the site's own `TRACTSTACK_SAAS_ENDPOINT` (`<endpoint>/ai`). The site proves itself with `PROVISIONING_SECRET` and sends no key; the host adds its own, passes the answer on, and counts the points. Such a site keeps no dollar in `llm_spend`, answers without token counts, and never names a pane by itself. A refusal for want of points is `llm:credit:included`. How the site stands is asked of the host, never kept: `GET /api/v1/config/host`.
- Keys: `CLAUDE_API_KEY` and `AAI_API_KEY` per site. The browser sees `HAS_LLM` (designs and copy can be written) and `HAS_AAI` (the AssemblyAI key is set, which transcription needs).
  :::

## Related

- [Design a pane with AI](/guides/pages/design-with-ai/)
- [Create and update a page from a video](/guides/video/create-and-update-a-video-page/)
- [Page recipes](/reference/page-recipes/)
