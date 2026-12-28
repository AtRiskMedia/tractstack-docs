---
title: Your first page
description: Can I make a real page with this?
type: tutorial
reader: site owner
sources:
  - C-STORYKEEP-02
  - C-STORYKEEP-03
  - C-STORYKEEP-05
  - C-STORYKEEP-09
  - C-EDITOR-01
  - C-EDITOR-03
  - C-EDITOR-08
  - C-EDITOR-12
  - C-EDITOR-13
  - C-EDITOR-17
  - C-EDITOR-19
  - C-EDITOR-22
  - C-EDITOR-23
  - Fix A1 (built, not smoke-tested)
needs: A Tract Stack site you can sign in to as the main admin. No outside service. All install modes.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
draft: true
sidebar:
  order: 1
---

**For:** site owners. **Needs:** a Tract Stack site and its main admin sign-in. No outside service.

## What you will make

A home page with three sections, a page title, a description for search results, and a menu with one link.

## Before you start

- You have a new Tract Stack site that nobody has set up yet.
- You have the main admin's username and password. On a new site the main admin's username is `admin`.

If you do not have a site yet, do [Install a development copy](/tutorials/install-dev-copy/) first.

## Steps

### 1. Sign in

Open your site's address followed by `/storykeep/login`. Type `admin` in **Username** and your password in **Password**. Click **Sign in**. (If you have just filled in the **Install Tract Stack** form, you are signed in already.)

You should see "What kind of story are you keeping?"

### 2. Set the site up

**Website** is already ticked, and stays so. Click **Continue**. You can add another kind at any time.

You should see "Start from what you already have". This tutorial builds a page by hand, so click **Skip this wizard**. (To begin from your own website instead, see [Start from what you have](/guides/pages/first-draft/).)

You should see "Make it yours".

Type a name in **Site name** and choose a set of colours. Leave the rest. Under **Ready to launch?** your site stays in staging: search engines are asked not to list it until you say so. Click **Open my StoryKeep**.

You should see a yellow banner that says staging mode is on, and under it StoryKeep, the back office of your site, with a card called **Your StoryKeep** under the tabs. It lists what the site still needs.

### 3. Open your home page in the editor

At **Write your home page**, click **Start From What I Have**, then **Start with an empty page**. (If your site has no key for drafting, that link is at the foot of the page.)

You should see the page editor with a **Page Title** dialog in front of it.

A new site already has an empty home page, a draft, at the address `hello`. If you click the dark area around the dialog, you go back to StoryKeep.

### 4. Give the page a title

Type `Short lessons on writing clear web pages` in the box. A title needs at least 5 characters. Between 35 and 60 characters the panel says "Perfect title length!". The box takes at most 70 characters. Click **Save**.

You should see a panel for designing the first section of the page, with a card called **Design Library**.

A page is a list of sections. On screen a section is called a **Pane**. The rest of this page says "pane".

### 5. Add a pane from the design library

Click **Design Library**. Choose **One column hero**.

You should see **Customize Design**, with "Selected: One column hero" and the option **Use Original** chosen.

Click **Use Original Content**.

You should see a pane with a heading and a paragraph of sample text on your page.

### 6. Write your own heading and paragraph

The editor starts in **Write** mode ("Click to edit text"). Click the heading in the pane. Type your own heading. Press Enter.

You should see your heading in place of the sample text, and a **Save** button in the editor's header.

Click the paragraph under it. Type a sentence or two about your site. Press Enter.

You should see your paragraph in the pane.

Enter keeps your text. Escape throws away what you typed in that block.

### 7. Add a second pane

Below the first pane, click **Insert Pane here**. Click **Design Library** and choose **Two column hero**. Click **Use Original Content**.

You should see a second pane under the first one.

### 8. Add a third pane

Below the second pane, click **Insert Pane here**. Click **Design Library** and choose **Boxed Light Hero**. Click **Use Original Content**.

You should see three panes on the page.

### 9. Describe the page for search results

In the bar above the first pane, click **SEO Ready?**.

You should see the **Page SEO** panel.

Type one sentence about the page in **Page Description**. Click **Apply Changes**.

You should see the panel close.

### 10. Save the page

Click **Save** in the editor's header.

You should see a progress window. When it ends, it asks "Publish this page?" Click **Publish**.

You should see "Published. Everyone can see this page now." Click **Keep Editing**.

:::caution[Not yet]
Every new page is a draft until you publish it, the home page too. After that, each save of the page is live at once: see [Drafts and publishing](/guides/pages/create-a-page/#drafts-and-publishing). A page cannot be scheduled. Undo keeps 500 steps for the editing session and clears when you save. It cannot be changed. See [Limits](/reference/limits/).
:::

### 11. Make a menu

Open your site's address followed by `/storykeep`. In **Your StoryKeep**, at **Make a menu**, click **Create a Menu**.

You should see the **Create Menu** form.

Type `Main menu` in **Menu Title**. Click **Add Link**. Type `Home` in **Link Name**. Under **Link Action**, set **Action Type** to **Navigation**, then set **Navigation Target** to **Home Page**. Tick **Featured link**. Click **Save Menu**.

You should see "Main menu" in the list of menus.

### 12. Attach the menu to the page

Open `/storykeep` again. In **Your StoryKeep**, click **Add Menu to Home Page**.

You should see the editor with the **Menu Configuration** panel open.

Click **Select a menu...** and choose **Main menu**.

You should see **Has Menu** in the bar above the first pane.

Click **Save**.

You should see the **Save** button disappear again.

### 13. View the page

Click **Visit Page** (the globe icon) in the editor's header.

You should see your home page at the site's address. The header shows your site's name. On a wide window it shows the **Home** link too. Your three panes follow. The footer lists the **Home** link too.

## What you made

- A page that is the site's home page.
- Three panes on that page. Two came from the design library as they were. One holds your own heading and paragraph.
- A page title and a **Page Description**.
- A menu, which is its own item in StoryKeep. You attached it to the page.

New in Tract Stack 4 (`astro-tractstack` 2.13.0): because **Site URL** is set, the page's HTML carries WebSite and WebPage structured data. The WebPage entry uses the page title and the **Page Description** you wrote. See [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/).

To understand what a pane is and why a page is built from them, read [A page is a list of panes](/how-it-works/panes/).

## Next

[Your first adaptive page](/tutorials/first-adaptive-page/)
