---
title: Read your analytics
description: What are my visitors doing?
type: how-to
reader: site owner
sources:
  [
    C-ANALYTICS-01,
    C-ANALYTICS-02,
    C-ANALYTICS-03,
    C-ANALYTICS-05,
    C-ANALYTICS-06,
    C-ANALYTICS-07,
    C-ANALYTICS-08,
    C-ANALYTICS-09,
    C-ANALYTICS-10,
    C-ANALYTICS-11,
    C-ANALYTICS-12,
    C-ANALYTICS-13,
    C-ANALYTICS-14,
    C-ANALYTICS-15,
    C-ANALYTICS-16,
    C-ANALYTICS-17,
    C-ANALYTICS-19,
    C-SESSION-01,
    C-SESSION-03,
    C-SESSION-07,
    C-ADAPT-08,
    C-ADAPT-13,
    C-STORYKEEP-06,
    C-STORYKEEP-17,
    C-EDITOR-12,
    C-ANALYTICS-04,
    C-ANALYTICS-18,
  ]
needs: signed in to StoryKeep as admin or editor; all install modes
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners who want to see what visitors do on the site.
**Needs:** a StoryKeep sign-in as admin or editor. Works in every install mode. No tag to install and no outside service.

## What is recorded

Analytics are first-party and are stored in your site's own database. There is no tag to install. The site records, for each visitor:

- a page view on every page (`PAGEVIEWED`), and an entry once per browser (`ENTERED`);
- the time each pane (a section of a page) is on screen while the tab is visible: 7 seconds or more is **glossed** (`GLOSSED`), 42 seconds or more is **read** (`READ`), less than 7 seconds is not sent;
- clicks on buttons with a navigation action, and on links that carry an action (`CLICKED`);
- plays of a video in the YouTube code hooks (`WATCHED`);
- every change to an answer. Giving the same answer again adds no record.

Reading time is measured, and it never decides what anyone sees. The site records visits, reading time, clicks and answers for every visitor, sets two first-party cookies on the first page view, and keeps the records of what they do until you remove them from the database. The **Remember me in this browser** switch changes how long the cookies last. It does not stop or delete what the server stores.

Recording needs JavaScript in the visitor's browser. Context pages send no page view.

## Read the dashboard

Open StoryKeep. The **Analytics** tab (`/storykeep`) shows **Analytics Dashboard**. The visitor numbers count distinct visitors, not events: one visitor who views ten pages counts once.

| Card                                                 | What it counts                                                                                                                                        |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Active Visitors**                                  | browser sessions with a live connection to the site now. Two tabs of one browser count once                                                           |
| **Traffic Velocity**, **Visitors (Last Full Hour)**  | distinct visitors in the previous whole hour. Shows "-" until that hour's data is loaded                                                              |
| **Past 24 Hours**, **Past 7 Days**, **Past 28 Days** | **Visitors** in that period, split into **Anonymous Visitors** and **Known Leads**                                                                    |
| **Total Leads**                                      | visitors who made a profile (**Registered leads (emails collected)**). See [Visitor profiles and leads](/guides/adaptive/visitor-profiles-and-leads/) |

A count of 0 is shown as "-".

After a server restart, the dashboard shows **(Loading data...)** while the site rebuilds its figures from the database. While it refreshes figures it already has, it shows **(Updating data...)**.

## Choose which visitors

**New in 2.19.0.** The bar at the top has **Everyone** and a row for each thing you can look at your visitors by:

- **Visits:** new or returning;
- **Leads:** known leads or anonymous;
- **Came from:** your [campaigns](/guides/adaptive/campaigns/), and the sites that linked to you;
- each question you ask, with its answers.

Choose one from each row, and everything below follows, the counts in **Content** too. **Everyone** clears it. See [One site, many identities](/how-it-works/identities/).

## Activity over time

1. Choose a **Time Range:** **24 Hours**, **7 Days** or **28 Days**.
2. Read **Activity Over Time**. Each line is one kind of event, such as `PAGEVIEWED` or `READ`. Each point is the number of distinct visitors who did it in that hour.

## The journey chart

**User Journey Analytics** shows how visitors move through a funnel (`epinet`): a list of steps such as "entered the site", "viewed a page", "read a pane".

- Each box belongs to a step. Its number is the distinct visitors with a matching event at any time in the range.
- A band joins boxes of two adjacent steps. It counts the visitors at both, in any order.
- **Previously Entered** holds visitors who reached a later step with no entry in the range.
- **Anonymous Traffic** holds visitors who passed a question step without answering it.

- To put a group in front as the first column, choose it under **Start the journey chart with**.
- To follow one visitor, use **View Individual User Journey** and click **Apply Filters**. Visitors are listed by alias, not by their stored id.
- To change what the chart follows, click **Edit the steps** ([how](/guides/adaptive/edit-your-epinet/)).

Click **Show Table View** to see the same data hour by hour, under **Hourly Activity**. The list of visitors stops at 1,000.

Every site starts with one funnel, **My Tract Stack**, with three steps: **Entered Site**, **Experienced Site** and **Experienced Content** (a pane read, glossed, clicked or watched).

## Visitors per page

1. Open the **Content** tab (`/storykeep/pages`).
2. Choose the dates. Each page shows its visitors, how many read something and how many clicked, where most came from, and which answers its sections speak to.
3. **Most visited** or **By name** sets the order.

When visitors are chosen in **Analytics**, a line says the numbers are for them, with **Count everyone**.

## Put the journey chart on a page

1. In the editor, click **Insert Pane here**, then **Ready-made Block**.
2. Choose the `epinet` hook.
3. Click **Save**.

The chart shows the last 7 days. Visitors see data in it only when the server setting `EXPOSE_ANALYTICS` is `true`. Otherwise only signed-in staff see data.

:::danger[Known problem]
`EXPOSE_ANALYTICS=true` makes every analytics route public, not only the chart: the dashboard totals, the most visited content, and the lead count. See [Server settings](/reference/server-settings/).
:::

## Check it worked

1. Open a page of your site in a private browser window. Stay on one pane for more than 7 seconds.
2. In StoryKeep, open the **Analytics** tab. **Active Visitors** counts your private window while it is open.

:::caution[Not yet]

- **Known Leads** counts leads by the browser they came with. Until 2.19.0 that link was usually not written, so older leads are missing until they come back. Use **Total Leads** for how many you have.
- After a restart, or after 24 hours with no one viewing analytics, the **Past 7 Days** and **Past 28 Days** cards can undercount. They are complete again once a 28-day range has been loaded, for example by choosing **28 Days** under **Time Range:**.
- The journey chart shows no time order and no drop-off rate.
- A site has one journey. There is no second one to switch to.
- **Activity Over Time** shows only kinds of event that a funnel step names.
- Charts cover the last 674 hours (28 days and 2 hours). The data stays in the database for good. There is no retention setting and no way to erase one visitor's rows.
- The glossed and read thresholds (7 and 42 seconds) cannot be changed.
- Impression clicks appear in no chart. Bunny video plays are not recorded.
- See [Limits](/reference/limits/).
  :::

To send page views to Google Analytics as well, see [Add a Google Analytics tag](/guides/site/google-analytics/). That tag loads with no consent step.

## Related

- [Events](/reference/events/) (reference)
- [Server settings](/reference/server-settings/) (reference)
- [Limits](/reference/limits/) (reference)
- [How measurement works](/how-it-works/measurement/) (explanation)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/) (explanation)
