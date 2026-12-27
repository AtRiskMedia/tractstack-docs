---
title: Edit the steps of your journey
description: How do I change what the journey chart follows?
type: how-to
reader: site owner
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: signed in as admin or editor; all install modes
checked: 2026-12-26, branch storyinit, from the code
---

**For:** site owners signed in as admin or editor.

**New in 2.19.0.** The journey chart in **Analytics** follows an ordered list of steps (an `epinet` in the code). A site has one. Its steps are shown above the chart, under **User Journey Analytics**.

## Change the steps

1. Open **Analytics** and find **User Journey Analytics**.
2. Click **Edit the steps**.
3. Rename a step, move it with **↑** and **↓**, or click **Remove**.
4. To add one, choose from **Add a step**.
5. Click **Save the steps**.

A change applies to the last 28 days as soon as it is saved, because the charts are counted from stored events. After a save, **Undo the last change** puts the steps back until you leave the page. In the form, **Back to the usual steps** fills in a standard set for you to save or cancel.

## The kinds of step

| Step                                           | Counts                                                                                                                     |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Someone says who they are**                  | An answer to a question with your own answers                                                                              |
| **Someone answers a question**                 | An answer on a fixed scale, such as yes and no                                                                             |
| **Someone arrives for the first time**         | A browser's first visit                                                                                                    |
| **Someone opens a page**                       | Any page, or the pages you choose                                                                                          |
| **Someone reads, clicks or watches a section** | Any section, or the sections you choose                                                                                    |
| **The goal: a page is opened**                 | A page you name as the goal                                                                                                |
| **The goal: a section is clicked**             | A click in a section you name. Only links to a page of this site count: an email link, or a link to another site, does not |

A kind already in use is not offered again. A question can have one step.

## What cannot be saved

| Rule                                                           | Why                                     |
| -------------------------------------------------------------- | --------------------------------------- |
| One to eight steps, each with a name of 60 characters or fewer | The chart has a column for each         |
| One step counts every page opened                              | The Dashboard's totals are made from it |
| One goal                                                       | The chart ends in one place             |
| No two steps count the same thing                              | They would be drawn as one              |

If you remove the step for sections, a warning says that what people read and click leaves **Activity Over Time** too.

## Answers that are missing from a step

A visitor whose answer is not in the step is drawn as if they had never answered. When that is so, a line above the chart names the answers and offers **Add it** or **Add them**. Answers you add to a question later are put into its step for you. Old answers stay, so past visitors keep their place.

A step that names a deleted page or question says "(names something deleted)" and can stay while you change others.

:::caution[Not yet]
A site has one journey. The chart shows who was at each step in the dates you chose; it does not show the order of events in time.
:::

## Related

- [Read your analytics](/guides/adaptive/read-analytics/)
- [Identities](/how-it-works/identities/)
- [How measurement works](/how-it-works/measurement/)
