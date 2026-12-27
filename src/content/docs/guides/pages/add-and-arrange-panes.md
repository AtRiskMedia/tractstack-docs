---
title: Add and arrange panes
description: How do I add, move, reuse and remove sections?
type: how-to
reader: site owner
sources:
  - C-MODEL-03
  - C-MODEL-06
  - C-MODEL-07
  - C-MODEL-09
  - C-EDITOR-06
  - C-EDITOR-07
  - C-EDITOR-08
  - C-EDITOR-12
  - C-EDITOR-24
  - C-ADAPT-11
  - C-MODEL-16
  - C-STORYKEEP-12
needs: A site you can sign in to as an admin or editor. All install modes. The three AI cards need a key for Claude, ChatGPT, Gemini or AssemblyAI.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing for most of this guide. The three **Design with AI** cards need a key for Claude, ChatGPT, Gemini or AssemblyAI (see [Design a pane with AI](/guides/pages/design-with-ai/)).

A pane is a section of a page. A page shows its panes in order, top to bottom.

## Add a pane

1. Open the page in the editor (`/<slug>/edit`).
2. Click **Insert Pane here** (the + circle) at the place you want the pane.
3. Choose a tile:

| Tile                 | What it adds                                                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Standard Layout**  | One column. Say what it is for and get a draft to edit. Needs a key for Claude, ChatGPT, Gemini or AssemblyAI                                          |
| **Two-Column Grid**  | Two columns. Say what they are for and get a draft to edit. Needs a key                                                                                |
| **Creative Design**  | A free-form section. Describe it and get a draft to edit. Needs a key                                                                                  |
| **Design Library**   | A ready-made or saved design                                                                                                                           |
| **Paste HTML**       | A section from HTML of your own, with CSS if it needs any                                                                                              |
| **Ready-made Block** | A ready-made block fed by live data, such as a page list. See [Add a page list, featured page or search box](/guides/pages/lists-search-and-featured/) |
| **Visual Break**     | A decorative shape between panes. Pick a variant from the thumbnails                                                                                   |
| **Re-use Pane**      | A pane that is already stored. Lists stored panes not on this page, and is offered only when there is one                                              |

Under the tiles, **Blank Slate** adds an empty pane. Inside a tile's own screen, **← All options** returns to the tiles and **< Cancel** closes the menu.

4. Click **Save**.

An empty page opens on this menu for its first pane. On a striped page, a new pane drops its own background colour and takes the stripe.

## Re-use a pane on several pages

**Re-use Pane** puts the same stored pane on this page. It is not a copy. When you edit that pane on any page and save, the change shows on every page that holds it.

A page cannot hold the same pane twice.

:::caution[Not yet]
There is no "detach" or "make a copy" step for a re-used pane. To change it on one page only, build a new pane.
:::

## Move a pane

- Click **Move pane up** or **Move pane down** on the pane bar, or
- choose the **Reorder** tool mode ("Drag and drop to reorder elements") and drag the pane. A pane only lands between other panes.

Each move is one undo step. Moving needs a mouse; there is no keyboard way to move.

## Remove a pane

1. Click **Delete Pane** (trash icon) on the pane bar.
2. Confirm in the browser dialog.
3. Click **Save**.

The pane leaves this page. It stays stored, so **Re-use Pane** can still find it. To remove stored panes for good, open **Content > Sections**, turn on **Show Unused Only (N)**, tick the panes and click **Delete (N)**. A pane in use shows a lock: "This pane is in use and cannot be deleted".

:::danger[Known problem]
On the **Panes** tab, "unused" means "not on any page". Context pages are never on a page, so they are listed as unused. **Select All Unused** selects them too. Check the list before you click **Delete (N)**.
:::

## Undo and redo

The **Undo** and **Redo** icons in the header undo every editor action, one action per step.

:::caution[Not yet]

- Undo keeps 500 steps for the editing session. It clears when you save and when you reload the editor. It cannot be changed.
- There is no keyboard shortcut (Ctrl+Z or Cmd+Z). The icons cannot be reached with the keyboard.
- The page description and topics are not part of undo.

See [Limits](/reference/limits/).
:::

## Name a pane

The pane bar's **ID** button sets the pane's title and slug. A pane slug is used by actions that jump to one pane on a page.

- Title: 5 to 35 characters is valid; 50 at most.
- Slug: 3 to 40 characters is valid; 50 at most.

If two panes would get the same slug, the server renames the later one `slug-2`, `slug-3` and so on.

A new pane gets a system name. Its title is the first 20 characters of the page title, a hyphen and four characters. Its slug is the page slug, a hyphen and the same four characters. With an AssemblyAI key set, a pane that still has a system name and holds text is renamed on save (see [Design a pane with AI](/guides/pages/design-with-ai/)).

## Where some options are missing

- On a context page: no **Visual Break**, no **Re-use Pane**, and no move or delete buttons. A context page is exactly one pane.
- While editing a template: no **Design Library**, **Re-use Pane** or **Ready-made Block**.

## Check it worked

- After **Save**, open the page as a visitor. The panes show in the order you set.
- On a second page that holds a re-used pane, the pane shows your latest change.

:::caution[Not yet]
A deleted pane is removed only from the page. It stays in the database until you delete it on the **Panes** tab.
:::

## Related

- [Limits](/reference/limits/)
- [StoryKeep screens](/reference/storykeep-screens/)
- [A page is a list of panes](/how-it-works/panes/)
