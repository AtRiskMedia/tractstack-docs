---
title: Make a link for each place you share
description: How do I see who came from a video, a newsletter or a poster?
type: how-to
reader: site owner
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: signed in as admin or editor; all install modes
checked: 2026-12-26, branch storyinit, from the code
---

**For:** site owners signed in as admin or editor.

**New in 2.19.0.** A campaign is a link to one of your pages with an ending of its own, such as `https://example.com/?from=lighting-video`. Analytics then shows who came by it and what they did.

## Make a link

1. In **Analytics**, at **User Journey Analytics**, click **Campaigns**, then **New campaign**. Or in **Content**, click **Share a link** on a published page.
2. Fill in **What will you call it?**.
3. Choose the page under **Which page does the link go to?**.
4. Under **Which sections should they see?**, leave **What everyone sees**, or choose one of a question's answers.
5. Change **How should the link end?** if you like: lowercase letters, digits and single hyphens, 40 at most. It cannot be changed later, because the link is already out in the world.
6. Click **Make the link**, then **Copy link**.

## Open a path from a link

A link can open the sections written for one answer. A video for shop owners can lead to your page as shop owners see it. This is not recorded as an answer: following a link is not saying who you are. If the visitor has already answered that question, their own answer stands.

## See who came

- Each campaign shows its visitors in all: distinct browsers that did something on the site.
- At the top of the Dashboard, **Came from** lists the campaigns and the sites that linked to you. Press one, and everything below is about those visitors.
- To see them as the first column of the journey chart, choose **Came from** under **Start the journey chart with**.

## Sites that link to you

When someone arrives from another website, the site's host name is kept, such as `example.org`. The page they were on is not. A site can hold 200 of these names; after that, new ones are not added. Many apps and sites send no such information, and those visitors have no "came from".

## Put a campaign away

**Archive** hides it from the list. Its link still works and is still counted. **Restore** brings it back. There is no delete.

:::caution[Limits]

- A link to a draft page answers 404 for visitors until the page is published.
- Someone who opens the site by a second campaign link starts a new visit under that campaign. A reload adds nothing.
- `utm_` parameters are not read.
  :::

## Related

- [Read your analytics](/guides/adaptive/read-analytics/)
- [Magic paths](/guides/adaptive/magic-paths/)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)
