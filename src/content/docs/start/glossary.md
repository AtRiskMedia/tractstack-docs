---
title: Words used in these docs
description: What does this word on my screen mean?
type: reference
reader: all readers
sources:
  [
    C-MODEL-01,
    C-MODEL-06,
    C-MODEL-07,
    C-EDITOR-12,
    C-EDITOR-13,
    C-EDITOR-14,
    C-STORYKEEP-01,
    C-ADAPT-01,
    C-ADAPT-02,
    C-ADAPT-05,
    C-ADAPT-12,
    C-ANALYTICS-02,
    C-ANALYTICS-05,
    C-ANALYTICS-11,
    C-EXTEND-01,
    C-EXTEND-06,
    C-EXTEND-17,
    C-EXTEND-23,
    C-EXTEND-27,
    C-SESSION-01,
    C-SESSION-03,
    C-TENANCY-01,
    C-TENANCY-10,
    C-TENANCY-13,
    C-VIDEO-07,
    C-VIDEO-08,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the words you meet on screen and in these docs, with their plain meaning and the name used in the code.

| Word on screen                                                                                  | Plain meaning                                                                                                                               | Name in code                     | Explained in                                                                          |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------- |
| page                                                                                            | A page of the site, listed under **Content**                                                                                                | `storyfragment`                  | [A page is a list of panes](/how-it-works/panes/)                                     |
| **Pane**                                                                                        | A section of a page. The editor's buttons say **Insert Pane here** and **Re-use Pane**. A pane can be placed on several pages               | `pane`                           | [A page is a list of panes](/how-it-works/panes/)                                     |
| **Context Page**                                                                                | A single pane with its own address                                                                                                          | `/context/<slug>`                | [Make a context page](/guides/pages/context-pages/)                                   |
| design library                                                                                  | Panes you saved and can reuse                                                                                                               | —                                | [Use the design library](/guides/pages/design-library/)                               |
| **Visitor questions**                                                                           | What you ask your visitors, in Content (called Beliefs until 2.18.0)                                                                        | `belief`                         | [Ask visitors a question](/guides/adaptive/ask-a-question/)                           |
| magic paths                                                                                     | A question on a page, and a section for each answer. **Who sees this** is the panel that sets it: show or hide a pane by a visitor's answer | `heldBeliefs`, `withheldBeliefs` | [Magic paths](/guides/adaptive/magic-paths/)                                          |
| **Belief Widget**, **Toggle Belief Widget**, **Identify As Widget**, **Interactive Disclosure** | The ways a visitor answers: a dropdown, a switch, a row of buttons, a grid of cards                                                         | —                                | [Widgets](/reference/widgets/)                                                        |
| **Impression Settings**                                                                         | A header notification that appears after a pane has been seen                                                                               | `Impression`                     | [Add an impression](/guides/adaptive/impressions/)                                    |
| **Ready-made Block**                                                                            | A ready-made block fed by live data, such as your products, videos or bookable services                                                     | `codeHookTarget`                 | [Code hooks](/reference/code-hooks/)                                                  |
| **Resources**, **New Category**                                                                 | Your own record types and their records                                                                                                     | `resource`                       | [Define your own content types](/guides/extend/content-types/)                        |
| **New moment** (in the **Moments** tool)                                                        | A moment you mark in a video's transcript                                                                                                   | —                                | [Correct a transcript and mark moments](/guides/video/correct-and-mark-moments/)      |
| **Page recipes**                                                                                | A page recipe: how a page is written from a video's moments                                                                                 | —                                | [Edit a page recipe](/guides/video/page-recipes/)                                     |
| glossed, read                                                                                   | Time on screen for a pane: 7 seconds counts as glossed, 42 seconds counts as read                                                           | —                                | [Read your analytics](/guides/adaptive/read-analytics/)                               |
| **User Journey Analytics**                                                                      | The journey chart, which can be filtered by visitors' answers                                                                               | —                                | [Read your analytics](/guides/adaptive/read-analytics/)                               |
| journey, funnel                                                                                 | The ordered steps the journey chart follows. A site has one, and you can edit its steps                                                     | `epinet`                         | [Edit the steps of your journey](/guides/adaptive/edit-your-epinet/)                  |
| visitor id                                                                                      | A random id for a visitor's browser. It is not device fingerprinting                                                                        | `fingerprint`                    | [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/) |
| **Remember me in this browser**                                                                 | Makes a visitor's two cookies last a year instead of 24 hours. It does not stop or delete what the server stores                            | —                                | [Cookies and browser storage](/reference/cookies-and-storage/)                        |
| StoryKeep                                                                                       | The back office, where you sign in to build and run the site                                                                                | —                                | [StoryKeep screens](/reference/storykeep-screens/)                                    |
| **Capabilities**                                                                                | The panel with the switches **Store**, **Bookings**, **Video** and **YouTube**, each on once its service is connected                       | —                                | [Turn features on and connect services](/guides/site/features-and-services/)          |
| Extend                                                                                          | Editing the site's code in the browser. Only on a site with its own server                                                                  | —                                | [Extend](/reference/extend/)                                                          |
| **Extend with an AI agent**                                                                     | A written guide for your own coding agent. You copy it in and paste the answer back                                                         | —                                | [Work with an outside AI agent](/guides/extend/work-with-an-ai-agent/)                |
| sandbox                                                                                         | A page at `/sandbox` where anyone can make a draft with no account, and take it away                                                        | —                                | [The sandbox](/guides/operate/sandbox/)                                               |
| suitcase                                                                                        | The file a draft is downloaded as                                                                                                           | `.suitcase.json`                 | [The suitcase file](/reference/suitcase/)                                             |
| campaign                                                                                        | A link to a page with an ending of its own, so you can see who came by it                                                                   | `campaign_links`                 | [Make a link for each place you share](/guides/adaptive/campaigns/)                   |
| identity                                                                                        | Anything true of a visitor that you can look at your traffic by                                                                             | —                                | [One site, many identities](/how-it-works/identities/)                                |
| tenant                                                                                          | One site on a server. A server can host many sites                                                                                          | `tenant`                         | [One server, many sites](/how-it-works/tenancy/)                                      |
