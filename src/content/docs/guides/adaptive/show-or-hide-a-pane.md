---
title: Show or hide a pane by answer
description: How do I make a pane appear only for some visitors?
type: how-to
reader: site owner
sources:
  [
    C-ADAPT-02,
    C-ADAPT-03,
    C-ADAPT-04,
    C-ADAPT-07,
    C-ADAPT-09,
    C-ADAPT-10,
    C-ADAPT-14,
    C-EDITOR-14,
    C-EXTEND-12,
    C-RENDER-05,
  ]
needs: signed in to StoryKeep as admin or editor; all install modes
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners who want a pane (a section of a page) to appear only for visitors who gave a certain answer.
**Needs:** a StoryKeep sign-in as admin or editor. At least one question, made in [Ask visitors a question](/guides/adaptive/ask-a-question/). Works in every install mode.

Visibility rules live on each pane, in the **Who sees this** panel (`heldBeliefs` for show rules, `withheldBeliefs` for hide rules). The server checks them for each visitor before the page is sent, and again each time the visitor answers.

## Set a show rule

1. Open the page in the editor.
2. On the pane's bar, click **Everyone sees this**. The **Who sees this** panel opens.
3. Under **Show Content When**, click the add button (**Add Show Condition**).
4. In **Select Belief**, choose the question.
5. In **Select Values**, choose the answer that shows the pane. **Match Any Value** shows the pane for any answer to that question.
6. To accept more than one answer, click **Add value** and choose another. The pane shows when the visitor holds any one of the values (OR).
7. Click **← Go Back** to close the panel. The pane's bar now reads **Only some visitors see this**.
8. Click **Save** in the editor.

## Set a hide rule

Do the same under **Hide Content When**. The pane is hidden when the visitor holds a matching answer.

A pane is shown only when every show rule matches and no hide rule matches.

## Combine several questions

- Add a second question under **Show Content When**. By default, the visitor must match every question (AND).
- Once two or more questions are chosen, **Match Across Logic** appears, marked **OR between selected beliefs**. Click the questions that should count as alternatives. The visitor must match at least one of them. The questions you did not click must all still match.
- **Match Across Logic** exists only under **Show Content When**.
- Under **Hide Content When**, each question counts on its own. The pane is hidden when any one of the hide rules matches.

## Choose what Go Back takes back

A pane revealed by a show rule gets a round **Go Back** button for the visitor. When the visitor clicks it:

- the server clears the answers that opened the pane;
- the page scrolls, after 350 ms, to the nearest pane above (else below) that holds the control which gave one of those answers and that stays visible.

To clear more answers at the same time, use **Linked Beliefs** (marked **Unset together**) under **Show Content When**. Choose each extra question in **Select a belief to link**.

Linked questions are only cleared together. Linking never sets an answer.

## What the visitor sees

- When the visitor answers, only the panes that depend on that question change. The page does not reload.
- The page scrolls to a pane the answer has just revealed.
- A pane that shows a code hook follows the same rules, and gets the same **Go Back** button.

## Check it worked

1. Open the page in a private browser window. A new visitor holds no answers, so you see the "no answers" version of the page.
2. Answer the question. The pane appears or disappears without a reload.
3. Click **Go Back** on the revealed pane. The pane hides again and the page scrolls back to the question.

## What search engines see

Search engines and first-time visitors see the "no answers" version of each page. A pane with a show rule is hidden for them. A pane with only a hide rule is shown.

:::caution[Not yet]

- **A hidden pane is still in the page source.** Its full HTML is sent inside a wrapper that hides it with a style. Anyone can read it with "view source", and crawlers can read it. The same HTML is served by `GET /api/v1/fragments/panes/:id`. Do not use this to hide anything secret. There is no workaround.
- An answer matches by exact value only. Scales have no order, so a rule such as "agree or stronger" is not possible. List each value instead.
- The panel has no preview and no way to simulate a visitor. Test in a private window.
- **Everyone sees this** is offered only on standard panes of pages. It is not offered on creative panes, context panes or templates.
- A pane with only a hide rule gets no **Go Back** button.
- When one answer reveals several panes at once, the page scrolls to one of them. It is not always the topmost.
- The **Go Back** button has a `title` and no other label for screen readers.
- See [Limits](/reference/limits/).
  :::

## Related

- [Beliefs and rules](/reference/beliefs-and-rules/) (reference)
- [Limits](/reference/limits/) (reference)
- [What happens when a visitor answers](/how-it-works/visitor-answers/) (explanation)
- [A page is a list of panes](/how-it-works/panes/) (explanation)
