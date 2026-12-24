---
title: Turn a video into a page
description: Can I get a web page out of one of my videos?
type: tutorial
reader: site owner
sources:
  - C-VIDEO-01
  - C-VIDEO-02
  - C-VIDEO-03
  - C-VIDEO-04
  - C-VIDEO-06
  - C-VIDEO-07
  - C-VIDEO-08
  - C-VIDEO-09
  - C-VIDEO-12
  - C-VIDEO-14
  - C-AI-09
  - C-AI-17
  - C-TENANCY-10
  - C-TENANCY-11
needs: Bunny Stream and AssemblyAI, both connected; the Video switch on. Admin or editor for the steps; main admin for the keys. All install modes.
checked: 2026-12-13, branch four, not yet walked on a running site
draft: true
sidebar:
  order: 3
---

**For:** site owners. **Needs:** Bunny Stream and AssemblyAI.

:::note[Needs]

- **Bunny Stream**: an account with a video library. In StoryKeep, **Advanced > API Integrations > Set up Bunny Stream** has the numbered steps. It asks for the **Account API Key** and the **Video Library**.
- **AssemblyAI**: an account and its API key. **Advanced > API Integrations > Set up AssemblyAI** has the steps. One AssemblyAI key turns on both transcription and AI writing. A Claude key is optional: with one, the writing goes to Claude.
- Only the main admin can enter or change these keys.
- **Video** must be on in the **Capabilities** panel of **Advanced > API Integrations**. Video needs only Bunny Stream to be connected.
- Without Bunny Stream the **Transcripts** tab is not there. Without AssemblyAI a video cannot be transcribed and no page can be written from it.

What leaves your site: the video file goes from your browser straight to Bunny. It does not pass through your server. AssemblyAI fetches a copy of the video from Bunny to transcribe it. To write the page, the transcript text goes to a model through AssemblyAI's LLM Gateway (or to Claude, when the site has a Claude key): the whole transcript for the introduction, and each moment's text for its pane.
:::

## What you will make

A web page written from one of your videos. It has an introduction, the video player with chapters, and one section (a **Pane** on screen; this page says "pane") for each moment you mark. Each moment pane has a button that plays the video from that moment.

## Before you start

- Bunny Stream and AssemblyAI are connected, as in the box above.
- In **Advanced > API Integrations**, under Bunny Stream, an admin has clicked **Apply recommended settings**. These settings apply only to videos uploaded after the click.
- **Video** is on in the **Capabilities** panel.
- You are signed in to StoryKeep as an admin or an editor.
- You have a short MP4 file of yourself talking. A few minutes is enough.

## Steps

### 1. Open Transcripts

In StoryKeep, open the **Transcripts** tab.

On the first visit you should see a setup step: "Configure how your Bunny Stream videos are kept in StoryKeep." Click **Continue**. This adds a record type for your videos.

You should see the tabs **Imported**, **Library**, **Upload**, **Page recipes** and **Recover transcripts**.

### 2. Upload the video

Open the **Upload** tab. Under **Video file (MP4)**, click **Choose file** and pick your MP4 file. Type a **Title**. Tick **Transcribe when encoding finishes**. Click **Upload**.

You should see the upload progress as a percentage. Keep this browser tab open until the upload ends. Closing or reloading the tab stops the upload, and the file has to be uploaded again.

### 3. Wait for the transcript

Open the **Imported** tab.

You should see your video in the list. Bunny encodes the video first. Then AssemblyAI transcribes it. When the transcript is stored, the row offers **Open transcript**.

Your server checks on the job every 60 seconds. If a step fails for a reason that can pass, it tries again, up to 8 times. If the job still fails, it stops with a message that says what to do.

### 4. Open the transcript

Click **Open transcript**.

You should see the transcript full screen, with **Listen** at the top.

Click **Listen**. You should see the video player and a **Follow** button. The word being spoken is highlighted as it plays.

### 5. Mark the first moment

Choose the **Moments** tool. Click **New moment**.

You should see the hint "Click the word where the moment starts".

Click the first word of a part of the talk you want on the page. You should see "Now click the word where it stops". Click the last word of that part.

You should see the stretch marked as a moment, and **Moments (1)**.

### 6. Mark a headline inside it

With the moment chosen, you should see "Select in" followed by the moment's name, and the buttons **Headline**, **Anecdote** and **Quote**.

Click **Headline**. Click the first word of a short phrase inside the moment that sums it up. Then click its last word.

You should see the phrase marked as a headline.

### 7. Mark a second moment

Click **New moment**. Mark a second part of the talk, as in step 5. Mark a headline inside it, as in step 6.

You should see **Moments (2)**.

Close the transcript.

### 8. Start the page

On the **Imported** tab, find your video's row. Click **Create page**.

You should see **Choose a page recipe**. One recipe ships with Tract Stack: **Video moments**.

Choose **Video moments**. Type a page title and a slug (the page's address). Click **Start**.

You should see the question "How do you want the page written?".

### 9. Let it write the first draft

Click **Auto-generate first draft for all** followed by the number of sections.

You should see each section being written, one model call per section. When all are written, you should see **Review the page**, with the whole page: an introduction, the player, and one pane per moment.

### 10. Save the page

Click **Accept and save**.

You should see the new page open in the page editor.

:::caution[Not yet]
The page recipe writes the copy only. The page description, topics and social share image are not written for you. Set them in **Page SEO**, as in [Set search and share details](/guides/pages/search-and-share-details/).
:::

### 11. Open the page and use a seek button

In the editor's header, click **Visit Page**.

You should see your page. Under the player there is a **Video Chapters** list with one chapter per moment.

Scroll to a moment pane. Click its **Watch this Moment** button.

You should see the player come into view and start playing from that moment.

## What you made

- A transcript of your video, stored in your site's database.
- Two moments (**New moment** in the **Moments** tool), each with a headline.
- A page written by a page recipe (**Page recipes** tab). The recipe chose the designs. The model wrote the copy from your transcript and your moments.
- A Bunny player with chapters, and a seek button on each moment pane.

The page is ordinary content. You edit its panes like any other pane.

:::caution[Not yet]

- Only videos in your Bunny Stream library can be made into pages. YouTube videos have no transcript, moments or recipe path.
- One page per video.
- A Bunny play or a click on a seek button is not counted in your analytics.
  :::

To understand how the model's text becomes editable panes, read [How AI output becomes editable content](/how-it-works/ai-content/).

## Next

[Create and update a page from a video](/guides/video/create-and-update-a-video-page/)
