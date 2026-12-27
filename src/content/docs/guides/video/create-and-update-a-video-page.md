---
title: Create and update a page from a video
description: How do I turn the moments into a page, and keep it current?
type: how-to
reader: site owner
sources:
  [
    C-VIDEO-08,
    C-VIDEO-09,
    C-VIDEO-10,
    C-VIDEO-11,
    C-VIDEO-12,
    C-AI-09,
    C-AI-10,
    C-AI-11,
    C-AI-13,
    C-WEBPRESS-03,
    fix A1,
  ]
needs: Video on; a key for Claude, ChatGPT, Gemini or AssemblyAI; a video with at least one moment; admin or editor; all install modes
checked: 2026-12-13, branch four
---

**For:** admins and editors who have marked moments in a transcript.
**Needs:** **Video** on, a key for Claude, ChatGPT, Gemini or AssemblyAI, and a video with at least one moment. See [Correct a transcript and mark moments](/guides/video/correct-and-mark-moments/).

:::note[Needs]
The copy is written by a model on your own key: through Claude when the site has a Claude key, through AssemblyAI's model gateway when it does not. For each section, the server sends the recipe's prompt and the transcript text the section is written from (the whole transcript for the intro, the moment's words for a moment) to that service. Without either key, writing a section fails with "A key for Claude, ChatGPT, Gemini or AssemblyAI is required".
:::

A page recipe (**Page recipes** tab) decides what the page holds. The shipped recipe, "Video moments", makes:

- an intro written from the whole transcript;
- a video player whose chapter list jumps to each moment's pane;
- one pane (a section of the page) for each moment, with a **Watch this Moment** button that plays the video from that moment.

The model writes the words only. The design, the seek buttons, the chapters and the page's alternating stripes are added by Tract Stack from the recipe. To change any of that, see [Edit a page recipe](/guides/video/page-recipes/).

## Create the page

1. Open **Transcripts**. On the video's row in **Imported**, click **Create page**. Or open the **Create Web Page** tab.
2. In **Choose a page recipe**, pick a recipe. A recipe with errors cannot be used until it is fixed.
3. Enter the **Page title** and the **Slug** (the page's address).
4. Click **Start**.
5. Under **How do you want the page written?**, choose one:
   - **Auto-generate first draft for all N** writes every section in order and goes straight to the review.
   - **Advanced: customize content pipeline** goes through the sections one at a time.

## Write section by section (Advanced)

1. Each step shows one section and its **Prompt**.
2. To change what is written, edit the prompt. Your edit applies to this section only. **Back to the recipe's prompt** undoes it.
3. Click **Generate**.
4. Read the result. Click **Redo** as often as you like. The other sections are not touched.
5. Click **Next**.

Your progress is kept if the browser tab is refreshed.

## Check the quotes

When a selection type must appear word for word (in "Video moments", **Quote**), each section is checked after it is written. A missing quote shows a warning: "A quote is not in the copy word for word: …".

:::caution[Limit]
Quote warnings never block saving. Read each warning and fix the copy, or click **Redo**.
:::

## Review and save

1. **Review the page** shows the whole page. Sections not written yet are listed; click one to go back to its step.
2. Click **Save** or **Save and publish**.
3. The page opens in the editor. It is linked to its video.

**Save** keeps the page as a draft that only people signed in to StoryKeep can see. **Save and publish** makes it public at once. Since 2.18.0 a new page is a draft until you publish it; see [Drafts and publishing](/guides/pages/create-a-page/#drafts-and-publishing).

## Fill in what the wizard leaves empty

The wizard does not write a page description, topics or a social share image. Set them in the page's SEO panel. See [Set search and share details](/guides/pages/search-and-share-details/).

`New in 4`: like every page, a video page carries `WebSite` and `WebPage` structured data once **Site URL** is set in **Branding**. The `WebPage` part uses the page title, and the **Page Description** and **Social Share Image** you set in the SEO panel.

:::caution[Not yet]

- One page per video. After the first page, the row offers **Update page** instead.
- The page carries no video structured data (no `VideoObject`, no chapters as clips).
- The player loads when the page loads, not on click. Plays and seek-button clicks send no analytics event.
- A section cut off by the recipe's token limit is not detected. Read the end of each section.
  :::

## Update the page later

Use this after you add, change or delete moments, or correct the transcript.

1. In **Transcripts** > **Imported**, click **Update page** on the video's row.
2. Before the wizard opens, each section is checked against the current transcript. No model is called for this check. A section whose words changed is marked "The transcript changed since this was written."
3. The wizard shows what is not on the page yet, for example "N sections are not on the page yet". Write the new sections and redo changed ones. In the review, a section whose moment was deleted is listed with **Remove from the page**; click it to take that section off (**Keep on the page** undoes this).
4. In the review, click **Save changes**.

Only the panes you wrote or removed change. Edits you made by hand to other panes stay.

:::caution[Limit]
Only pages made by the wizard can be updated this way.
:::

## Rewrite one pane in the editor

On a pane written from the transcript, the page editor's pane toolbar shows a film button:

- **Rewrite from the moment** on a moment pane;
- **Rewrite from the transcript** on the intro.

1. Click the button.
2. The new copy is shown beside the current pane.
3. Click **Use this** to replace the pane with the new copy. Nothing on the page changes until you do; close the dialog to keep the pane as it is.

An amber dot on the button means the transcript changed since the pane was written.

**Open in transcript**, beside it, opens the transcript at that moment.

:::caution[Limit]
These buttons are shown only on panes the wizard wrote. They are hidden when the site has no key for a text service, and in the public sandbox.
:::

## Check it worked

- The page opens at its address with the player, the chapter list and one pane per moment.
- Click **Watch this Moment** on a pane. The player jumps to that moment, plays, and scrolls into view.
- Open **Video Chapters** under the player. While a chapter plays, its title shows over the player with a **[Read More]** link. The link scrolls to that moment's pane.

## Related

- [Page recipes reference](/reference/page-recipes/)
- [Widgets](/reference/widgets/)
- [Actions language](/reference/actions/)
- [How AI output becomes editable content](/how-it-works/ai-content/)
- [Edit a page recipe](/guides/video/page-recipes/)
