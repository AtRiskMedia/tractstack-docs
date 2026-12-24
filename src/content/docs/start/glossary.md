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
checked: 2026-12-13, branch four
---

This page lists the words you meet on screen and in these docs, with their plain meaning and the name used in the code.

| Word on screen                                                                                  | Plain meaning                                                                                                                             | Name in code                     | Explained in                                                                          |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------- |
| **Story Fragment**                                                                              | A page. StoryKeep's tab for pages is **Web Pages**                                                                                        | `storyfragment`                  | [A page is a list of panes](/how-it-works/panes/)                                     |
| **Pane**                                                                                        | A section of a page. The editor's buttons say **Insert Pane here** and **Re-use Pane**. A pane can be placed on several pages             | `pane`                           | [A page is a list of panes](/how-it-works/panes/)                                     |
| **Context Page**                                                                                | A single pane with its own address                                                                                                        | `/context/<slug>`                | [Make a context page](/guides/pages/context-pages/)                                   |
| design library                                                                                  | Panes you saved and can reuse                                                                                                             | —                                | [Use the design library](/guides/pages/design-library/)                               |
| **Beliefs**                                                                                     | Questions a visitor can answer, in Manage Content                                                                                         | `belief`                         | [Ask visitors a question](/guides/adaptive/ask-a-question/)                           |
| **Magic Paths**                                                                                 | The panel where you set visibility rules: show or hide a pane by a visitor's answer, with **Show Content When** and **Hide Content When** | `heldBeliefs`, `withheldBeliefs` | [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/)                |
| **Belief Widget**, **Toggle Belief Widget**, **Identify As Widget**, **Interactive Disclosure** | The ways a visitor answers: a dropdown, a switch, a row of buttons, a grid of cards                                                       | —                                | [Widgets](/reference/widgets/)                                                        |
| **Impression Settings**                                                                         | A header notification that appears after a pane has been seen                                                                             | `Impression`                     | [Add an impression](/guides/adaptive/impressions/)                                    |
| **Code Hook**                                                                                   | A ready-made block fed by live data, such as your products, videos or bookable services                                                   | `codeHookTarget`                 | [Code hooks](/reference/code-hooks/)                                                  |
| **Resources**, **New Category**                                                                 | Your own record types and their records                                                                                                   | `resource`                       | [Define your own content types](/guides/extend/content-types/)                        |
| **New moment** (in the **Moments** tool)                                                        | A moment you mark in a video's transcript                                                                                                 | —                                | [Correct a transcript and mark moments](/guides/video/correct-and-mark-moments/)      |
| **Page recipes**                                                                                | A page recipe: how a page is written from a video's moments                                                                               | —                                | [Edit a page recipe](/guides/video/page-recipes/)                                     |
| glossed, read                                                                                   | Time on screen for a pane: 7 seconds counts as glossed, 42 seconds counts as read                                                         | —                                | [Read your analytics](/guides/adaptive/read-analytics/)                               |
| **User Journey Analytics**                                                                      | The journey chart, which can be filtered by visitors' answers                                                                             | —                                | [Read your analytics](/guides/adaptive/read-analytics/)                               |
| funnel                                                                                          | The ordered steps the journey chart follows. Each site has one, and no screen edits it                                                    | `epinet`                         | [How measurement works](/how-it-works/measurement/)                                   |
| visitor id                                                                                      | A random id for a visitor's browser. It is not device fingerprinting                                                                      | `fingerprint`                    | [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/) |
| **Remember my preferences**                                                                     | The switch that makes a visitor's two cookies last a year instead of 24 hours. It does not stop or delete what the server stores          | —                                | [Cookies and browser storage](/reference/cookies-and-storage/)                        |
| StoryKeep                                                                                       | The back office, where you sign in to build and run the site                                                                              | —                                | [StoryKeep screens](/reference/storykeep-screens/)                                    |
| **Capabilities**                                                                                | The panel with the switches **Store**, **Bookings**, **Video** and **YouTube**, each on once its service is connected                     | —                                | [Turn features on and connect services](/guides/site/features-and-services/)          |
| Extend                                                                                          | Editing the site's code in the browser. Only on a site with its own server                                                                | —                                | [Extend](/reference/extend/)                                                          |
| **Extend with an AI agent**                                                                     | A written guide for your own coding agent. You copy it in and paste the answer back                                                       | —                                | [Work with an outside AI agent](/guides/extend/work-with-an-ai-agent/)                |
| sandbox                                                                                         | The try-it editor at `/sandbox`. It does not save                                                                                         | —                                | [Run the public sandbox](/guides/operate/sandbox/)                                    |
| tenant                                                                                          | One site on a server. A server can host many sites                                                                                        | `tenant`                         | [One server, many sites](/how-it-works/tenancy/)                                      |
