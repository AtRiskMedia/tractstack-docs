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

## Paths are found, not made up

A path is content that is on your site already and answers one kind of visitor. While a first draft is made, your site is read, and the paths in it are taken from it word for word.

- There has to be enough for that visitor. One sentence, or "write to us", is not a path.
- Each path stands on content of its own. No two show the same passage.
- Your people are never divided up between visitors. Who is behind the site can be one path, about all of them.
- There are four at most, and none is a possible answer. A question needs two answers, so with fewer than two paths your pages are the same for everyone.
- Paths are written in English only.

## Check them

**Changed in 2.20.0.** A draft stops and shows you the paths it found, before the cards and before anything is written. **What it is made of** opens the passages each one stands on, and the page they are from.

- **Uncheck** a path to leave it out.
- **Refine with feedback** reads your site again in the direction you give, such as "focus on the breadth of the team, not just the founder". What you ask about changes, and the other paths stay. These words never go on a page.
- **Look for another path** reads what you type as part of your site. If there is a path in it, it is added to the others. What you write here can go on a page.
- **Continue** goes on with the paths that are checked.

If a search finds nothing, it says so, and your paths are as they were.

Each section is then written from its own passages and nothing else. A number that is not in them is not used. After the build, **Your paths** opens the same list. When you save a change, the question and its sections are written again, and the rest of the page stays as it is.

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
