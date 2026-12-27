---
title: Your first code hook, with an AI agent
description: How do I add something the product does not ship?
type: tutorial
reader: developer
sources:
  - C-EXTEND-01
  - C-EXTEND-03
  - C-EXTEND-06
  - C-EXTEND-14
  - C-EXTEND-17
  - C-EXTEND-21
  - C-EXTEND-22
  - C-EXTEND-23
  - C-EXTEND-27
  - C-AI-16
  - EXTEND For the docs (labels, id rules)
needs: A single-site production install made by the Tract Stack installer. An admin or editor sign-in. A coding agent of your choice.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
draft: true
sidebar:
  order: 5
  badge:
    text: Single-site only
---

**For:** developers. **Needs:** a single-site production install made by the installer, and a coding agent you already use.

:::note[Single-site only. Production only.]
**Extend** is switched off on a multi-site server. Its tab is hidden there. **Rebuild site** works only on a production install made by the installer. In a development copy and under `astro dev`, the **Build** panel is hidden.
:::

## What you will make

A section on your home page (a **Pane** on screen; this page says "pane") that lists people from a record type you define. A coding agent writes the code. You paste it into the site, rebuild, and then roll the site back to an earlier build.

## Before you start

- You have a single-site production install made by the installer. See [Install a production site](/guides/operate/install-production/).
- You are signed in to StoryKeep as an admin or an editor. You can see the **Extend** tab.
- Your home page has at least one pane, as in [Your first page](/tutorials/first-page/).
- You have a coding agent open in another window.

## Steps

### 1. Define a record type

In StoryKeep, open **Content**, then the **Kinds of thing** tab. Click **New Category**.

You should see **Create Resource Category**.

Type `team` in **Category Name**. The name cannot be changed later. Type `role` in the box that says "Field name (e.g., description, price)" and click **Add Field**. Leave **Type** on **Text**. Click **Save Category**.

You should see a new tab called **Team** next to the other Content tabs.

### 2. Add two records

Open the **Team** tab. Click **Create Team** at the top of the tab.

You should see a form with **Title**, **Slug**, **One-liner** and **role**.

Type `Ana` in **Title**, `ana` in **Slug**, `Edits the videos.` in **One-liner** and `Editor` in **role**. Click **Save Resource**.

Create a second record: `Ben`, `ben`, `Answers the email.`, `Producer`.

You should see both records in the **Team** tab.

### 3. Copy the context for your agent

Open the **Extend** tab. Click **Extend with an AI agent**.

You should see **Base context**, then **Building blocks**, then **Publish and verify**.

On **Base context**, click **Copy context**. Paste it into your agent. Under **Building blocks**, open **Codehook (pane)** and click **Copy context**. Paste it into your agent after the first one.

### 4. Ask for the hook

Send your agent this request, after the two contexts:

```text
Write a codehook with the id team-list. It lists every resource in the
category "team". For each one, show its title, its one-liner and its
"role" field. Put the heading <h2>Our team</h2> above the list.
```

You should see a reply with one complete file headed by its path, `src/pages/codehooks/team-list.astro`. The reply ends with three lines: `Rebuild:`, `New Tailwind classes:` and `custom.css changed:`.

The base context told the agent where it may write, which ids are allowed and how to format the reply.

### 5. Create the hook in Extend

On the **Extend** tab, under **Source**, open **Hooks**. Type `team-list` in the box that says "id (a-z…)". Leave the kind on **astro**. Click **Create hook**.

You should see `hook:team-list` in the list of hooks.

### 6. Paste the code

On the `hook:team-list` row, click **blade**.

You should see the file in an editor.

Replace everything in the editor with the file from your agent's reply. Leave out the path line and the three lines at the end. Click **Save**.

You should see the badge **saved** on the `hook:team-list` row.

### 7. Rebuild the site

Under **Build**, click **Rebuild site**.

You should see the **Rebuild site** window show **Phase:** queued, building, swapping and reloading, and then "Rebuild succeeded". Click **Continue**.

If the build fails, the window shows the last lines of the build log. Your running site stays as it was. Send those lines to your agent and paste its corrected file, then rebuild again.

### 8. Put the hook on your home page

Open the **Content** tab. On the card marked **Home**, click **Edit**. Under the last pane, click **Insert Pane here**. Click **Ready-made Block**. Type `team-list` in "Search the blocks..." and choose it.

You should see a new pane at the end of the page. In the editor it shows a box with the hook's name, `team-list`, not the hook's output.

Click **Save**. Then click **Visit Page**.

You should see "Our team" with Ana and Ben, their one-liners and their roles.

### 9. Change the hook and rebuild

Go back to the **Extend** tab. On the `hook:team-list` row, click **blade**. Change `Our team` to `The people behind this site`. Click **Save**. Under **Build**, click **Rebuild site** and wait until it succeeds.

Reload your home page.

You should see the heading "The people behind this site".

### 10. Roll back to the first build

On the **Extend** tab, under **Build**, open **History**.

You should see a site point for each of your two builds. The newest is marked **current**.

On the point before it, click **Restore site to this point**. Confirm the message "A rebuild starts immediately after restore."

You should see a rebuild start and succeed.

Reload your home page.

You should see the heading "Our team" again.

## What you made

- A record type you defined (**Resources** tab, **New Category**; `resource`) with two records.
- A ready-made block (**Ready-made Block**; `codeHookTarget`): a pane whose HTML the server builds from your records when the page is requested.
- Two builds of the site, and a rollback from the second to the first.

A site point holds your code, your uploaded assets and `custom.css`. It does not hold pages, records or settings. Three points are kept by default.

:::caution[Not yet]

- Your agent cannot act on your site. There is no API, token or server it can connect to. You copy and paste, as in this tutorial.
- Nothing checks that a pasted reply follows the format the base context asks for.
- Code that builds but fails when a page is requested still goes live. The way back is **Restore site to this point**, as in step 10.
- Editors as well as admins can write code that runs on the server.
  :::

To understand what a rebuild does on the server, read [The build system](/how-it-works/build-system/).

## Next

[Work with an outside AI agent](/guides/extend/work-with-an-ai-agent/)
