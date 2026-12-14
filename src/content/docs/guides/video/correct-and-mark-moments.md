---
title: Correct a transcript and mark moments
description: How do I fix the words and choose the parts that matter?
type: how-to
reader: site owner
sources: [C-VIDEO-06, C-VIDEO-07]
needs: Video on; a transcribed video; admin or editor; all install modes
checked: 2026-12-13, branch four
---

**For:** admins and editors with a transcribed video.
**Needs:** a video with status `ready` in **Transcripts** > **Imported**. See [Upload and transcribe a video](/guides/video/upload-and-transcribe/).

A moment (**New moment** in the **Moments** tool) is a stretch of the transcript you choose: a start word, a stop word and a label. Inside a moment you mark selections of three types: **Headline**, **Anecdote** and **Quote**. A page recipe later writes one pane (a section of a page) for each moment, from its words and its selections.

## Open the transcript

1. In **Transcripts** > **Imported**, click **Open transcript** on the video's row.
2. The transcript opens full screen.

A transcript loads in batches of 20,000 words, one after another, until all of it is shown.

## Read along with the video

- Click **Listen** to show the video player. The word being spoken is highlighted.
- Turn on **Follow** to keep the word being spoken in view.

## Find a place

- **Go to a time:** type a time as `h:mm:ss` and click **Go**.
- **Search the transcript...:** type a word or phrase. Results are grouped by paragraph, for example "Paragraph at 0:12:40". Click a result to go there.

:::caution[Limit]
Search looks only inside the transcript that is open, and only in the words loaded so far. It shows the first 200 hits. See [Limits](/reference/limits/).
:::

## Correct a word

1. Choose the **Correct** tool.
2. Click a word to retype it.
3. Type the right word.

Corrections save on their own. The toolbar shows **Saving corrections...**, then **Corrections saved**. If a save fails, it shows **Corrections not saved. They are tried again with your next change.**

The original transcript is kept. Your corrections are stored on top of it, and every later step uses the corrected text.

## Leave a stretch out

1. In the **Correct** tool, click **Exclude words**.
2. Click the first word to leave out.
3. Click the last word to leave out.

The stretch is dropped from the text that moments and page recipes use.

## Create a moment

1. Choose the **Moments** tool.
2. Click **New moment**.
3. Click the word where the moment starts.
4. Click the word where it stops.

To use the word being spoken in the player, click **At playhead** instead of clicking a word.

Moments never overlap. They are listed in the order they appear in the video. The count is shown as **Moments (n)**.

In the moment list you can rename a moment, move it up or down, change its first or last word, or delete it.

## Mark a headline, anecdote or quote

1. Select the moment in the list.
2. The toolbar shows **Select in** followed by the moment's label.
3. Click **Headline**, **Anecdote** or **Quote**.
4. Click the first word of the selection.
5. Click the last word of the selection.

Two selections of the same type that overlap are merged into one.

How each type is used depends on the page recipe. In the shipped recipe, "Video moments", a **Quote** must appear word for word in the copy; when it does not, you get a warning. See [Create and update a page from a video](/guides/video/create-and-update-a-video-page/).

## When two people edit at once

Every save carries a version number. If someone else saved first, your change is not saved, and the workspace shows the current state. For a moment that was deleted by someone else, it says **This moment was deleted elsewhere.**

:::caution[Not yet]

- Moments are marked by hand. Nothing suggests them, and chapters on the page come only from your moments.
- The three selection types are fixed. Adding a fourth needs a change to the code.
- Moments belong to one video. You cannot build a reel from moments of several videos.
- A transcript cannot be downloaded as text, VTT or SRT. It is not turned into captions for the player.
  :::

## Open a moment from a page

On a page made from this video, the page editor shows **Open in transcript** on each pane written from a moment. It opens this workspace at that moment. The address has the form `/storykeep/transcripts?video=<resourceId>&moment=<momentId>`.

## Check it worked

- The moment list shows your moments with their labels, in order.
- Close the transcript and reopen it: your corrections and moments are still there.
- In **Imported**, the row now offers **Create page**. The **Create Web Page** tab appears once a page recipe exists and a transcribed video has at least one moment.

## Related

- [Limits](/reference/limits/)
- [Page recipes reference](/reference/page-recipes/)
- [How AI output becomes editable content](/how-it-works/ai-content/)
- Next: [Create and update a page from a video](/guides/video/create-and-update-a-video-page/)
