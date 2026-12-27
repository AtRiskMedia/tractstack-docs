---
title: Show your people, news, events and questions
description: How do I put my team, notices, events or FAQ on a page and keep them up to date?
type: how-to
reader: site owner
sources:
  [astro-tractstack 2.19.0 branch storyinit, tractstack-go branch storyinit]
needs: A site you can sign in to as an admin or editor. All install modes. No outside service.
checked: 2026-12-26, branch storyinit
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing beyond a site you can sign in to. New in 2.19.0.

Four ready-made blocks show lists you keep adding to: **People**, **News**, **Events** and **Questions**. You write each person, notice, event or question once, in **Content**. Every page with the block shows the change at the next visit.

## Put the block on a page

1. In the editor, click **Insert Pane here**, then **Ready-made Block**.
2. Choose **People**, **News**, **Events** or **Questions**, and click **Use This Block**.
3. If the site has no such list yet, click **Make the People list** (or the name of yours).
4. Give it a **Heading**, a **Layout** and **Colours**. The block is shown below as visitors will see it.
5. Click **Save**.

The colours and typefaces are your site's own, from **Branding**.

## Fill the list

1. Open **Content**, then the tab **people**, **news**, **events** or **questions**.
2. Click **Create People** (the button carries the list's name).
3. **Title** is the person's name, the headline, the event's name or the question. **Slug** is filled in for you.
4. Fill what you have. Anything left empty is left out, and the block still looks finished.

| List      | Good to know                                                                                                                        |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| People    | The lowest **Weight** comes first. People with a **Group** are shown under its name. With no photos at all, names are shown.        |
| News      | Newest first. For something longer, write a page and give it the topic `news` in **Page SEO**: it joins the list.                   |
| Events    | Soonest first. One that is over leaves by itself. For one that repeats, leave **Date** and write **When**: "Every Sunday, 12 to 6". |
| Questions | A question with no **Answer** is not shown until you write one.                                                                     |

Tick **Cancelled** on an event to say so and keep it in the list.

## Show only some

- **Only some of them** shows the ones you tick, in the order you tick them. It suits a [magic path](/guides/adaptive/magic-paths/): the one person to call, or the two events that matter to that visitor.
- **How many** shows the first few.
- **Group** shows one group.

## If you had a list of that name already

It is never changed. The block shows the fields it knows and leaves out the rest. See [Code hooks](/reference/code-hooks/#people-list-news-list-events-list-and-questions-list) for the names of the fields.

## Check it worked

- Open the page signed out. Your list is there.
- Change one entry in **Content** and load the page again. The change shows.

## Related

- [Define your own content types](/guides/extend/content-types/)
- [Add a page list, featured page or search box](/guides/pages/lists-search-and-featured/)
- [Code hooks](/reference/code-hooks/)
