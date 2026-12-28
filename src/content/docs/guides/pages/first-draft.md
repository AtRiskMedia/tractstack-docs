---
title: Start from what you have
description: How do I get a first draft from my website or YouTube channel?
type: how-to
reader: site owner
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: a StoryKeep sign-in; a key for Claude, ChatGPT, Gemini or AssemblyAI, or a draft made in a sandbox
checked: 2026-12-26, branch storyinit, from the code
---

**For:** site owners signed in as admin or editor.
**Needs:** a key for Claude, ChatGPT, Gemini or AssemblyAI, entered by the main admin. The start screen asks for it. Without one, make the draft in a sandbox and [bring it here](/guides/pages/bring-a-draft/).

**New in 2.19.0.** The start screen (`/storykeep/start`) reads what you have already published deals it back to you as cards, and drafts a site of up to ten pages from them. The pages are saved as drafts: nobody else sees them until you publish.

## Open the start screen

- On a new site it follows "What kind of story are you keeping?".
- In **Your StoryKeep**, at **Write your home page**, click **Start From What I Have**. The step says this while the home page is empty.
- In **Content**, under **Pages**, click **From your website or channel**.

## Choose what to start from

| Start from                 | What you give                                                                                                                                   |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| An address                 | Your website, such as `yoursite.com`                                                                                                            |
| A channel                  | A `@handle`, or a channel's address with `/@name`, `/channel/` or `/user/` in it. See [Which channels can be read](#which-channels-can-be-read) |
| **Answer three questions** | What you do and for whom; what a visitor should do; what people should know about you. You can add links to up to six of your videos            |
| **Paste your words**       | At least 20 words you have written. Pictures cannot be added here                                                                               |
| **Bring a draft**          | A file ending in `.suitcase.json`                                                                                                               |

1. Type the address, or choose another way under it.
2. Tick the box that says it is yours, or that you may use it. Nothing is read until you do.
3. To say what the site is for, open **A site to…**. Left alone, your material decides.
4. Click **Go**.

You can leave the page while the draft is made, and come back to it. **Your StoryKeep** shows a link to a draft that is not saved yet. Each account has one at a time.

## What is read

- **A website:** up to 15 pages, found through its sitemap and the links on its home page. Its `robots.txt` is obeyed. Pages that appear only after JavaScript runs cannot be read.
- **A channel:** its description and its newest public videos, 50 at most: titles, descriptions, dates and pictures. Private and unlisted videos are left out. View, like and subscriber numbers are not asked for.
- Its own menu decides what is read first. Up to 14 more pages are read when they are about one service or one piece of news.
- Up to 60 pictures, copied to your server to choose from.

The text and the pictures are sent to the service you chose, under your own key.

When a site cannot be read, the screen says why and offers the other ways to start.

### Which channels can be read

| Your site has                                                                              | It can read                                        |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| A YouTube channel connected ([how](/guides/video/youtube-channel/))                        | That channel                                       |
| A YouTube Data API key (`YOUTUBE_API_KEY`, see [Site settings](/reference/site-settings/)) | Any public channel                                 |
| Neither                                                                                    | None. Use a sandbox, or answer the three questions |

## Your cards

First you see what is being found: your pages, your pictures, and what they say, with each step and how long it has taken. Then the draft stops and shows you the [magic paths](/guides/adaptive/magic-paths/) it found, for you to check. After **Continue**, your site is dealt back to you as a row of cards. **Nothing is written yet.** Each card says what it makes and why you were dealt it.

| Card                                                             | Makes                                                                                                                                                 |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home**                                                         | Your home page. Always there                                                                                                                          |
| **Magic paths**                                                  | A question on Home, and a section for each answer. See [Magic paths](/guides/adaptive/magic-paths/)                                                   |
| **Services**                                                     | A page for each service, six at most, and a way in from Home                                                                                          |
| **People**, **Events**, **Questions**                            | A page with the [list block](/guides/pages/people-news-events-questions/) of that kind. Each person, event and question becomes a record you can edit |
| **News**                                                         | A page with the News block. Your longer articles become pages, in your own words, on the day you first published them. The newest 10                  |
| **Our story**, **Our work**, **Visit**, **Take part**, **Watch** | A page each                                                                                                                                           |

- To accept them, click **Build my site**.
- To change them, turn on **Advanced**. Leave a card out or add one, name its pages, choose which services get a page, and move cards with the arrows. The switch stays as you leave it.
- A first draft has ten pages at most. Your articles are not counted.
- If only a home page is worth making, it is made at once.

After the build, **Your cards** opens the same row. A page you add is written; the others stay as they are.

## While it is made

**Here's who we think you are** opens when you click it, and shows the name, one line and the language that were read. Change what is wrong. After a change to these, **Write the pages again from this** makes a new plan; until you click it, the pages stay as they are.

**Your paths** opens the magic paths again, to take one off or look for another. See [Magic paths](/guides/adaptive/magic-paths/).

**Your visitors may also ask** lists questions your material does not answer.

The pages appear section by section. A section that could not be written says so, with **Try again**.

On a new site **Make it yours** comes after **Save these drafts**, with the name, slogan, description, footer, logo, colours and fonts filled in. Change what you like. Under **Ready to launch?**, keep the site in staging while you build it, or launch it. **Continue** sets the site up and shows your pages.

## Save the drafts

1. Click **Save these drafts**. It is available once every section is ready.
2. Your people, news, events and questions are added to **Content** as records, then the pages are saved.
3. Click **Open your home page in the editor**, or **Edit** beside another page.
4. When you are ready, click **Publish them together**. The home page is published last, so its menu never leads to a missing page. Then click **Visit your site**.

- The first page goes into your home page only when that is an empty draft. Otherwise it becomes a new page. A page with something on it is not changed.
- If your site already has a category called `people`, `news`, `events` or `questions` with fields of its own, it is not changed. The draft uses another, such as `people-2`.
- A site with no menu gets one that links the new pages.
- An address already in use gets a number after it, such as `/people-1`.
- On a site that has a published page, the draft keeps the site's own fonts and colours.

## Change a section

In the editor, each drafted section has a purple button titled **Change this section**. Choose **Shorter**, **Bolder**, **Plainer**, **Another layout** or **Start again**, or type what you want and click **Change It**. You see the new version first, and your section is replaced only when you accept it.

A section you add yourself with **Creative Design** has a switch, **In this page's look**, that gives it the page's colours, fonts and rules.

## What a draft may say

Each fact in a draft is tied to words copied from your material, and a fact whose words are not found there is dropped. A claim, such as a result or a number, is to be reported as what someone said. Read the draft before you publish it: these rules lower the chance of a mistake and do not remove it.

## What it costs

The calls are paid from your own account. In our tests with Claude a draft cost between 30 and 95 US cents. **Advanced > API Integrations > Designs and copy** says about what this month has cost. Each changed section is one or two more calls.

:::caution[Not yet]

- Three pages at most in one draft.
- The languages offered are English, French, Spanish, German, Italian, Portuguese and Dutch. Magic paths are in English only.
- An unsaved draft is deleted after 30 days.
  :::

## Related

- [Bring a draft](/guides/pages/bring-a-draft/)
- [Magic paths](/guides/adaptive/magic-paths/)
- [Design a pane with AI](/guides/pages/design-with-ai/)
- [Limits](/reference/limits/)
