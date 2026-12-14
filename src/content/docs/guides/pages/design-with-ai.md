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
needs: An AssemblyAI key on the site. All install modes.
checked: 2026-12-13, branch four, from the code audit (not walked on a running site)
---

**For:** site owners signed in as admin or editor.

:::note[Needs]

- **Service:** AssemblyAI. You need an AssemblyAI account and its API key.
- **Who enters it:** the main admin, in StoryKeep under **Advanced > API Integrations > AssemblyAI (Audio Intelligence)**, field **API Key**. The **Set up AssemblyAI** guide there has the steps. The same key turns on video transcription. There is no switch for AI writing under **Capabilities**; the key alone turns it on.
- **Without the key:** the three **Design with AI** cards are hidden and a notice shows in their place.
- **What leaves the site:** your brief, design notes, colours and any text you paste go to AssemblyAI's language-model gateway when you generate. For a re-style, the pane's current HTML and CSS go too. When you save a page, the text of panes that still have a system name goes there to be named (see below).
  :::

Each call to the model is one request and one reply. Some steps make two or three calls in a fixed order. There is no chat assistant, and the model cannot act on the site. The reply becomes a pane you edit like any other. A pane is a section of a page.

## Write a standard pane from a brief

1. Click **Insert Pane here**, then **+ Design New**.
2. Choose **Standard Layout** (one column) or **Two-Column Grid**.
3. Choose a **Section Type**: "Hero Section (Standard)", "Article Intro (Standard)", "Article Body (Standard)" or "Section Header (Standard)".
4. Choose **Write a prompt** and type the topic. For **Two-Column Grid**, write a brief for each column.
5. To let AI pick the colours and layout, turn on **Style with AI** and fill **Design Notes** and **Customize Colors**. With it off, the site's plain default style is used.
6. Click **✨ Generate Pane** (or **Create Pane**).
7. Click **Save** in the editor header.

A two-column pane is one column on mobile and two from tablet width up.

## Style your own words without rewriting them

1. In **Standard Layout** or **Two-Column Grid**, choose **Provide Copy (Markdown)**.
2. Paste your Markdown.
3. Turn on **Style with AI** to have AI choose the styling. The request tells the model not to change the words. With **Style with AI** off, no outside call is made: your Markdown is converted in the browser.

Nothing checks that the words came back unchanged. Read the result.

## Make a free-form creative pane

1. Click **Insert Pane here**, then **+ Design New**, then **Creative Design**.
2. Fill **Topic / Content Brief**. **Design Notes (Optional)** and **Customize Colors** are optional.
3. Click **Generate**. The result is shown as visitors will see it.
4. Click **Accept** to add the pane, **Redo with same params** to try again, or **Cancel** to drop it.
5. Set the links and images by hand. The model is told to use `#` for every link and a placeholder image for every picture. Hover each one, click its ✎ handle, and set it in the link panel or the image panel.
6. Click **Save**.

In a creative pane you can type into headings, paragraphs and list items. The layout itself changes only with **Re-Style** or a new pane.

:::caution[Not yet]
Creative panes have no style panels, no **Magic Paths**, no **Impression** and no design library save or restyle.
:::

## Re-colour or re-style an existing pane

- **Standard pane:** click **Re-Color** on the pane bar. In **Re-Color Pane**, choose the colours and click **Apply Re-Color**. The words stay as they are.
- **Creative pane:** click **Re-Style**. In **Refine Creative Pane**, describe the change. The reply replaces the whole pane.

**Re-Style** sends the pane's images without their link to your uploaded files. Check every image after a re-style and set it again if needed.

The **Re-Color** and **Re-Style** buttons show even with no key. Without a key the request fails with "assembly AI API key not configured".

## Edit the full prompt

- In **Standard Layout**, **Two-Column Grid** and the design library copy step, turn on **Advanced: Edit Full Prompts**. **Master Template Mode** shows four boxes: **Shell System Prompt**, **Shell User Template**, **Copy System Prompt** and **Copy User Template**.
- In **Creative Design**, turn on **Advanced: Edit Full Prompt** to see the **Master Prompt Template**.

A custom creative template replaces the built-in rules entirely.

:::caution[Not yet]
In these boxes, the character pairs `$&` and `` $` `` in your own text are replaced with other text before sending. Avoid them in briefs and prompts.
:::

## Pane names on save

When a page is saved and the AssemblyAI key is set, every pane that still has a system name (a name ending in a hyphen and four characters) and holds text is sent for a new title and slug. If anything goes wrong, the system names stay and the save goes on.

A name you chose yourself can be renamed too, if both its title and its slug end in a hyphen and four characters, such as "Meet-our-team" with slug `our-team`. Creative panes are never renamed this way.

## Check the result

Read every AI pane before you save. These are not checked for you:

- **Contrast.** The request asks for readable colours. Nothing measures them.
- **Cut-off replies.** A reply that stopped at the length limit is accepted as if it were complete. Look at the end of the pane.
- **Buttons.** A generated button has no action until you set one.
- **Dropped styling.** Classes the editor does not know, and tags it does not keep, are dropped without a message.

If a reply cannot be read as a design, the step stops with an error. "Could not compile the styles" means the creative pane's styles failed to build; try again.

**New in Tract Stack 4.** A creative pane keeps its accessibility markup when it is shown to visitors:

- `role` and the ARIA attributes, such as `aria-label` and `aria-hidden`;
- an image's alt text, as written;
- an image's `srcset`, when every address in it is a path or an `http(s)` address.

Links to other sites get `rel="nofollow"`. Links written as a path, such as `/about`, do not. A link written with your own site's full address counts as another site, so write internal links as paths.

Still removed on display: script, style and iframe tags, every `on…` event attribute, hand-written `hx-` attributes, `javascript:` addresses, `nav`, `main`, `header` and `footer` tags (their contents stay), and the `sizes`, `loading`, `tabindex` and `id` attributes. A creative pane made before Tract Stack 4 has no ARIA attributes stored; make it again from its HTML to get them.

## Related

- [Limits](/reference/limits/)
- [How AI output becomes editable content](/how-it-works/ai-content/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
- [Use the design library](/guides/pages/design-library/)
