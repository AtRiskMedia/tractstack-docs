---
title: Write and style text
description: How do I write, format and lay out a pane?
type: how-to
reader: site owner
sources:
  - C-EDITOR-02
  - C-EDITOR-03
  - C-EDITOR-04
  - C-EDITOR-05
  - C-EDITOR-06
  - C-EDITOR-09
  - C-EDITOR-10
  - C-EDITOR-20
  - C-EDITOR-21
  - C-RENDER-17
  - C-WEBPRESS-13
  - C-ADAPT-06
needs: A site you can sign in to as an admin or editor. All install modes. No outside service.
checked: 2026-12-13, branch four, from the code audit (not walked on a running site)
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing beyond a site you can sign in to.

A pane is a section of a page. This guide covers standard panes. A creative pane (made with **Creative Design**) is edited differently; see [Design a pane with AI](/guides/pages/design-with-ai/).

## The three tool modes

The tool bar (left or bottom of the editor) has three modes:

| Mode                            | Hover text                                 | Use it to                                     |
| ------------------------------- | ------------------------------------------ | --------------------------------------------- |
| **Write** (pencil, the default) | "Click to edit text"                       | Type into headings, paragraphs and list items |
| **Add**                         | "Add new element, e.g. paragraph or image" | Insert new elements                           |
| **Reorder**                     | "Drag and drop to reorder elements"        | Drag elements to a new place                  |

Escape returns to **Write**.

## Type text

1. In **Write** mode, click a heading, paragraph or list item. It becomes editable where you clicked.
2. Type. These keys apply:
   - **Enter** keeps the change.
   - **Tab** keeps the change and starts a new paragraph after it.
   - **Escape** throws the change away.
3. Shortcuts turn into formatting when you type the closing mark:
   - `**words**` gives bold;
   - `*words*` gives italic;
   - `[text](https://example.com)` gives a link to that address;
   - `[[text]]` gives a link to `#`, and the link panel opens so you can set it.
4. Click **Save** when you are done with the page.

Pasted text arrives as plain text. A block you leave empty is deleted when you press Enter.

:::caution[Not yet]

- There are no keyboard shortcuts for bold or italic (Ctrl+B, Ctrl+I).
- Shift+Enter is not handled by the editor. The browser does what it does by default.
  :::

## Add an element

1. Choose **Add** mode. The **Add Elements** tool bar opens.
2. Choose an element: **Paragraph**, **Heading 2**, **Heading 3**, **Heading 4**, **Image**, **Email Sign-up Widget**, **YouTube Video**, **Bunny Video**, **Belief Select**, **Identity As**, **Toggle Belief**, **Interactive Disclosure** or **Creative Span**.
3. "+" zones appear where the element may go. Click one, or drag the button onto it.

Images, links and widgets open their settings panel when inserted. **Bunny Video** shows only when Bunny Stream is connected.

The page title is the page's only top heading, so the editor offers no Heading 1.

:::caution[Not yet]

- You cannot insert Heading 5 or 6, a bulleted or numbered text list, a blockquote or a table.
- The **Email Sign-up Widget** shows placeholder text on the live site. It does not collect addresses.
- Dragging needs a mouse.
  :::

## Style selected words

1. Choose **Add** mode, then **Creative Span**.
2. Drag across words inside one block. A selection box appears.
3. Choose one of the four buttons: **Add custom styles**, **Hyperlink**, **Word Carousel** (rotating words) or **Cancel Selection**.

A styled span shows **Style this** and **Remove formatting**. The buttons are greyed out, with a reason, when the selection touches a link. **Word Carousel** needs plain text only.

Selecting needs a mouse and works inside one block only.

## Change how an element looks

1. Double-click an element, or hover it and click **Edit Styles**.
2. The panel lists the classes the element has now. Add one from the search list or from **Recommended Styles**, change one, or remove one.
3. Each value is set for mobile, tablet and desktop separately.

The editor offers 112 style settings in 13 groups, each with a fixed list of values. For example, font weight is normal or bold. Since 2.17.0 it offers only what it can draw: 40 settings that worked on the live page and showed nothing in the editor are no longer listed (filters and backdrop filters, blend modes, skew and translate, divide, accent and placeholder colour, animation, cursor, and the scroll, touch and select behaviours), and the brand colours are offered for text and backgrounds only. A pane that already uses one of them keeps it, on the page and when it is saved; you can remove it, not choose it again. Margins and the space between children can be negative, and since 2.17.0 the editor draws that as the page does. A 1px border now draws: until 2.17.0 it was written with a class name Tailwind does not have, and showed nothing.

You can copy an element's styles and paste them on another element of the same kind.

To style the whole pane, click **Style this Pane** on the pane bar. The **Style Outer Container** panel opens.

## Lay out a pane in columns

1. Click **Style this Pane**.
2. Click **Convert to Grid Layout**.
3. Under **Grid Columns**, choose 1 to 12 columns for mobile, tablet and desktop.
4. To go back, click **Revert to Standard Pane**.

## Set a page background colour

In the page bar, use **Background Colour:** and click **Apply**. The colour is matched to a brand colour or the nearest standard colour. Clear the field to remove it.

This control shows only when your brand has colours set (see [Set brand, theme and logos](/guides/site/brand-and-theme/)).

## Stripe the page

1. In the page bar, click **Striping**.
2. Turn on **Stripe this page** and set **First colour:** and **Second colour:**.
3. Read the list of text that is likely hard to read on its stripe, and fix it.
4. Click **Save**.

Panes take the two colours in turn. Visual breaks take their colours from the panes above and below. A pane with its own colour keeps it; **Reset pane colours** clears those. Panes shared with other pages are listed and left alone unless you tick them.

Stripes are worked out when the page is shown. Adding or moving a pane keeps the page striped. The button reads **Striped** when stripes are on.

## Preview at three widths

The header's **Viewport:** buttons set the canvas width:

| Button               | Canvas width                                                               |
| -------------------- | -------------------------------------------------------------------------- |
| **Mobile Viewport**  | at most 600 px                                                             |
| **Tablet Viewport**  | 801 to 1000 px                                                             |
| **Desktop Viewport** | 1368 to 1500 px                                                            |
| **Auto Viewport**    | follows the window: desktop from 1368 px, tablet from 801 px, mobile below |

Styles set for tablet apply from 801 px; styles set for desktop apply from 1368 px.

## Check it worked

- Switch between the three viewport buttons. Each width shows the styles you set for it.
- Save, then open the page as a visitor and resize the window.

:::caution[Not yet]

- The width preview is a preview in the same browser, not a device emulator.
- There is no preview of what a visitor sees after giving a particular answer. Test those in a private window.
- Contrast warnings exist in two places only: the stripe panel and the brand colours in **Branding**. Nothing checks text against a pane's own background.
- Editor controls are not all reachable by keyboard.
  :::

## Related

- [Limits](/reference/limits/)
- [Widgets](/reference/widgets/)
- [How the stylesheet is built](/how-it-works/styles/)
