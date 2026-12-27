---
title: One site, many identities
description: What does the site know about each visitor, and how can I look at them?
type: explanation
reader: site owner, developer
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: nothing; applies to every install mode
checked: 2026-12-26, branch storyinit, from the code
---

**For:** site owners and developers. **Needs:** nothing.

## The idea

A site has one body of content, one set of visitors and one journey. What varies is what is true of each visitor. This page calls each such thing an identity. A visitor holds many at once: new to the site, came from a newsletter, runs a bike shop.

You do not sort visitors into types. You ask about the ones who hold an identity, or several together.

## The identities

| Identity                     | Where it comes from                                                           | What it cannot tell you                                                      |
| ---------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **New**, **Returning**       | Whether this browser's first visit is inside the dates you chose              | Whether it is the same person. Another device, or cleared cookies, looks new |
| **Known lead**, anonymous    | Whether the visitor made a profile or joined the mailing list in this browser | Anything about leads whose visits are in another browser                     |
| **Came from**                | A [campaign link](/guides/adaptive/campaigns/), or the site that linked here  | Where people came from when their browser does not say                       |
| Each answer to each question | What the visitor chose to say. The latest answer counts                       | Anything about visitors who were not asked, or did not answer                |

Nothing is inferred. Reading time and clicks are measured, and they never give a visitor an identity or change what they see.

## Slicing

The bar at the top of the Dashboard has a row for each group. Choose one from each row, and the visitors who hold all of them are the ones in every number and chart below, and in the counts under **Content**. **Everyone** clears it.

**Start the journey chart with** puts a group in front of the chart as its first column. It changes the chart only.

## Answers and pages

An answer does two jobs. It opens the sections written for it ([your page after an answer](/how-it-works/visitor-answers/)), and it is an identity to look at the traffic by. Every question can be used to slice, whether or not it is a step of the [journey](/guides/adaptive/edit-your-epinet/).

A campaign link can open the same sections without making anyone's answer: the visitor then holds "came from" and not the answer.

## How long an identity lasts

An answer stays with a visitor for a day. If they let the site remember them, their cookies last a year, and so do their answers for them. The records themselves stay in your database until you remove them.

:::note[In the code]

- `services/traffic_slices.go` works out who is in a slice; `epinets` holds the journey.
- Query parameters on the analytics routes: `arrival` (`new`, `returning`), `visitorType` (`known`, `anonymous`), `campaign`, `appliedFilters`, `split`.
  :::

## Related

- [Read your analytics](/guides/adaptive/read-analytics/)
- [How measurement works](/how-it-works/measurement/)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)
