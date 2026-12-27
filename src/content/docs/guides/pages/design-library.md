---
title: Use the design library
description: How do I reuse a design I like?
type: how-to
reader: site owner
sources:
  - C-EDITOR-12
  - C-EDITOR-13
  - C-EDITOR-24
  - C-EDITOR-26
  - C-AI-07
  - C-AI-17
  - C-TENANCY-16
needs: A site you can sign in to as an admin or editor. All install modes. Writing new copy with a prompt needs a key for Claude, ChatGPT, Gemini or AssemblyAI.
checked: 2026-12-13, branch four, from the code audit (not walked on a running site)
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing to save or insert designs. **Write a prompt** needs a key for Claude, ChatGPT, Gemini or AssemblyAI, entered by the main admin under **Advanced > API Integrations** (see [Turn features on and connect services](/guides/site/features-and-services/)).

The design library is a list of saved pane designs for your site. A pane is a section of a page. Every new site starts with 11 shipped designs in the category "default". Three of them are locked.

## Save a pane to the library

1. In the editor, click the archive icon **Save Pane to Design Library** on the pane bar.
2. Give it a title. Choose a category, or type a **New Category Name**.
3. Choose what happens to the pane's words:
   - **Retain Copy** keeps them;
   - **Lorem Ipsum** replaces them with filler text;
   - **Blank** removes them.
4. Lock the design if it should always be inserted exactly as saved.
5. Save.

A design with the same title and category as an existing one replaces it.

The library is part of the site settings. Editors can change it as well as admins.

## Insert a design from the library

1. Click **Insert Pane here**, then **Design Library**.
2. At **2. Choose a Design**, browse the thumbnails. There are 12 per screen, a category filter and a title search.
3. Choose a design.
   - A locked design is inserted at once.
   - Any other design opens a copy step (**Customize Design**) with three choices.
4. In the copy step, choose one:
   - **Use Original** keeps the saved words;
   - **Provide Copy (Markdown)** uses words you paste in;
   - **Write a prompt** has the model write new words into the design. The design stays as it is: the model writes copy only, and a class it puts on a heading or a paragraph is removed. The step shows "Writing Content..." while it runs.
5. Click **Save** in the editor header.

**Write a prompt** sends your prompt to the service that writes your designs and copy. **Use Original** and **Provide Copy (Markdown)** make no outside call.

:::caution[Not yet]
The **Design Library** card and the copy step show even when the site has no key for Claude, ChatGPT, Gemini or AssemblyAI. The copy step opens on **Write a prompt**. Without a key that call answers "Choose what writes your designs and copy, under Advanced settings, to use this." Choose **Use Original** or **Provide Copy (Markdown)** instead.
:::

## Restyle a pane from the library

1. On the pane bar, click **Restyle Pane from Design Library**.
2. Choose a design. Only designs with the same number of text blocks as the pane are offered.
3. Confirm. The pane takes the design and keeps its words. This is one undo step.

## Check it worked

- After saving a design, open **Design Library** from **Insert Pane here**. Your design is listed under its category.
- After a restyle, the pane shows the new look with the same words.

:::caution[Not yet]

- Creative panes cannot be saved to the library or restyled from it.
- A site whose settings folder was made without the normal setup has no library file. Its library is empty.
  :::

## Related

- [Files and folders](/reference/files-and-folders/)
- [Roles and permissions](/reference/roles/)
- [Design a pane with AI](/guides/pages/design-with-ai/)
