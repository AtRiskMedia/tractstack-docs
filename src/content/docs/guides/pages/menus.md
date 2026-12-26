---
title: Build a menu
description: How do I make navigation and put it on pages?
type: how-to
reader: site owner
sources:
  - C-STORYKEEP-09
  - C-EDITOR-19
  - C-MODEL-10
  - C-MODEL-13
  - C-ADAPT-11
needs: A site you can sign in to as an admin or editor. All install modes. No outside service.
checked: 2026-12-13, branch four, from the code audit (not walked on a running site)
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing beyond a site you can sign in to.

A menu is its own item in StoryKeep: a titled list of links. You make it once and attach it to each page that should show it.

## Create a menu

1. In StoryKeep, open **Manage Content** and the **Menus** tab. (The step **Make a menu** in **Your StoryKeep** opens the same form.)
2. Click **Create Menu**.
3. Fill **Menu Title**. **Theme** has one choice, **Default**.
4. Under **Menu Links**, click **Add Link** for each link and fill:
   - **Link Name**: the text visitors see;
   - **Description**;
   - **Link Action**: where the link goes, built with the action builder. A plain link goes to a page, a context page, the home page or a web address;
   - **Featured link**: tick it to show the link in the header on desktop.
5. Use the move up and move down buttons to set the order. The order of links in the menu is the order visitors see.
6. Click **Save Menu**.

## Attach the menu to a page

1. Open the page in the editor.
2. In the page bar, click **No Menu**. The **Menu Configuration** panel opens. Adding `?menu` to the editor address opens it on load.
3. Choose the menu from **Select a menu...**.
4. Click **Save** in the editor header.

The button now reads **Has Menu**. From the same panel, **Unlink menu from this page** removes the menu, and **Edit Menu** opens the menu form in a dialog. You cannot create a menu from this panel.

Repeat for every page that should show the menu.

## Where the links show

| Place           | Links shown                           |
| --------------- | ------------------------------------- |
| Header, desktop | Featured links                        |
| Mobile menu     | Featured links first, then the others |
| Footer          | All links                             |

## A link that records an answer

A **Link Action** can declare an answer to a question instead of going to a page (`declare` or `identifyAs` in the action language). The link then shows as a button. Clicking it records the visitor's answer. See [Make buttons and links act](/guides/adaptive/buttons-and-actions/).

## Check it worked

- Open the page as a visitor on a wide screen. The featured links are in the header.
- Make the window narrow and open the mobile menu. All links are there, featured first.

:::caution[Not yet]

- Menus are attached page by page. There is no site-wide menu setting.
- A menu shows every link to every visitor. Links are not shown or hidden by a visitor's answers.
- Deleting a menu that any page uses is refused. Unlink it from those pages first.
  :::

## Related

- [Actions language](/reference/actions/)
- [StoryKeep screens](/reference/storykeep-screens/)
- [Create a page and set its address](/guides/pages/create-a-page/)
