---
title: Make buttons and links act
description: How do I make a button go somewhere, record an answer or open something?
type: how-to
reader: site owner
sources:
  [
    C-ADAPT-11,
    C-ADAPT-05,
    C-ADAPT-12,
    C-RENDER-18,
    C-EXTEND-13,
    C-STORYKEEP-09,
    C-EDITOR-15,
    C-ANALYTICS-03,
    Fix A3,
  ]
needs: signed in to StoryKeep as admin or editor; all install modes
checked: 2026-12-13, branch four (tractstack-go 90b4531, astro-tractstack d21497e)
---

**For:** site owners who want a button or link to do more than open an address.
**Needs:** a StoryKeep sign-in as admin or editor. Works in every install mode. To set an answer, a question must exist ([Ask visitors a question](/guides/adaptive/ask-a-question/)).

A button or link can run an action. You build it with the **Action** builder. The builder writes a short action text, for example `(goto (home))` or `(declare Slug BELIEVES_YES)`. The full syntax is in [Actions language](/reference/actions/).

## Open the Action builder

In a standard pane:

1. Open the page in the editor and click the button or link.
2. In its style panel, click **Configure Link Settings**.
3. The builder appears under **Action Configuration**.

In a creative pane, clicking a link opens **Link Destination** (field **Destination**, navigation only). Clicking a button opens **Button Action** (field **Interaction**, every action except navigation). Since 2.17.0 both panels have a **Label** field above it for the words of the link or button, shown when those words are one piece of plain text, and a link or button inside a heading, paragraph or list item has a ✎ handle like one that stands alone. Since 2.17.0 a creative pane serves a phone link: an address that starts with `tel:` and has no spaces, such as `tel:+14165550100`. Before 2.17.0 it was removed and the number was left as plain text.

The same builder is used in three other places: the cards of an **Interactive Disclosure** control, **Link Action** in a menu (Manage Content, **Menus**), and **Actions** in **Impression Settings**.

## Choose what it does

Pick an **Action Type**, then fill in the fields it shows.

| Action Type               | What happens when the visitor clicks                                               | Action text   |
| ------------------------- | ---------------------------------------------------------------------------------- | ------------- |
| **Navigation**            | Goes to a page, a pane, a context page or an address                               | `goto`        |
| **Declare Belief**        | Sets the visitor's answer to a question                                            | `declare`     |
| **Identify As**           | Sets one of a question's values, such as a persona. The old value is cleared first | `identifyAs`  |
| **Open fullscreen modal** | Opens a code hook or an `https:` page in a full-screen window                      | `modal`       |
| **Video Moment**          | Jumps a video to a time, in seconds                                                | `bunnyMoment` |

### Go to a page, a pane or an address

Choose **Navigation**, then a **Navigation Target**:

- **Home Page**: the home page.
- **Story Fragment**: a page, chosen by its slug.
- **Story Fragment Pane**: one pane on a page, chosen by page slug and pane slug.
- **Context**: a context page (a single section with its own address).
- **External URL**: any address, typed in full.

A **Navigation** button also records a click in your analytics. A link that carries an action records the click when it is pressed.

### Record an answer

Choose **Declare Belief** or **Identify As**. Pick the question, then the value. When the visitor clicks, panes that depend on that question change without a reload, as with the controls in [Ask visitors a question](/guides/adaptive/ask-a-question/). A menu link can carry these two actions too.

### Open a modal

1. Choose **Open fullscreen modal**.
2. In **Modal Content**, choose **Codehook** or **URL**.
3. For **Codehook**, pick the hook in **Codehook ID**. For **URL**, type an address that starts with `https://` in **External URL**.

The visitor closes the window with the **Close** button or the Escape key. Menus and impressions cannot open a modal.

## Check it worked

1. Click **Save** in the editor.
2. Open the page in a private browser window and click the button or link.
3. For **Declare Belief** or **Identify As**, the panes with matching rules appear or disappear.

:::caution[Not yet]

- On a **button** or an **Interactive Disclosure** card, the **Navigation Target** choices **StoryKeep**, **Sandbox**, **Concierge** and **Goto Bunny Video** lead to `#`, so the click goes nowhere. Links are not affected.
- **StoryKeep** with `settings` goes to `/storykeep/settings`, and **Concierge** with `profile` goes to `/concierge/profile`. Neither page exists.
- If action text written by hand contains a `;` with no line break after it, the browser tab that reads the action hangs, in the editor or on the visitor's page.
- The modal window does not keep keyboard focus inside it. It has `role="dialog"` with no label.
- A code hook in a modal loads without the site's stylesheet, unless the hook includes one.
- See [Limits](/reference/limits/).
  :::

## Links to other sites

`New in 4`

In a creative pane, a link written as a path (`/about`) has no `rel="nofollow"`. A link that names a host gets `rel="nofollow"`. A link marked as an external URL opens in a new tab with `rel="nofollow noopener"`. Write links to your own site as paths: a link with your site's full address counts as external.

## Related

- [Actions language](/reference/actions/) (reference)
- [Widgets](/reference/widgets/) (reference)
- [Events](/reference/events/) (reference)
- [What happens when a visitor answers](/how-it-works/visitor-answers/) (explanation)
- [Add an impression](/guides/adaptive/impressions/)
- [Build a menu](/guides/pages/menus/)
