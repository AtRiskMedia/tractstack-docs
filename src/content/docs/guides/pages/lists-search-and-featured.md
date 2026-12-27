---
title: Add a page list, featured page or search box
description: How do I show a list of my pages, promote one, or put search on a page?
type: how-to
reader: site owner
sources:
  - C-EDITOR-16
  - C-EXTEND-06
  - C-EXTEND-07
  - C-EXTEND-08
  - C-EXTEND-09
  - C-WEBPRESS-11
  - C-STORYKEEP-18
needs: A site you can sign in to as an admin or editor. All install modes. No outside service.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing beyond a site you can sign in to. The page list and featured page need at least one page with a description and a share image.

A ready-made block (**Ready-made Block**; a code hook, `codeHookTarget`) is fed by live data. It fills one pane. A pane is a section of a page. The block is part of the page's HTML when it is sent.

## Add a code hook

1. In the editor, click **Insert Pane here**, then **Ready-made Block**.
2. Type in **Search for a code hook...** and choose the hook by its name:
   - `list-content` for a list of pages;
   - `featured-article` for one promoted page;
   - `search-widget` for a search box;
   - `contact-form` for a contact form (new in Tract Stack 4; offered only while Resend is connected).
3. Click **Set up this block** on the pane bar to set it up (see below).
4. Click **Save**.

`list-content` and `featured-article` cannot be chosen until the site has a page.

## A list of pages

In **Configure Content List**, set:

| Field                | What it does                      |
| -------------------- | --------------------------------- |
| **Optional Title**   | A heading above the list          |
| **Items per page**   | 5, 10, 15 or 20                   |
| **Background Color** | The list's background             |
| **Topics**           | Show only pages with these topics |

The list shows the newest-changed pages first. Visitors page through it with Next and Previous.

:::caution[Not yet]
A page without a **Page Description** or a **Social Share Image** never appears in the list. Set both in **Page SEO** (see [Set search and share details](/guides/pages/search-and-share-details/)). The list sorts by last change only, and lists pages only.
:::

## One featured page

In **Configure Featured Article**, use **Select an Article**. Only pages with a description, content and a share image are offered. The block shows the page's title, description, topics, picture and a link, under the label "Featured Article". You can set a background colour.

The label "Featured Article" is fixed English text.

## A search box on a page

`search-widget` has no setup screen of its own. It shows a large search box with the placeholder "Search for content...".

## A contact form

New in Tract Stack 4. The `contact-form` hook shows a form with Name, Email and Message and a "Send message" button. Each message is emailed to the site's **From Email**.

- **What it needs:** Resend connected (see [Send and edit email](/guides/commerce/email/)). Until then the picker does not offer the hook, and a contact-form pane already placed shows nothing. After connecting Resend, rebuild the site before you add the hook.
- **How to place it:** add a code hook as above and choose `contact-form`. Its setup screen takes a heading, a line under it and the words on the button (since 2.19.0).
- **Limits:** 5 messages per hour from one visitor address (reset when the server restarts). Name up to 100 characters, email up to 254, message up to 5,000. Messages are not stored on the site: one whose email fails after the retries is lost. To reply, use the visitor's address written in the message; there is no Reply-To.

## A mailing list form

New in 2.19.0. The **Mailing list** block asks for a first name and an email. See [Visitor profiles, leads and your mailing list](/guides/adaptive/visitor-profiles-and-leads/).

## People, news, events and questions

New in 2.19.0. Four blocks for lists you keep adding to. See [Show your people, news, events and questions](/guides/pages/people-news-events-questions/).

## The search button in the header

Every visitor page already has a search button (**Search content**) in its header. You do not need a code hook for it.

How search works for visitors:

- suggestions start after 3 typed characters;
- the search covers page titles and descriptions, pane text (creative panes included), context pages and topics;
- choosing a topic lists the pages tagged with it;
- each kind of content returns 10 results at most;
- a query is cut to 100 characters.

:::caution[Not yet]

- Search uses English stemming and English stop words, whatever the site language.
- Results appear in a dialog. There is no results page with its own address.
- Records you define yourself (resources) are found only when the site has collection routes set up.
  :::

## Check it worked

- Open the page as a visitor. The list shows your described pages; the featured block shows the page you chose.
- Type three letters of a word from one of your pages into the search box. Suggestions appear.

## Related

- [Code hooks](/reference/code-hooks/)
- [Limits](/reference/limits/)
- [Show resources with a code hook](/guides/extend/show-resources-with-a-hook/)
