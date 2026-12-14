---
title: Add an impression
description: How do I offer a next step once someone has read a pane?
type: how-to
reader: site owner
sources: [C-ADAPT-12, C-EDITOR-15, C-ANALYTICS-03, C-EXTEND-13]
needs: signed in to StoryKeep as admin or editor; all install modes
checked: 2026-12-13, branch four (tractstack-go 90b4531, astro-tractstack d21497e)
---

**For:** site owners who want to offer a next step after a visitor has seen a pane (a section of a page).
**Needs:** a StoryKeep sign-in as admin or editor. Works in every install mode.

An impression is a header notification (**Impression Settings**; `Impression`). It belongs to one pane. It appears once that pane has been on screen.

## Add the impression

1. Open the page in the editor.
2. On the pane's bar, click **No Impression**. The **Impression Settings** panel opens.
3. Fill in **Title**, **Body** and **Button Text**.
4. Under **Actions**, choose a **Navigation Target** and fill in its fields. See [Make buttons and links act](/guides/adaptive/buttons-and-actions/).
5. When all four fields are filled and the action is valid, the panel shows **Valid impression configuration**. The impression is stored only then.
6. Click **Save** in the editor.

To take it off, open the panel again and click **Remove Impression**.

## What the visitor sees

1. Once 10% of the pane is in view, a round numbered button appears in the header, in your brand colour. Its title is **Click for notifications**. It bounces, unless the visitor's device asks for reduced motion.
2. A click opens a card at the bottom right, with your title, body and button, and a close button.
3. When the page has several impressions, the card shows each one in turn, every 5 seconds.
4. The button in the card goes to the target you chose.

## Check it worked

1. Open the page in a private browser window.
2. Scroll to the pane. The numbered button appears in the header.
3. Click it. The card shows your text, and its button opens the target.

:::caution[Not yet]

- **Impression clicks appear in no chart or count.** A click is stored only when the target is **Home Page**, **Story Fragment** or **Story Fragment Pane**. For **Context** or **External URL** nothing is recorded. Even recorded clicks do not reach any analytics screen.
- The stored click does not say which pane the impression came from.
- One impression per pane.
- **No Impression** is not offered on creative panes or templates.
- **Actions** accepts navigation only. An impression cannot set an answer or open a modal.
- Impressions are not filtered by the pane's visibility rules. Whether an impression on a hidden pane appears has not been tested.
- The labels in **Impression Settings** are not linked to their fields for screen readers.
- See [Limits](/reference/limits/).
  :::

## Related

- [Actions language](/reference/actions/) (reference)
- [Events](/reference/events/) (reference)
- [How measurement works](/how-it-works/measurement/) (explanation)
- [Make buttons and links act](/guides/adaptive/buttons-and-actions/)
