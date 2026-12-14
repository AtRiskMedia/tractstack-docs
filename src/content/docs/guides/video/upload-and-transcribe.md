---
title: Upload and transcribe a video
description: How do I get a video and its transcript into the site?
type: how-to
reader: site owner
sources: [C-VIDEO-02, C-VIDEO-03, C-VIDEO-04, C-VIDEO-05, C-STORYKEEP-19]
needs: Bunny Stream connected and Video on; AssemblyAI key for transcripts; admin or editor; all install modes
checked: 2026-12-13, branch four
---

**For:** admins and editors who want a video and its transcript in the site.
**Needs:** Bunny Stream connected and **Video** switched on. An AssemblyAI key to transcribe. See [Connect Bunny Stream and AssemblyAI](/guides/video/connect-bunny-and-assemblyai/).

All of this happens in the **Transcripts** tab of StoryKeep (`/storykeep/transcripts`). On your first visit it shows **Transcripts Setup**. Click **Continue** once. It adds the `bunny-video` content type that holds each video.

Each video becomes a record (a `bunny-video` resource) listed in the **Imported** tab.

## Upload an MP4

1. Open **Transcripts**, then the **Upload** tab.
2. Under **Video file (MP4)**, click **Choose file** and pick the file.
3. Enter a **Title**. It is required.
4. To transcribe as soon as Bunny has processed the video, tick **Transcribe when encoding finishes**. The box is disabled without an AssemblyAI key.
5. Click **Upload** and keep the browser tab open until it ends.

The file goes from your browser straight to Bunny. It does not pass through the Tract Stack server. To stop an upload before it ends, click **Cancel**; the empty Bunny video and its record are then removed.

:::caution[Not yet]

- The file picker accepts MP4 only. Convert other formats before you upload.
- The tab must stay open during the upload. Closing it stops the upload. An upload left unfinished for 24 hours is cleaned up by the server. An operator can change that time with `BUNNY_UPLOAD_SIGNATURE_LIFETIME_HOURS`.

See [Limits](/reference/limits/).
:::

## Import videos already in your Bunny library

1. Open **Transcripts**, then the **Library** tab. It lists the library newest first, 25 videos per page.
2. Type in **Search videos...** to filter by title.
3. Click **Import** on a video.
4. You should see an **Imported** badge on the row. The video now appears in the **Imported** tab.

A video that is already imported shows **Re-import**. That fetches it again from Bunny and keeps the fields you changed in StoryKeep.

A green **Transcript at AssemblyAI** badge means AssemblyAI already holds a transcript of this video. After you import it, the row's button reads **Import transcript**, and nothing is sent for transcription.

## Transcribe

1. Open the **Imported** tab.
2. On the video's row, click **Transcribe**.
3. The **Status** column shows the job's stage, for example `encoding` or `transcribing`. It shows `ready` when the transcript is stored.

When `ready`, **Open transcript** appears on the row. See [Correct a transcript and mark moments](/guides/video/correct-and-mark-moments/).

Before it sends a video for a new transcription, the server checks whether AssemblyAI already holds a transcript of this video. If it does, it brings that one back instead. If the check itself fails, nothing is sent.

The server works through each job on its own. You can close StoryKeep while a video transcribes.

:::caution[Not yet]

- One transcript per video. **Transcribe** is refused once a transcript exists.
- The transcript has no speaker labels. You cannot choose the language or add a custom word list.
- A transcript is not searchable from the site's visitor search.
  :::

## Bring back transcripts AssemblyAI already holds

Use this when a site was rebuilt, or videos were transcribed before, and AssemblyAI still has the transcripts. Recovering does not send the video to AssemblyAI for a new transcription.

1. Open **Transcripts**, then the **Recover transcripts** tab. The tab is shown only when an AssemblyAI key is set.
2. The list shows each completed transcript on your AssemblyAI key, with its length, word count and opening words, and the Bunny video it matches.
3. Click **Recover** on a row. To recover every transcript that matches exactly one video, click **Recover all (N)**.
4. You should see **Recovered** on the row. The video is imported if it was not, and its transcript is stored at once.

A match is certain when the transcript's file address contains the video's Bunny id. Otherwise it is matched by length, within 2 seconds, and the row says **Matched by length.** When an older transcript of the same video exists, the newer one is used.

:::caution[Limit]

- Only the transcript as AssemblyAI made it comes back. Corrections and moments were stored only in your site, so they cannot be recovered from AssemblyAI.
- A transcript whose length matches several videos is not recovered by **Recover all**. On its row, choose the video, then click **Recover**.
  :::

## When a job stops in error

The **Status** column shows `error` and a message under it. Each message says what happened and what to do next. Common cases:

| What the message says                                                      | What to do                                                                                                                                                                                                                                                                                |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AssemblyAI is required                                                     | Add the AssemblyAI key in **Advanced**, then click **Transcribe**                                                                                                                                                                                                                         |
| AssemblyAI could not be given a file for this video                        | In Bunny, turn on MP4 fallback, or Keep original files with Serve original files (**Apply recommended settings** does this), then upload the video again. If those are on, remove token authentication, referrer, direct-access or DRM limits from the library, then click **Transcribe** |
| This video no longer exists in your Bunny library                          | Remove it here. Upload it again to use it                                                                                                                                                                                                                                                 |
| This video has no file in Bunny yet, or Bunny could not process this video | Remove it here and upload it again                                                                                                                                                                                                                                                        |
| AssemblyAI no longer has this transcript                                   | Click **Transcribe** to run it again                                                                                                                                                                                                                                                      |
| AssemblyAI found no speech in this video                                   | Nothing to transcribe                                                                                                                                                                                                                                                                     |

Short outages at Bunny or AssemblyAI do not stop a job. The server tries again after 60 seconds, then doubles the wait each time up to 30 minutes. After 8 failed tries the job stops in error. After the server restarts, every waiting job is tried again at once.

:::caution[Limit]

- 8 tries, then the job stops in error. An operator can change the number with `VIDEO_PIPELINE_MAX_ATTEMPTS`.
- While **Video** is switched off, jobs wait. They continue when it is back on.
  :::

## Remove a video

On its row in **Imported**, click the remove button (**Remove video resource**). This deletes the record, its transcript, your corrections and its moments from the site. The video stays in your Bunny library.

## Check it worked

- The video is in the **Imported** tab with status `ready`.
- **Open transcript** opens its words.

## Related

- [Limits](/reference/limits/)
- [Server settings](/reference/server-settings/)
- [Resources and field types](/reference/resources/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
- Next: [Correct a transcript and mark moments](/guides/video/correct-and-mark-moments/)
