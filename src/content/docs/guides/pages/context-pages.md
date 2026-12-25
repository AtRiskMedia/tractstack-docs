---
title: Make a context page
description: How do I give one piece of supporting content its own URL?
type: how-to
reader: site owner
sources:
  - C-MODEL-07
  - C-RENDER-09
  - C-WEBPRESS-01
  - C-WEBPRESS-03
  - C-WEBPRESS-11
  - C-STORYKEEP-12
  - C-ADAPT-02
  - C-ADAPT-11
  - C-EDITOR-12
  - fixes/02-A1
  - fixes/04-real-404
needs: A site you can sign in to as an admin or editor. All install modes. No outside service.
checked: 2026-12-13, branch four, from the code audit (not walked on a running site)
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing beyond a site you can sign in to.

A context page (**Context Page** in StoryKeep) is a single pane with its own address, `/context/<slug>`. A pane is a section of a page. Use it for supporting content you link to from other pages, such as a definition or a policy note.

## Create a context page

1. In StoryKeep, open **Manage Content**. On the **Summary** tab, under **Quick Actions**, click **+ New Context Page**.
2. The editor opens at `/context/create/edit` with the **Page Title** dialog. Type a title of at least 5 characters. The slug is made from it.
3. Build the one pane from the menu the page opens on. A context page has no **Visual Break** and no **Re-use Pane**.
4. Click **Save**.

To edit it later, open `/context/<slug>/edit`.

## Link to it

In the action builder of a button, link or menu link, choose **Action Type** "Navigation", then **Navigation Target** "Context", then the page in **Select Context Pane**. In the action language this is `(goto (context <slug>))`.

## What the visitor sees

The context page is shown in your site's normal layout, with a **Close** button. **Close** returns the visitor to the page they came from on your site. If they arrived from somewhere else, the button reads **Home** and goes to the home page.

A context page is listed in `/sitemap.xml` and is found by site search.

**New in Tract Stack 4.** An unknown context slug answers with HTTP status 404 and the not-found page. Before, the visitor got a blank page.

## Check it worked

- Open `/context/<slug>` in a private window. You should see the pane and a **Close** or **Home** button.
- Click a link to it from one of your pages, then **Close**. You are back on that page.

:::danger[Known problem]
On **Manage Content > Panes**, context pages are listed as unused, because no page holds them. **Select All Unused** selects them. Check the list before you click **Delete (N)**, or you delete your context pages.
:::

:::caution[Not yet]

- Since 2.17.0 a context page can have a description of its own. Set it in **Content > Search & Share**, where every context page is listed with the pages. Until it has one, its description is the site's **Open Graph Description**. A context page has no topics. It can also have a share image of its own: **Make missing cards** on the same screen draws a card with its title. Until it has one it shows the site's.
- A context page cannot be shown or hidden by a visitor's answers: **Magic Paths** is not offered on context panes.
- A context page is always exactly one pane.
  :::

## Related

- [Routes](/reference/routes/)
- [Actions language](/reference/actions/)
- [A page is a list of panes](/how-it-works/panes/)
