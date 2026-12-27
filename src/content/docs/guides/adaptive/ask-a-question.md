---
title: Ask visitors a question
description: How do I let a visitor tell me something about themselves?
type: how-to
reader: site owner
sources:
  [
    C-ADAPT-01,
    C-ADAPT-05,
    C-ADAPT-07,
    C-ADAPT-08,
    C-STORYKEEP-11,
    C-SESSION-01,
    C-SESSION-02,
    C-SESSION-03,
    C-SESSION-04,
    C-ANALYTICS-04,
    C-ANALYTICS-19,
    C-EDITOR-05,
    C-EDITOR-22,
    C-ADAPT-06,
  ]
needs: signed in to StoryKeep as admin or editor; all install modes
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners who want a page to change with what a visitor tells it.
**Needs:** a StoryKeep sign-in as admin or editor. Works in every install mode. No outside service.

A question a visitor can answer is called a belief in StoryKeep (the **Visitor questions** tab in Content; `belief`). Until 2.18.0 the tab was called **Beliefs**. You make the question once. Then you place a control on a page where the visitor answers it. The answer can then show or hide panes (sections of a page) for that visitor.

## The quick way

**New in 2.18.0.** On StoryKeep's first screen, **Your StoryKeep** has the step **Speak to different visitors**. Click **Ask a Question**. Type the question and two to four answers, choose the page, and click **Add It to the Page**. The editor opens with the question at the foot of the page and one section for each answer, shown only to visitors who gave it. Write each section, then save. One **Undo** takes all of it away again.

An answer starts with a letter. After that it can hold letters, digits, single spaces, `?` and `!`. "I'm new" is refused; "New here" is fine.

A draft made from your website or channel can write the question and the sections for you: see [Magic paths](/guides/adaptive/magic-paths/).

The rest of this guide makes the same things one at a time, which also gives you the other kinds of question.

## Create the question

1. In StoryKeep, open **Content**, then the **Visitor questions** tab.
2. Click **New Question**.
3. Fill in **Title**. This is the name you see in StoryKeep.
4. Fill in **Slug**. Use letters only: no digits, spaces or dashes. The server refuses anything else.
5. Choose a **Scale Type**:

   | Scale Type                               | Answers the visitor can give (stored value)               |
   | ---------------------------------------- | --------------------------------------------------------- |
   | **Likert Scale (1-5)**                   | five steps from `STRONGLY_AGREES` to `STRONGLY_DISAGREES` |
   | **Agreement (Agree/Disagree)**           | `AGREES`, `DISAGREES`                                     |
   | **Interest (Interested/Not Interested)** | `INTERESTED`, `NOT_INTERESTED`                            |
   | **Yes/No**                               | `BELIEVES_YES`, `BELIEVES_NO`                             |
   | **True/False**                           | `BELIEVES_TRUE`, `BELIEVES_FALSE`                         |
   | **Custom Values**                        | the values you type in the **Custom Values** list         |

6. For **Custom Values**, add each value. A value starts with a letter. It may contain letters, digits, `!`, `?` and single spaces. It can be at most 128 bytes long.
7. Click **Save Question**.

## Choose the control

You put a control in a pane with the page editor. Switch the editor to **Add** mode. The **Add Elements** toolbar lists four controls for questions. Click one, then click a **+** zone in a pane. The control's panel opens. Pick the question under **Belief Tag** and fill in **Question Prompt** where it is offered.

| Toolbar button             | Panel title                | What the visitor sees                                                                                               | Use it when                                                    |
| -------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **Belief Select**          | **Belief Widget**          | a dropdown with the scale's answers                                                                                 | the question has a fixed scale (not **Custom Values**)         |
| **Toggle Belief**          | **Toggle Belief Widget**   | an on/off switch                                                                                                    | the question is **Yes/No**                                     |
| **Identity As**            | **Identify As Widget**     | one button per value in **Belief Matching Value(s)**; the chosen one is highlighted                                 | the visitor picks one of your custom values, such as a persona |
| **Interactive Disclosure** | **Interactive Disclosure** | a grid of cards, each with an icon, **Display Title** and **Description (Optional)**; each card runs its own action | you want larger, picture-led choices                           |

The control shows the visitor's current answer when the page loads. When the visitor answers, only the panes that depend on that question change. The page does not reload.

Save the page with **Save** in the editor. Nothing is stored until you save.

:::caution[Not yet]

- **Belief Select** does not offer **Custom Values** questions. Use **Identity As**, **Interactive Disclosure**, or a button that sets the answer ([Make buttons and links act](/guides/adaptive/buttons-and-actions/)).
- **Toggle Belief** has no scale setting. It always uses **Yes/No**. Switching it off sends `BELIEVES_NO`. Nothing returns a switch to "no answer".
- Choosing the empty first option of the dropdown clears the answer.
- The server checks that the question exists. It does not check the answer against the question's scale. Any value up to 128 bytes is stored.
- The **Email Sign-up Widget** button in the same toolbar (panel title **Email Sign Up Widget**) shows only placeholder text on the live site. It is not a working form. See [Visitor profiles and leads](/guides/adaptive/visitor-profiles-and-leads/).
- See [Limits](/reference/limits/) for all numbers.
  :::

## Where the answer is kept

- The answer is kept on the server, per visitor, for all pages of the site. Each question holds one answer. A new answer replaces the old one.
- Every change is also written as a row in the `heldbeliefs` table of your site's database. This happens for every visitor, whether or not they turned on **Remember me in this browser**.
- The answer follows the visitor across their open tabs. It survives a server restart: the server rebuilds the visitor from a signed cookie.
- The two visitor cookies last 24 hours. When the visitor turns on **Remember me in this browser**, they last a year. The switch changes how long the cookies last. It does not stop or delete what the server stores.
- The rows in `heldbeliefs` are never pruned. They are deleted only when you delete the question itself.

## Edit or delete a question

- When a question is used on a page, its form shows **Belief In Use - Limited Editing**, and some fields are locked.
- You cannot delete a question that any pane still uses. The server refuses and lists the panes.

## Check it worked

1. Open the page in a private browser window. You see the page as a first-time visitor, with no answers.
2. Answer the question with the control.
3. Reload the page. The control still shows your answer.

## Related

- [Beliefs and rules](/reference/beliefs-and-rules/) (reference)
- [Widgets](/reference/widgets/) (reference)
- [Cookies and browser storage](/reference/cookies-and-storage/) (reference)
- [What happens when a visitor answers](/how-it-works/visitor-answers/) (explanation)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/) (explanation)
- Next: [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/)
