---
title: Turn features on and connect services
description: Which outside services do I need, and how do I switch a feature on?
type: how-to
reader: site owner
sources:
  - C-TENANCY-09
  - C-TENANCY-10
  - C-TENANCY-11
  - C-STORYKEEP-01
  - C-STORYKEEP-15
  - C-COMMERCE-01
  - C-AI-17
  - TENANCY For the docs (features and modules, UI labels)
  - STORYKEEP For the docs (routes, UI labels)
needs: an admin account; keys need the main admin. All install modes.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** admins. Entering most service keys needs the main admin.
**Needs:** an account with each outside service you want to use. Works on every install mode.

Four parts of Tract Stack are off until you switch them on: **Store**, **Bookings**, **Video** and **YouTube**. Each one works only while the services it needs are connected. A fifth service, AssemblyAI, has no switch: it works as soon as its key is entered.

## The features and what they need

| Feature                                  | What it does (text on the **Capabilities** panel)                                                               | Services it needs                                              | While a service is missing                                                                                                                                                                  |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Store**                                | "Sell products from your Shopify store: the product grid, the cart and checkout."                               | Shopify                                                        | The feature reads as off. The **Shopify** tab is hidden. Product blocks on pages show nothing.                                                                                              |
| **Bookings**                             | "Let visitors book a time for a service. Each booking is added to your Google Calendar and confirmed by email." | Google Calendar, Resend, and a booking time zone               | The feature reads as off. The **Bookings** tab is hidden. Service blocks on pages show nothing.                                                                                             |
| **Video**                                | "Host videos on Bunny Stream: the Transcripts area, uploads and the Bunny video widget."                        | Bunny Stream                                                   | The feature reads as off. The **Transcripts** tab is hidden.                                                                                                                                |
| **YouTube**                              | "Show videos, playlists and live streams from your YouTube channel."                                            | YouTube channel                                                | The feature reads as off. The **YouTube** tab is hidden.                                                                                                                                    |
| AI writing and transcription (no switch) | Transcribes video, writes pane drafts, and makes [first drafts](/guides/pages/first-draft/) of pages            | AssemblyAI for transcription; Claude or AssemblyAI for writing | With neither key the editor hides the three "Design with AI" cards when you add a pane, and the start screen offers a sandbox instead. Without the AssemblyAI key transcription is refused. |

While a feature is off, its server routes and webhooks are refused too. Shopify's order messages are the exception: see the limit under [Switch a feature on](#switch-a-feature-on).

Resend counts as connected only when **Admin Email** and **Admin Email Name** are also set in StoryKeep > **Branding**. Only the main admin can set those two fields.

## Who may do what

| Job                                                                                                                   | Who                                             |
| --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Open StoryKeep > **Advanced**                                                                                         | admins (an editor is sent back to `/storykeep`) |
| Switch a feature on or off                                                                                            | admins                                          |
| Enter or change a service key                                                                                         | the main admin                                  |
| Change Google Calendar ID, Shopify API version, Shopify admin slug, Shopify webhook setup, YouTube privacy acceptance | any admin                                       |

## Connect a service

1. As the main admin, open StoryKeep > **Advanced** (`/storykeep/advanced`).
2. Scroll to **API Integrations**.
3. Find the service's section:
   - **Designs and copy**
   - **AssemblyAI (transcription)**
   - **Bunny Stream (Video)**
   - **Shopify (Commerce)**
   - **Resend (Transactional Email)**
   - **Google (OAuth client)**
   - **Google Calendar + Meet (Bookings)**
   - **YouTube (Channel)**
4. Turn on its **Set up ...** switch, for example **Set up Shopify**. The key fields appear, with numbered steps for the service's own console.
5. Follow those steps. They are the up-to-date instructions for each service, so this page does not repeat them.
6. Click **Save**. The page reloads, and the section's badge shows the new status.

Google and YouTube connect by signing in to Google in a round trip from this screen.

### Where the keys are kept

- Keys are stored for your site only, in the site's settings file on the server (`env.json`).
- StoryKeep never shows a saved key again. It shows only whether a key is set.
- The keys are stored as plain text in that file. The file can be read only by the account the server runs as.
- A saved key applies at once, without a restart.

## What writes designs and copy

Under **Advanced > API Integrations > Designs and copy**, choose one service. The start screen shows the same form on a site with no key.

| Service    | Whose account | Good to know                                                                                                               |
| ---------- | ------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Claude     | Anthropic     | Our first choice, with the fullest designs. A Claude subscription and its API are billed apart                             |
| ChatGPT    | OpenAI        | Plainer designs in our tests. A ChatGPT subscription does not include the API                                              |
| Gemini     | Google        | Plainer designs in our tests. It has a free tier with limits, on which Google may use what is sent to improve its products |
| AssemblyAI | AssemblyAI    | Uses Claude. The same key makes transcripts                                                                                |

The key is checked before it is saved, and the service is used from then on. With several keys saved, choose another and click **Use**. The form says about what each has cost this month, by list price; the account itself has the exact amount.

## Switch a feature on

1. As an admin, open StoryKeep > **Advanced** > **API Integrations**.
2. At the top, find the **Capabilities** panel. It lists **Store**, **Bookings**, **Video** and **YouTube**, with the services each one needs.
3. Turn on **Enable** for the feature.
4. If a service is missing, the switch is refused, and the missing services are listed. Connect them first.
5. For **Bookings** with no time zone or no opening hours stored, **When can people book you?** opens. Pick a zone, set your hours and click **Enable Bookings**.

Switching a feature off is always allowed.

If you later disconnect a service, the switch stays on but the feature reads as off. It comes back when the service is connected again.

:::caution[Limit]
While **Store** is off, Shopify's order messages to your site are accepted and thrown away. An order paid in that time is never recorded as a sale. Keep **Store** on while your shop takes orders. See [Limits](/reference/limits/).
:::

## Check it worked

- The **Capabilities** panel shows the feature as on.
- The feature's tab appears in StoryKeep: **Shopify**, **Bookings**, **Transcripts** or **YouTube**.
- On a site we host, designs and copy are written with [points](/guides/site/plans-and-points/), and none of these accounts is needed. **Included with your site** is the first choice in the form, and the top of StoryKeep shows the points.
- For designs and copy: in the page editor, adding a pane offers the "Design with AI" cards, and **Advanced > API Integrations** marks the service **In use**.

## The guides for each feature

- [Connect Bunny Stream and AssemblyAI](/guides/video/connect-bunny-and-assemblyai/)
- [Build around a YouTube channel](/guides/video/youtube-channel/)
- [Connect Shopify and import products](/guides/commerce/connect-shopify/)
- [Take bookings](/guides/commerce/bookings/)
- [Send and edit email](/guides/commerce/email/)

## Related

- [Site settings](/reference/site-settings/) (reference)
- [Roles and permissions](/reference/roles/) (reference)
- [Outside services and what happens when they fail](/how-it-works/outside-services/) (explanation)
