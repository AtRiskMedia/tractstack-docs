---
title: Plans and points
description: What do I get on each plan we host, what are points, and what happens after the free days?
type: explanation
reader: site owner
sources:
  - points plans 01 to 06
  - tractstack-go hosted.go, hosted_service.go; astro-tractstack HostedPoints.tsx, FreeDays.tsx, Layout.astro
needs: a site hosted by Tract Stack
checked: 2026-12-26, branch points (run on a test install, with Stripe's test mode)
sidebar:
  badge: Hosted by us
---

**For:** the owner of a site that we host.
**Needs:** nothing else. A site on a server of your own has no plan and no points: it writes with [your own account](/guides/site/features-and-services/).

New in 2.20.0.

## The plans

|                            | Free             | Starter          | Pro              | Business                                |
| -------------------------- | ---------------- | ---------------- | ---------------- | --------------------------------------- |
| Price, in US dollars       | $0 for 60 days   | $10 a month      | $75 a month      | $500 a month                            |
| Points every week          | 1,250            | 1,250            | 5,000            | 25,000                                  |
| Your own domain            | No               | Yes              | Yes              | Yes                                     |
| An install of your own     | No               | No               | Yes              | Yes                                     |
| Extend, with your own code | No               | No               | Yes              | Yes                                     |
| Help                       | Docs and Discord | Docs and Discord | Docs and Discord | Email, answered within one business day |

Starter is what a free site becomes: press **Get Starter** in its StoryKeep. Nothing moves and nothing is set up again.

## Points

Points pay for drafting and rewriting. Editing by hand, saving and publishing never use any.

- Changing a section takes about 30. Drafting a whole site takes about 450 to 1,450.
- You get new points every Monday. What is left of last week's is not carried over.
- **Get more points** buys 10,000 for US$10. Bought points do not run out: they are used after the week's own, and stay until you use them.
- A draft needs 500 points to begin. One that has begun may finish, even when that takes a little more than you have.
- How many are left is shown where a draft begins, and in **Advanced > API Integrations > Designs and copy**.

Transcripts of videos are not part of it. They need an AssemblyAI key of your own.

### Your own account instead

You can still use your own account with Claude, ChatGPT, Gemini or AssemblyAI. Choose it in the same form and save its key. It then writes, and your points are left alone. **Use the points of my plan** goes back.

## After the 60 free days

| Days     | Weekly points | Points you bought | Editing | Visitors                                          |
| -------- | ------------- | ----------------- | ------- | ------------------------------------------------- |
| 1 to 60  | Yes           | Work              | Yes     | See your site                                     |
| 61 to 90 | No            | Work              | Yes     | See your site                                     |
| From 91  | No            | Work              | Yes     | Are told that the site is temporarily unavailable |

StoryKeep says how many days are left, and we write to you a week before each change and on the day. Nothing is deleted. Starter puts everything back, on any day.

A Starter that you cancel is then as a free site on day 61. It keeps a domain you already gave it. You can move the site back to its first address in **Advanced > Domains**, and to nowhere else.

## Card, invoices and cancelling

Once you have paid for something, **Card, invoices and cancelling** in the same place opens your page at Stripe. A plan you cancel runs to the end of the month you paid for.

Only the site's main admin sees these buttons.

## Related

- [Write a first draft](/guides/pages/first-draft/)
- [Add a redirect domain, or change your domain](/guides/site/redirect-domains/)
- [Turn features on and connect services](/guides/site/features-and-services/)
