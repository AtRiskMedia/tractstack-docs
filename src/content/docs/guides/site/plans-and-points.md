---
title: Plans and points
description: What do I get on each plan we host, what are points, and what happens after the free days?
type: explanation
reader: site owner
sources:
  - points plans 01 to 06
  - plans/saas 01 (the host contract)
  - tractstack-go hosted.go; astro-tractstack HostPanel.tsx; tractstack-saas points.go
needs: a site hosted by Tract Stack
checked: 2026-12-28, branch saas (the tests of the three repositories; not yet run on a server)
sidebar:
  badge: Hosted by us
---

**For:** the owner of a site that we host.
**Needs:** nothing else. A site on a server of your own has no plan and no points: it writes with [your own account](/guides/site/features-and-services/).

New in 2.20.0. Since 2.22.0 your plan and your points are at the top of StoryKeep, and a domain of your own comes with every plan.

## The plans

|                            | Free             | Starter          | Pro              | Business                                |
| -------------------------- | ---------------- | ---------------- | ---------------- | --------------------------------------- |
| Price, in US dollars       | $0 for 60 days   | $10 a month      | $75 a month      | $500 a month                            |
| Points every week          | 1,250            | 1,250            | 5,000            | 25,000                                  |
| Your own domain            | Yes              | Yes              | Yes              | Yes                                     |
| An install of your own     | No               | No               | Yes              | Yes                                     |
| Extend, with your own code | No               | No               | Yes              | Yes                                     |
| Help                       | Docs and Discord | Docs and Discord | Docs and Discord | Email, answered within one business day |

Starter is what a free site becomes: press **Get Starter** at the top of its StoryKeep. Nothing moves and nothing is set up again.

## The top of StoryKeep

Above the tabs of StoryKeep, every admin of a site we host sees how it stands: the plan, the points that are left, the day new ones come, and a line when there is something to know, such as how many free days are left. The site's main admin also has the buttons **Get Starter**, **Get more points** and **Card, invoices and cancelling**, each when it applies.

Your site asks us for this each time the page opens. When we do not answer, it says "Your host does not answer just now." and everything else on the site works as before.

## Points

Points pay for drafting and rewriting. Editing by hand, saving and publishing never use any.

- Changing a section takes about 30. Drafting a whole site takes about 450 to 1,450.
- You get new points every Monday. What is left of last week's is not carried over.
- **Get more points** buys 10,000 for US$10. Bought points do not run out: they are used after the week's own, and stay until you use them.
- A draft needs 500 points to begin. One that has begun may finish, even when that takes a little more than you have.
- How many are left is shown at the top of StoryKeep.

Transcripts of videos are not part of it. They need an AssemblyAI key of your own.

### Your own account instead

You can still use your own account with Claude, ChatGPT, Gemini or AssemblyAI. Choose it in **Advanced > API Integrations > Designs and copy** and save its key. It then writes, and your points are left alone. **Use the points of my plan** goes back.

## After the 60 free days

| Days    | Weekly points | Points you bought | Editing |
| ------- | ------------- | ----------------- | ------- |
| 1 to 60 | Yes           | Work              | Yes     |
| From 61 | No            | Work              | Yes     |

The top of StoryKeep says how many days are left, and we write to you a week before the weekly points stop and on the day. Nothing is deleted. Starter brings the weekly points back, on any day.

A Starter that you cancel is then as a free site on day 61. It keeps a domain you gave it.

## Card, invoices and cancelling

Once you have paid for something, **Card, invoices and cancelling** at the top of StoryKeep opens your page at Stripe. A plan you cancel runs to the end of the month you paid for.

Only the site's main admin sees these buttons.

## Related

- [Write a first draft](/guides/pages/first-draft/)
- [Add a redirect domain, or change your domain](/guides/site/redirect-domains/)
- [Turn features on and connect services](/guides/site/features-and-services/)
