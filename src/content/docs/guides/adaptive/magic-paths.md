---
title: Magic paths
description: How can my page change for each kind of visitor?
type: how-to
reader: site owner
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: signed in as admin or editor; English for a draft that writes them
checked: 2026-12-26, branch storyinit, from the code
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing for paths you write yourself. For paths written with a draft, see [Start from what you have](/guides/pages/first-draft/).

A page with magic paths asks its visitors one question. Each answer shows a section written for the people who give it. Everyone else keeps the page as it is.

## Is your site a candidate?

**New in 2.19.0.** While a first draft is made, the start screen works out whether your visitors come for clearly different reasons. It reads your site as a visitor would: who is really opening it today, what they need to know before they act, and what they do next. A site is a candidate when:

- it already serves at least two kinds of visitor who need different answers and do a different thing next;
- your own pages answer something each of them came with;
- the draft is in English.

A candidate gets a **Magic paths** card, with a question, two to four answers and a section for each. A section is written from the pages that answer that visitor: hours, prices, places and conditions. A number that is not on your site is not used. Many small sites speak to one kind of visitor, and then nothing is said about magic paths. The sandbox is the exception: it answers either way.

## Who comes to you

You know your visitors better than a rule does, so your word decides. The card **Here's who we think you are** has a part called **Who comes to you**:

- **Rename** a kind of visitor by typing over its name. What was found for it stays with it.
- **Remove** takes one away.
- **Add someone** asks who they are and what you would tell them, in one line. The section for them is written from that line. Click **Add them**.

Four kinds at most. When you save a change, the question and its sections are written again, and the rest of the page stays as it is. With fewer than two kinds left, the question and its sections go.

Each kind needs a line from you, or an answer found on your site. After you save the drafts, use the editor to change the sections.

## See your page as each visitor

Above the draft are **Everyone** and each answer. Press one to see the page as that visitor will. It is only a look: no answer is kept and nothing is counted.

## What is saved

- The question becomes a [visitor question](/guides/adaptive/ask-a-question/). If your site already asks the same thing in the same words, that question is used, and gains any answers it lacks.
- The question and its sections go on the home page, after the first section.
- Each section is shown only to visitors with that answer. In the editor its **Who sees this** panel says so.
- If your [journey](/guides/adaptive/edit-your-epinet/) has no step for who people are, this question becomes its first step.

An answer given on one page is known on every page.

## Write your own

On a site with pages, open **Your StoryKeep** and use **Speak to different visitors**, or follow [Ask visitors a question](/guides/adaptive/ask-a-question/) and [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/). A site can ask as many questions as it needs.

## See what each kind of visitor does

In **Analytics**, press an answer at the top of the Dashboard. Every number and chart below is then about the visitors who gave it. See [Identities](/how-it-works/identities/).

:::caution[Limits]

- A section that is not shown is still in the page's HTML, for search engines and for anyone who reads the source. Do not put a secret in one.
- An answer stays with a visitor for a day, or for a year once they let the site remember them.
- A draft asks one question. Add others by hand.
  :::

## Related

- [Ask visitors a question](/guides/adaptive/ask-a-question/)
- [Make a link for each place you share](/guides/adaptive/campaigns/)
- [Your page after an answer](/how-it-works/visitor-answers/)
