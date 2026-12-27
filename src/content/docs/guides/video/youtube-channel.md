---
title: Build around a YouTube channel
description: How do I show my channel's videos on my own site?
type: how-to
reader: site owner
sources:
  [
    C-VIDEO-13,
    C-VIDEO-14,
    C-VIDEO-15,
    C-VIDEO-16,
    C-VIDEO-17,
    C-VIDEO-18,
    C-ANALYTICS-03,
    C-TENANCY-10,
    C-TENANCY-11,
    C-STORYKEEP-15,
    C-STORYKEEP-19,
    C-EDITOR-12,
  ]
needs: YouTube channel; Google OAuth client; admin to connect; admin or editor to import; all install modes (notifications production only)
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners who publish on YouTube and want their videos, playlists and live streams on their own site.
**Needs:** a YouTube channel and the Google account that owns it. The site's Google OAuth client set up. An admin to connect.

:::note[Needs]

- **Google OAuth client.** YouTube uses the same Google client as the rest of the site. Set it up first in **Advanced** > **API Integrations** > **Set up a Google OAuth client**, following the steps shown there.
- **Read-only access.** The site asks Google only for read-only access to YouTube. It never uploads, edits or deletes anything on YouTube.
- **What is stored.** The channel's id, title and avatar, and YouTube's details of each video and playlist you import. The access token is stored on the server and never sent to the browser.
- **Who.** An admin connects or disconnects in **Advanced**. Admins and editors can import and place videos.
  :::

To have pages drafted from your channel, see [Start from what you have](/guides/pages/first-draft/).

## Connect the channel

1. As an admin, open **Advanced** in StoryKeep, then **API Integrations**.
2. Under **YouTube (Channel)**, turn on **Set up YouTube**.
3. Click **Read the privacy policy** and read it.
4. Turn on **I accept the YouTube privacy policy for this site**. While a channel is connected, this policy is shown on the site's `/privacy` and `/terms` pages.
5. Click **Connect YouTube** and sign in with the Google account that owns the channel.
6. You should see the channel's name and avatar, and a link to its page on YouTube.

:::caution[Limit]
One channel per site. To switch channels, disconnect first.
:::

## Switch YouTube on

1. As an admin, at the top of **API Integrations**, open the **Capabilities** panel.
2. On the **YouTube** card, turn on **Enable**.

On a server that YouTube can reach from the internet, switching on also subscribes the site to notifications from YouTube. YouTube then tells the site when a video is uploaded or its title or description changes. The **Notifications from YouTube** box in the YouTube setup shows the last notification. If notifications stop, click **Subscribe again**.

:::caution[Limit]
Notifications need a backend reachable from the internet. On a development copy the site does not subscribe. Imported videos are still re-read from YouTube every 6 hours.
:::

## Import videos

Open the **YouTube** tab in StoryKeep (`/storykeep/youtube`). It has four tabs: **Videos**, **Imported**, **Playlists** and **Settings**.

1. Open **Videos**. It lists your channel's uploads, newest first.
2. Narrow the list with **Filter by title...** and the type filters: long, short, live, upcoming, unlisted. Uploads less than 7 days old and not imported yet are marked **New**.
3. To find one video, paste its address or id into **Paste the URL or ID of one of your videos...**. Addresses from `youtu.be`, `watch`, `shorts`, `live` and `embed` links work.
4. Click **Import** on a row. Or tick several rows and click **Import selected (N)**. Or set a number and click **Import latest**.
5. Imported rows show **Imported ✓**.

The list is kept for 10 minutes. Click **Refresh** to read it from YouTube again.

Private videos and videos from other channels are not imported. Shorts are recognised by length and date only: up to 60 seconds, or up to 180 seconds for videos published after 15 October 2024.

## Keep them up to date

- Every 6 hours, the site re-reads each imported video and playlist from YouTube.
- In **Imported**, **Reconcile now** does this at once for every video.
- A video's title, description and other YouTube fields are read-only in StoryKeep. Change them on YouTube.
- A video deleted on YouTube stays in **Imported** under **Removed on YouTube**. It no longer plays on your pages.
- **Unlink** removes a video from StoryKeep. Nothing changes on YouTube.

## Import playlists

1. Open **Playlists**. It lists the channel's playlists.
2. Click **Import playlist** on a row. Its videos are imported with it, in playlist order.

**Unlink** on a playlist removes the playlist from StoryKeep. Its videos stay imported.

## Import new uploads on their own

1. Open **Settings**.
2. Turn on **Auto-import new uploads**.
3. Optional: set **Group for auto-imported videos (optional)** to put them in a group you can show on a page.

When a notification for a new upload arrives, the video is imported at once. With the switch off, the new upload shows as **New** in **Videos**.

## Track live streams

1. In **Settings**, turn on **Track live broadcasts**.
2. The site checks at once. If the channel cannot stream, the switch is refused with YouTube's own reason.

Once a minute, the site then reads the channel's live and upcoming broadcasts and imports the public ones. Each check uses 2 YouTube API units: 2,880 a day, from the 10,000 units a day of your Google Cloud project. Leave it off if you never stream.

A page shows the broadcast that is live now, or else the next scheduled one. The site treats the live status as current only if a check completed in the last 3 minutes.

:::caution[Limit]
An upcoming broadcast with no scheduled time is never shown as the next one.
:::

## Put the videos on a page

The videos appear on pages through five ready-made blocks (code hooks). Each one is a pane (a section of a page).

1. In the page editor, click **Insert Pane here**, then **Ready-made Block**.
2. Pick one of these:

| Code hook            | What it shows                                 | Settings                                                                                                                                       |
| -------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `youtube-video-grid` | A grid of videos                              | **Choose the videos one by one** or **Every imported video**; **Leave out Shorts**; **Layout**                                                 |
| `youtube-single`     | One video                                     | **Video**; **Show the video's description**                                                                                                    |
| `youtube-latest`     | Your latest videos                            | **Leave out Shorts**; **Layout**                                                                                                               |
| `youtube-live`       | The live broadcast, or the next scheduled one | none                                                                                                                                           |
| `youtube-playlist`   | A player with a list                          | **An imported playlist** or **A group of imported videos**; **Play the next video by itself when one ends**; **Number the videos in the list** |

3. Fill in the settings and save the page.

You can also put a single video inside a pane with the **YouTube Video** element in the editor's **Add** mode.

The player in the code hooks shows a thumbnail first. It loads the video from `youtube-nocookie.com` only when the visitor clicks play. Videos that were removed or cannot play are skipped.

A newly imported video reaches pages when the site's record cache next refreshes, not at once.

## See plays in your analytics

A play started from one of the five code hooks is recorded as `WATCHED` for that pane. The default funnel counts it in "Experienced Content". See [Read your analytics](/guides/adaptive/read-analytics/).

:::caution[Not yet]

- Only the start of a play is recorded. There is no watch time and no completion.
- The **YouTube Video** element placed inside a pane records nothing.
  :::

## Disconnect

1. As an admin, open the YouTube setup in **Advanced**.
2. Click **Disconnect YouTube** and confirm.

This deletes every YouTube video and playlist imported into the site at once, with their groups and settings. Pages that show them stop showing them. It ends notifications, revokes the site's access at Google, and clears the stored channel. It cannot be undone. Nothing changes on YouTube.

If the same Google grant is also used for Google Calendar, the access is not revoked at Google.

If access is removed on Google's side instead, the setup shows **Reconnect required**. Click **Connect YouTube** to sign in again. If access is not restored, the imported videos are deleted from the site after 30 days. The setup does not show the date. An operator can change the number of days with `YOUTUBE_REVOKED_PURGE_DAYS`. Nothing changes on YouTube.

:::caution[Not yet]

- There is no page per video. You build the pages and place the blocks yourself; nothing builds the site from the channel.
- YouTube videos have no transcript, moments or page recipe. YouTube does not give the site the video file. To make a page from a YouTube video, download it from YouTube and upload it to Bunny Stream. See [Upload and transcribe a video](/guides/video/upload-and-transcribe/).
  :::

## Check it worked

- **YouTube** appears as a tab in StoryKeep, and **Imported** lists your videos.
- A page with a `youtube-video-grid` pane shows thumbnails. Clicking one plays the video.

## Related

- [Code hooks](/reference/code-hooks/)
- [Events](/reference/events/)
- [Server settings](/reference/server-settings/)
- [Limits](/reference/limits/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
