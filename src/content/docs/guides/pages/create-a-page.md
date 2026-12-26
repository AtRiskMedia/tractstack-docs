---
title: Create a page and set its address
description: How do I add a page, name it and choose its URL?
type: how-to
reader: site owner
sources:
  - C-MODEL-01
  - C-MODEL-08
  - C-MODEL-09
  - C-MODEL-10
  - C-MODEL-12
  - C-EDITOR-01
  - C-EDITOR-18
  - C-EDITOR-22
  - C-EDITOR-26
  - C-STORYKEEP-08
  - C-STORYKEEP-12
  - C-WEBPRESS-03
  - fixes/04-real-404
needs: A site you can sign in to as an admin or editor. All install modes. No outside service.
checked: 2026-12-13, branch four, from the code audit (not walked on a running site)
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing beyond a site you can sign in to.

A page is called a **Story Fragment** in Manage Content (`storyfragment` in the API). This guide says "page" from here on. A page is an ordered list of panes. A pane is a section of a page.

## Create a page

1. In StoryKeep, open **Manage Content**.
2. On the **Summary** tab, under **Quick Actions**, click **+ New Story Fragment**. (The **Story Fragments** tab has the same action, named **Create Story Fragment**.)
3. The editor opens at `/create/edit` with a **Page Title** dialog. Type a title of at least 5 characters.
4. Confirm the title. The editor makes an address (the slug) from the title. It checks the slug against every page and pane on the site.
5. The empty page opens on the **Add a Pane** menu. Add at least one pane. See [Add and arrange panes](/guides/pages/add-and-arrange-panes/).
6. Click **Save** to keep the page as a draft, or **Save and publish** to make it public at once.

Clicking the dark area around the **Page Title** dialog closes the editor and returns you to `/storykeep`.

## Drafts and publishing

**New in 2.18.0.** Every new page is a draft. Only people signed in to StoryKeep can see it: at its own address, under a bar that says "Draft". For everyone else the address answers "404 - Page Not Found", as if the page had never been made. A draft is not in the sitemap, the RSS feed, `/llms.txt`, page lists or site search.

| The page                                | Buttons in the editor                |
| --------------------------------------- | ------------------------------------ |
| A draft with changes that are not saved | **Save** and **Save and publish**    |
| A draft with everything saved           | **Save** (greyed) and **Publish**    |
| A published page                        | **Save**, while something is unsaved |

- **Save** alone never publishes a draft. When a draft with a title and at least one section is saved, the save window asks "Publish this page?" and has a **Publish** button. On a published page a save is live at once.
- A page needs at least one section before it can be published.
- To make a published page a draft again, open it in the editor and click **Unpublish** in the bar above the first pane. If a menu links to the page, you are told which one. The address stops at once. The sitemap, the feed and `/llms.txt` can list the page for up to an hour more.
- A new site's home page is a draft too. Once it is published it stays published.
- **Web Pages** and the **Story Fragments** tab mark each draft, and the tab can list **Drafts only**.
- A draft can be edited and published by any admin or editor.

A draft hides a whole page. It is not a private copy of a page that is already live. A context page has no draft: it is public once saved.

## Change the address

The address of a page is `/<slug>`.

1. Open the page in the editor (`/<slug>/edit`).
2. In the page bar, click **Slug: …**. The **Slug (url)** panel opens.
3. Type the new slug. The rules:
   - lowercase letters, digits and hyphens only;
   - no hyphen at the start or end, and no two hyphens in a row;
   - 3 to 60 characters is valid; 61 to 75 shows a warning; the box stops at 75;
   - not one of the reserved words: `api`, `privacy`, `terms`, `collections`, `create`, `edit`, `concierge`, `context`, `products`, `storykeep`, `cart`, `404`, `transcribe`, `sitemap`, `sandbox`, `robots`, `llm`, `custom`, `media`, `codehooks`.
4. Click **Save**.

The slug of the current home page is locked. To change it, first make another page the home page.

:::caution[Not yet]

- An address is one segment: `/about` works, `/about/team` does not. There are no nested paths.
- The editor checks a new slug only against the pages and panes loaded in the editor. If another page already uses the slug, the save fails with a database error. Pick another slug and save again.
- Menus and links you wrote by hand still point at the old address. Update them yourself.

See [Limits](/reference/limits/).
:::

:::note[New in Tract Stack 4]
When you change a page's slug and save, the old address answers with a permanent redirect (301) to the new one. Changing it again points every older address at the newest one, so there is always one hop. A redirect is used only when no page has the address, and the query string is not carried over. To list, add or remove redirects, open StoryKeep > **Manage Content**, sub-tab **Redirects** (admins and editors). Type the old slug in **Old path**, choose the page in **Target page** and click **Add Redirect**. The trash button removes one. The old path must not be a live page's slug, and the target must be a live page. Scripts can also use the API. See [Routes](/reference/routes/#redirects-for-moved-pages).
:::

## Make a page the home page

1. Open the page in the editor.
2. Click **Slug: …** and turn on **Set as Home Page**.
3. Click **Save**. The last stage of the save is "Updating home page...". For a draft the only button is **Save and publish**, because another page can only become the home page once it is public.

The home page is the page whose slug matches the site setting `HOME_SLUG`. A new site starts with `hello`. Both admins and editors can change it.

The home page always answers at `/`. If a visitor asks for it by its own slug, they are sent to `/`.

## Delete a page

1. In StoryKeep, open **Manage Content** and the **Story Fragments** tab.
2. Find the page. The table has 20 rows per screen and a search box (**Search story fragments...**) for title and slug.
3. Click **Delete** and confirm.

**Delete** is greyed out in three cases. Its tooltip says which one:

- the dependency scan has not finished;
- the page is the home page;
- other content points to the page, for example a menu link.

Deleting a page removes its pane list, topics, description and search entry. The panes themselves stay stored. Panes that are no longer on any page are listed under **Orphaned Content** on the **Summary** tab and as unused on the **Panes** tab.

## What a visitor gets at an address

**New in Tract Stack 4.** An address with no page behind it answers with HTTP status 404 and the not-found page, at the address that was asked for. There is no redirect to `/404` or to the home page. This covers a deleted page. The old address of a renamed page answers with a redirect to the new one (see above).

The not-found page is titled "404 - Page Not Found". It says "The page could not be found." and has a **Go to Home** link. It does not use your site's header, menu, footer or brand colours, and its text is fixed English.

A page with no panes is not shown to visitors: its address answers 404. Until the home page is published and has a pane, visitors to the site see "This site is being set up".

## Check it worked

- Publish the page, then open `/<slug>` in a private window. You should see the page.
- Open the old slug after a rename. You should see the not-found page.
- In **Manage Content > Story Fragments**, the **Status** column reads **Home**, **Published** or **Draft**.

:::caution[Not yet]

- A page cannot be scheduled, and a published page has no draft copy: saving it changes it live.
- There is no revision history. A save replaces the previous version.
- Two people saving the same page overwrite each other. Nothing warns either of them.
- There is no duplicate or archive action for pages.
- The server does not itself refuse to delete the home page or a page a menu links to. Only the StoryKeep table guards it.
  :::

## Related

- [Limits](/reference/limits/)
- [Routes](/reference/routes/)
- [Roles and permissions](/reference/roles/)
- [A page is a list of panes](/how-it-works/panes/)
