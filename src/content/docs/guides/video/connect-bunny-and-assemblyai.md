---
title: Connect Bunny Stream and AssemblyAI
description: What do I connect before I can use video and AI?
type: how-to
reader: site owner
sources:
  [C-VIDEO-01, C-VIDEO-04, C-AI-17, C-TENANCY-10, C-TENANCY-11, C-STORYKEEP-15]
needs: Bunny Stream account; AssemblyAI account; main admin; all install modes
checked: 2026-12-13, branch four
---

**For:** the main admin of a site who wants to host video, transcribe it, or write panes with AI.
**Needs:** a Bunny Stream account and an AssemblyAI account. A StoryKeep sign-in as the main admin. Works on every install mode.

:::note[Needs]

- **Bunny Stream** hosts and plays your videos. You need the Bunny **account API key** (not a video library's key) and one video library.
- **AssemblyAI** transcribes your videos. It also runs the model that writes copy, unless the site has a Claude key (see [Design a pane with AI](/guides/pages/design-with-ai/)). You need its **API Key**.
- Only the main admin (the account made when the site was installed) can enter or change these keys. Other admins see "Only the main admin can change this."
- After Bunny is connected, switch **Video** on in **Capabilities**.
  :::

Both services are set up in StoryKeep under **Advanced**, in the **API Integrations** panel. Each service has a **Set up ...** switch. It opens the key fields and numbered steps for the service's own console. Follow those steps for the vendor side; this page covers the StoryKeep side.

## Set up AssemblyAI

1. As the main admin, open **Advanced** in StoryKeep.
2. In **API Integrations**, find **AssemblyAI (transcription)**.
3. Turn on **Set up AssemblyAI**.
4. Paste your key into **API Key**.
5. Click **Save**. The page reloads.

One AssemblyAI key turns on two things:

- transcription of Bunny videos;
- AI writing: the **Design with AI** cards in the page editor, and page recipes that write a page from a video. With a Claude key on the site as well, the writing goes to Claude and the AssemblyAI key is used for transcription only.

Without the key, the editor hides the three **Design with AI** cards, the **Transcribe when encoding finishes** box is disabled, and the **Recover transcripts** tab is not shown. Tract Stack has no separate key for any other AI vendor.

## Set up Bunny Stream

1. As the main admin, in **API Integrations**, find **Bunny Stream (Video)**.
2. Turn on **Set up Bunny Stream**.
3. Paste the key into **Account API Key**. This is the key under **API Keys** in your Bunny account settings. It is not a video library's API key and not a storage password.
4. Click **Save**. The page reloads and lists your video libraries.
5. Choose one in **Video Library**.
6. Click **Save** again.

The server then fetches the library's own keys and its CDN hostname from Bunny and stores them. These keys never go to the browser.

:::caution[Limit]
One video library per site. To use a different library, choose it in **Video Library** and save.
:::

## Apply the recommended library settings

Once a library is connected, a **Library readiness** box appears under it. It reports the library's settings that matter for transcription: MP4 fallback, keep and serve original files, DRM, CDN and player token authentication, direct file access, referrer rules and whether a webhook address is set.

1. As an admin, click **Apply recommended settings**.
2. You should see **Recommended settings applied.** A line in amber names any setting that was skipped and why.

**Apply recommended settings** does these things in your Bunny library:

- turns on **MP4 fallback**;
- turns on **Keep original files**;
- turns on **Serve original files** (skipped when DRM is on);
- points the library's webhook at this site's server.

:::caution[Limit]

- Bunny makes those files only for videos uploaded after the change. A video uploaded before it may need to be uploaded again before AssemblyAI can fetch it.
- DRM, token authentication, blocked direct file access and referrer rules are reported, never changed. Each of them stops AssemblyAI from fetching a file. To transcribe, turn them off in Bunny yourself.
- On a development copy there is no **Apply recommended settings** button, and StoryKeep does not change your Bunny library. The box lists each setting to change in Bunny by hand, or shows **✓ This library is ready.** when nothing needs changing. Reload the page to check again.
  :::

## Switch Video on

1. As an admin, at the top of **API Integrations**, find the **Capabilities** panel.
2. On the **Video** card, turn on **Enable**.
3. If Bunny Stream is not connected, the switch is disabled and the card says which service to connect. **Video** needs only Bunny Stream.

The **Video** card also shows a **Transcripts:** line. It says whether AssemblyAI is connected and whether the Bunny library settings are ready, or how many are left to fix. Click an entry marked **(not connected)** or **(N to fix)** to open that service's setup.

## What each part turns on

| You connect                             | What you get                                                                                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Bunny Stream, and **Video** switched on | The **Transcripts** area in StoryKeep: upload, import from the library, the **Bunny Video** widget in the editor           |
| AssemblyAI, as well                     | **Transcribe**, **Recover transcripts**, page recipes and the video page wizard, **Rewrite from the moment** in the editor |
| AssemblyAI alone, or a Claude key alone | The **Design with AI** cards in the editor. Transcription still needs Bunny, **Video** and the AssemblyAI key              |

## What leaves the site

- Video files go from your browser straight to Bunny. They never pass through the Tract Stack server.
- To transcribe, the server gives AssemblyAI the address of a file in your Bunny library. AssemblyAI fetches the file from Bunny.
- When a page recipe runs, the server sends transcript text and the recipe's prompt to the service that writes the site's text: Claude when the site has a Claude key, AssemblyAI's model gateway when it does not.
- Bunny and AssemblyAI call back this site's server when a job changes. The server checks each call's signature or shared secret before it acts.

## Check it worked

- In **Capabilities**, the **Video** card's switch is on and its **Transcripts:** line shows AssemblyAI as connected.
- **Transcripts** appears as a tab in StoryKeep. On the first visit it shows **Transcripts Setup**. Click **Continue** to add the `bunny-video` content type the video tools need.

:::caution[Limit]
A switch stays on if you later remove a service's key. The feature then reads as off until the key is back.

Keys are stored in plain text in the site's `env.json` file on the server, readable only by the server's user (mode `0600`). StoryKeep never shows a saved key again; it only shows that one is set.
:::

## Related

- [Site settings reference](/reference/site-settings/)
- [Server settings reference](/reference/server-settings/)
- [Roles and permissions](/reference/roles/)
- [Turn features on and connect services](/guides/site/features-and-services/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
- Next: [Upload and transcribe a video](/guides/video/upload-and-transcribe/)
