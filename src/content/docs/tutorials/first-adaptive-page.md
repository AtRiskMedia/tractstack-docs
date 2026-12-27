---
title: Your first adaptive page
description: How does a page change for a visitor?
type: tutorial
reader: site owner
sources:
  - C-ADAPT-01
  - C-ADAPT-02
  - C-ADAPT-05
  - C-ADAPT-07
  - C-ADAPT-08
  - C-ADAPT-09
  - C-ADAPT-10
  - C-ANALYTICS-05
  - C-ANALYTICS-11
  - C-EDITOR-02
  - C-EDITOR-05
  - C-RENDER-05
  - C-SESSION-01
  - C-SESSION-03
  - C-ANALYTICS-19
needs: A Tract Stack site you can sign in to as an admin or editor. No outside service. All install modes.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
draft: true
sidebar:
  order: 2
---

**For:** site owners. **Needs:** the page from [Your first page](/tutorials/first-page/). No outside service.

## What you will make

A home page that asks the visitor one question with two buttons. Each answer shows a different section of the page (a **Pane** on screen; this page says "pane").

## Before you start

- You have done [Your first page](/tutorials/first-page/). Your home page has three panes and is saved.
- You are signed in to StoryKeep as an admin or an editor.
- Your browser can open a private window.

This tutorial makes each part by hand, so you see how they fit. When you know them, **Ask a Question** in **Your StoryKeep** makes them all from one form: see [Ask visitors a question](/guides/adaptive/ask-a-question/#the-quick-way).

## Steps

### 1. Create a question

In StoryKeep, open **Content**, then the **Visitor questions** tab. Click **New Question**.

You should see the **New Visitor Question** form.

The server calls such a question a belief. Type `Reader type` in **Title**. Type `readertype` in **Slug**; a slug is letters only. Set **Scale Type** to **Custom Values**.

Type `Writer` in the box that says "Enter custom value" and click the **+** button next to it. Type `Teacher` and click **+** again. Click **Save Question**.

You should see "Reader type" in the list of questions.

### 2. Open the home page in the editor

Open the **Content** tab. On the card marked **Home**, click **Edit**.

You should see your home page with its three panes in the editor.

### 3. Add the question to the first pane

On the editor's tool bar, choose **Add** ("Add new element, e.g. paragraph or image"). In **Add Elements**, click **Identity As**. Then click the **+** that appears under the paragraph in the first pane.

You should see the widget's settings, with a menu that says **Select a belief**.

Choose **Reader type**. Under **Target Values (select which options to include)**, tick **Writer** and **Teacher**. Type `Which one are you?` in **Prompt**.

You should see two buttons, **Writer** and **Teacher**, in the first pane.

This control is the **Identify As Widget**. It gives one button per value you ticked.

### 4. Show the second pane only to writers

Find the bar of the second pane. Click **Everyone sees this**.

You should see the **Who sees this** panel, with **Show Content When** and **Hide Content When**.

Under **Show Content When**, click the **+** button (its tooltip is "Add Show Condition"). In **Select a question**, choose **Reader type**. Under **Select Values**, choose **Writer**. Click **← Go Back**.

You should see **Only some visitors see this** in the bar of the second pane.

### 5. Show the third pane only to teachers

Find the bar of the third pane. Click **Everyone sees this**. Under **Show Content When**, add a condition for **Reader type** with the value **Teacher**. Click **← Go Back**.

You should see **Only some visitors see this** in the bar of the third pane.

:::caution[Not yet]
The editor cannot show you what a visitor with a given answer sees. It always shows every pane. To test the rules, you visit the page as a new visitor, as in the next steps. There is no workaround in the editor.
:::

### 6. Save

Click **Save** in the editor's header.

You should see the **Save** button disappear when the save ends.

### 7. Visit the page as a new visitor

Open a private window in your browser. Go to your site's address.

You should see the first pane, with the prompt "Which one are you?" and the **Writer** and **Teacher** buttons. The second and third panes are not shown.

### 8. Answer the question

Click **Writer**.

You should see the second pane appear without a page reload. The page scrolls to it. The **Writer** button is highlighted and **Teacher** is muted.

### 9. Take the answer back

Under the second pane there is a round button. Its tooltip is "Go Back". Click it.

You should see the second pane disappear. The page scrolls back to the pane with the question.

### 10. Give the other answer

Click **Teacher**.

You should see the third pane appear. The second pane stays hidden.

### 11. Look at the journey chart

Close the private window. In your normal window, open StoryKeep. On the **Analytics** tab, find **User Journey Analytics**.

You should see a journey chart. Your visit from the private window is one of the visitors it counts.

:::caution[Not yet]
The funnel that every site starts with has steps for entering the site, viewing pages and reading panes. It has no step for answers, so the **Writer** and **Teacher** clicks are not shown in this chart. Funnels cannot be edited in StoryKeep.
:::

## What you made

- A question for visitors: a belief (**Visitor questions** tab in Content; `belief`) with two custom values.
- A row of persona buttons: the **Identify As Widget**.
- Two visibility rules (the **Who sees this** panel; `heldBeliefs`). Each pane shows only when the visitor's answer matches.
- A **Go Back** button, which Tract Stack adds by itself to a pane that a rule revealed.

When the visitor clicked a button, the server worked out which panes depend on that answer. The browser fetched only those panes.

A pane hidden by a rule is still in the page's HTML source. Do not use rules to hide secrets.

The site records visits, reading time, clicks and answers for every visitor, sets two first-party cookies on the first page view, and keeps the records of what they do until you remove them from the database. The "Remember me in this browser" switch changes how long the cookies last. It does not stop or delete what the server stores.

To see what happens on the server when a visitor answers, read [What happens when a visitor answers](/how-it-works/visitor-answers/).

## Next

[Turn a video into a page](/tutorials/video-to-page/)
