---
title: Design a pane with AI
description: How do I have a pane written or designed from a brief?
type: how-to
reader: site owner
sources:
  - C-AI-01
  - C-AI-02
  - C-AI-03
  - C-AI-04
  - C-AI-05
  - C-AI-06
  - C-AI-08
  - C-AI-13
  - C-AI-17
  - C-AI-18
  - C-AI-19
  - C-TENANCY-10
  - C-EDITOR-11
  - C-EDITOR-12
  - C-MODEL-16
  - fixes/01-A3
needs: A key for Claude, ChatGPT, Gemini or AssemblyAI on the site. All install modes.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners signed in as admin or editor.

:::note[Needs]

- **Service:** Claude, ChatGPT (OpenAI), Gemini (Google) or AssemblyAI. One key is enough.
  - Calls go through your own account with the service you choose.
  - AssemblyAI passes them on to Claude.
- **Who enters it:** the main admin, in StoryKeep under **Advanced > API Integrations**.
  - **Designs and copy.** Choose a service, paste its key, and click **Save the key**. The key is checked with the service first: one it does not accept is not stored. **Remove key** takes it away again.
  - **AssemblyAI (transcription)**, field **API Key**. This key is needed for video transcription whichever service writes the text.
- **Which is in use:** the one marked **In use**. With keys for several, choose another and click **Use**. A call that fails is not tried again on another service.
- There is no switch for AI writing under **Capabilities**; a key alone turns it on.
- **Without either key:** the three **Design with AI** cards and the **Re-Color** and **Re-Style** buttons are hidden, and a notice shows in place of the cards.
- **What leaves the site:** your brief, design notes, colours and any text you paste go to the service in use when you generate. For a re-style, the pane's current HTML and CSS go too. When you save a page, the text of panes that still have a system name goes there to be named (see below).
  :::

Each call to the model is one request and one reply. Some steps make two or three calls in a fixed order. There is no chat assistant, and the model cannot act on the site. The reply becomes a pane you edit like any other. A pane is a section of a page.

To begin with whole pages made from your website or channel, see [Start from what you have](/guides/pages/first-draft/). In a section drafted that way the purple button is **Change this section**, and **Creative Design** has a switch **In this page's look**.

## Write a standard pane from a brief

1. Click **Insert Pane here**.
2. Choose **Standard Layout** (one column) or **Two-Column Grid**.
3. Choose a **Section Type**: "Hero Section (Standard)", "Article Intro (Standard)", "Article Body (Standard)" or "Section Header (Standard)".
4. Choose **Write a prompt** and type the topic. For **Two-Column Grid**, write a brief for each column.
5. To let AI pick the colours and layout, turn on **Draft the styling** and fill **Design Notes** and **Customize Colors**. With it off, the site's plain default style is used.
6. Click **✨ Generate Pane** (or **Create Pane**).
7. If the reply held something a standard pane cannot keep, the editor first asks the model once more ("Fixing 3 things in the first draft.").
8. The pane is shown as a picture before it joins the page, with a list above it of anything that was still lost. Click **Accept** (✓) to insert it, **Back to the prompt** (↻) to return to the form with what you entered, or **Cancel** (✗) to drop it.
9. Click **Save** in the editor header.

A two-column pane is one column on mobile and two from tablet width up.

## Style your own words without rewriting them

1. In **Standard Layout** or **Two-Column Grid**, choose **Provide Copy (Markdown)**.
2. Paste your Markdown.
3. Turn on **Draft the styling** to have AI choose the styling. The request tells the model not to change the words. With **Draft the styling** off, no outside call is made: your Markdown is converted in the browser.

Nothing checks that the words came back unchanged. Read the result.

## Make a free-form creative pane

1. Click **Insert Pane here**, then **Creative Design**.
2. Fill **Topic / Content Brief**. **Design Notes (Optional)** and **Customize Colors** are optional.
3. Click **Generate**. The result is shown as visitors will see it. An amber list above it names anything that will be lost on the page or that the editor cannot reach later, for example "A form was removed. Creative panes can't hold forms." One thing is put right for you and not listed: text outside a heading, paragraph or list item is put into a paragraph so you can edit it. That does not change what a visitor sees. Until 2.17.0 a link, button or image inside a heading or list item was listed as out of reach, and a paragraph that held a link was made a block with the link beside its words; since 2.17.0 the editor gives a link, button or image its ✎ handle wherever it sits, so neither is needed. Each loose piece of text gets a paragraph of its own, so lines that a column or a grid kept apart stay apart (before 2.17.0 they could be joined into one line). If the model writes a sentence before or after the section, that sentence is cut off before the reply is read (new in 2.17.0); before, a tag named in such a sentence could swallow the section's outer element.
4. Click **Accept** to add the pane, **Back to the prompt** to return to the form with what you entered, or **Cancel** to drop it. You can accept a pane with warnings.
5. Set the links and images by hand. A link whose destination the brief did not give points to `#`, and every picture is a placeholder. Hover each one, click its ✎ handle, and set it in the link panel or the image panel. The link panel has a **Label** field for the words of a link or button (new in 2.17.0). It is shown when the words are one piece of plain text; a link whose words are partly styled, or that holds only an image, has no Label field.
6. Click **Save**.

In a creative pane you can type into headings, paragraphs and list items. A link, button or image inside one keeps everything it has while you type around it. If you delete all the words of a link or button, or select and delete an image, it is removed, and a note on the pane says so; **Undo** brings it back. Text pasted from another page or a document is stored without anything the live page would remove. **Fixed in 2.17.0:** editing the words of a heading or list item that held a link used to leave that link dead for visitors (it was stored with the editor's own click guard). A link already stored that way is repaired the next time its pane is edited or saved. The layout itself changes only with **Re-Style** or a new pane.

To paste HTML of your own, click **Insert Pane here**, then **Paste HTML**. It needs no key for Claude, ChatGPT, Gemini or AssemblyAI. The same check runs. If it finds something you see the list, with **Create anyway** and **Keep editing**. If an AI agent writes the HTML for you, give it the **Creative pane HTML** block from **Extend** first.

:::caution[Not yet]
Creative panes have no style panels, no **Magic Paths**, no **Impression** and no design library save or restyle.
:::

## Re-colour or re-style an existing pane

- **Standard pane:** click **Re-Color** on the pane bar. In **Re-Color Pane**, choose the colours and click **Apply Re-Color**. The words stay as they are.
- **Creative pane:** click **Re-Style**. In **Refine Creative Pane**, describe the change. The reply replaces the whole pane.

After a **Re-Style**, an image that kept its place in the pane keeps its uploaded file. An image the reply replaced or added is a placeholder: set it by hand. A link or button that kept its place keeps what it does: its action, whether it opens a new tab, and a video button's settings are put back when the reply leaves them out and has not changed where the link points (new in 2.17.0). If a link or button that did something is not in the new version at all, the amber list says so.

CSS you pasted with a pane is carried through a **Re-Style**. What a Tailwind class can say is rewritten as classes; what it cannot (an animation's keyframes, a pseudo-element, a selector that reaches another element) is kept as the pane's own CSS. If any of it is missing from the new version, the review lists it, for example "1 part of this pane's own CSS is not in the new version: the animation pulse-glow (@keyframes pulse-glow)".

**New in 2.17.0.** A creative pane's CSS applies inside that pane only. A rule you paste such as `h2 { color: red }` colours that pane's headings and no others, and an animation's name belongs to the pane, so two panes can each have a `glow`. A font you declare with `@font-face` is the exception: it is site-wide. Before 2.17.0 a pane's CSS reached the whole page, and on a page with more than one creative pane a later pane could switch off an earlier pane's tablet and desktop styles.

The **Re-Color** and **Re-Style** buttons are hidden when the site has no key.

## Edit the full prompt

- In **Standard Layout**, **Two-Column Grid** and the design library copy step, turn on **Advanced: Edit Full Prompts**. **Master Template Mode** shows four boxes: **Shell System Prompt**, **Shell User Template**, **Copy System Prompt** and **Copy User Template**.
- In **Creative Design**, turn on **Advanced: Edit Full Prompt** to see the **Master Prompt Template**.

These boxes hold the role and the request. The rules that keep a pane storable and editable are sent with every request and cannot be edited out; in **Creative Design** you can read them under **Rules that are always sent (read only)**.

## Pane names on save

When a page is saved and the site has a key for Claude, ChatGPT, Gemini or AssemblyAI, every pane that still has a system name (a name ending in a hyphen and four characters) and holds text is sent for a new title and slug. If anything goes wrong, the system names stay and the save goes on.

A name you chose yourself can be renamed too, if both its title and its slug end in a hyphen and four characters, such as "Meet-our-team" with slug `our-team`. Creative panes are never renamed this way.

## Check the result

Read every AI pane before you save. These are checked for you:

- **Dropped styling and tags.** Anything the pane could not keep is listed before the pane is used.
- **Cut-off replies.** A reply that stopped at the length limit is not used. You see "The reply was too long for this step, so nothing was used. Ask for less in one pane, or split it into two."

These are not:

- **Contrast.** The request asks for readable colours. Nothing measures them.
- **Buttons.** A generated button has no action until you set one.
- **Your own words.** When AI styles your Markdown, nothing checks that the words came back unchanged.

If a reply cannot be read as a design, the step stops with "The design came back in a form that could not be read. Try again." "Could not compile the styles" means the creative pane's styles failed to build; try again.

## When a request fails

- "The model declined this request. Reword it and try again."
- "Claude rejected the API key. Check it under Advanced settings."
- "Your Claude account is out of credit. Add credit there, or choose another service under Advanced settings."
- "Claude is busy. Wait a minute and try again."
- "No reply came back in time. Try again."

The messages name the service in use.

**New in Tract Stack 4.** A creative pane keeps its accessibility markup when it is shown to visitors:

- `role` and the ARIA attributes, such as `aria-label` and `aria-hidden`;
- an image's alt text, as written;
- an image's `srcset`, when every address in it is a path or an `http(s)` address.

Links to other sites get `rel="nofollow"`. Links written as a path, such as `/about`, do not. A link written with your own site's full address counts as another site, so write internal links as paths.

An inline `svg` icon is kept when it is made of `path` elements: the pane stores `viewBox` on the svg and `d` and `fill` on each path. Stroke attributes (`stroke`, `stroke-width`, `stroke-linecap`, `stroke-linejoin`, `fill-rule`, `clip-rule`) are turned into classes that say the same thing, so an outline icon is drawn as written. Other shapes (`circle`, `rect`, `line`, `g`) are removed on display and listed.

**New in 2.17.0.** A phone link works in a creative pane: write it as `tel:` and the number, for example `tel:+14165550100`. Spaces and brackets in the number are taken out when the pane is made, because an address with a space in it is not served. A generated pane links a phone number only when your brief gives the number; give it in the brief, or set the link afterwards. A pane also stores only what is served: an element or attribute the page would remove is left out of the pane when it is made, and the amber list names it as before. A pane made before 2.17.0 is not rewritten; what it holds that is not served is removed on display, as it always was.

**New in 2.17.0: what made a pane.** Click **ID** on a saved pane's bar. Under the heading, a line says what made it, for example "Made by: Re-Style · claude-sonnet-5-5 · 25 Dec 2026". **Earlier** shows the steps before that, up to ten in all. A pane made before 2.17.0, or written entirely by hand, has no line. The line is shown to signed-in admins and editors only; a visitor is never sent it. Your brief is not stored.

**Fixed in 2.17.0.** Clicking the ✎ handle of a link in a creative pane opens the link panel. Before, the browser followed the link and left the editor. The panel now shows a link's address as **External URL**; before, a link that only had an address showed no target.

Still removed on display: script, style and iframe tags, forms and form fields, every `on…` event attribute, hand-written `hx-` attributes, `javascript:` addresses, and the `sizes`, `loading`, `tabindex` and `id` attributes. `nav`, `main`, `header` and `footer` tags are turned into `div` when a pane is made, so their styling is kept; in a pane stored before this change they are removed on display and their contents stay. A creative pane made before Tract Stack 4 has no ARIA attributes stored; make it again from its HTML to get them.

## Related

- [Limits](/reference/limits/)
- [How AI output becomes editable content](/how-it-works/ai-content/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
- [Use the design library](/guides/pages/design-library/)
