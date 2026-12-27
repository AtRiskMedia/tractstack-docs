---
title: Beliefs and rules
description: What values a belief can take, and how a pane's show and hide rules are evaluated.
type: reference
reader: site owner, developer
sources:
  [
    C-ADAPT-01,
    C-ADAPT-02,
    C-ADAPT-03,
    C-ADAPT-04,
    C-ADAPT-05,
    C-ADAPT-07,
    C-ADAPT-08,
    C-ADAPT-09,
    C-ADAPT-10,
    C-ADAPT-14,
    C-EXTEND-12,
    C-RENDER-05,
    ADAPT FTD "Scale names",
    ADAPT FTD "Reserved rule keys",
    ADAPT FTD "Verbs",
    ADAPT FTD "Limits",
    STORYKEEP FTD "Belief form",
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the answer scales a question can use, and the exact rules that decide whether a pane (a section of a page) is shown to a visitor.

A question a visitor can answer is a belief (**Visitor questions** tab in **Content**; `belief`). The rules on a pane are set in the **Who sees this** panel, with **Show Content When** and **Hide Content When** (`heldBeliefs`, `withheldBeliefs`).

## A belief

| Field         | Label             | Rule                                                                         |
| ------------- | ----------------- | ---------------------------------------------------------------------------- |
| Title         | **Title**         | Free text.                                                                   |
| Slug          | **Slug**          | Letters only, no spaces or digits (`^[a-zA-Z]+$`). Example: `InterestLevel`. |
| Scale         | **Scale Type**    | One of the six scales below.                                                 |
| Custom values | **Custom Values** | For the `custom` scale only.                                                 |

A belief that any pane uses cannot be deleted. The server refuses with an error that lists those panes. The belief form of a belief in use shows "Belief In Use - Limited Editing".

## Scales and their values

The value stored for an answer is the code in the "Value" column.

| Scale       | Label in **Scale Type**              | Value                          | Shown to the visitor as    |
| ----------- | ------------------------------------ | ------------------------------ | -------------------------- |
| `likert`    | Likert Scale (1-5)                   | `STRONGLY_AGREES`              | Strongly agree             |
|             |                                      | `AGREES`                       | Agree                      |
|             |                                      | `NEITHER_AGREES_NOR_DISAGREES` | Neither agree nor disagree |
|             |                                      | `DISAGREES`                    | Disagree                   |
|             |                                      | `STRONGLY_DISAGREES`           | Strongly disagree          |
| `agreement` | Agreement (Agree/Disagree)           | `AGREES`                       | Agree                      |
|             |                                      | `DISAGREES`                    | Disagree                   |
| `interest`  | Interest (Interested/Not Interested) | `INTERESTED`                   | Interested                 |
|             |                                      | `NOT_INTERESTED`               | Not Interested             |
| `yn`        | Yes/No                               | `BELIEVES_YES`                 | Yes                        |
|             |                                      | `BELIEVES_NO`                  | No                         |
| `tf`        | True/False                           | `BELIEVES_TRUE`                | True                       |
|             |                                      | `BELIEVES_FALSE`               | False                      |
| `custom`    | Custom Values                        | each custom value              | the value as written       |

The first, empty choice in a dropdown reads, by scale: "Choose your agreement level" (`likert`), "Choose: Agree or Disagree?" (`agreement`), "Are you interested?" (`interest`), "Choose: Yes or No?" (`yn`), "Choose: True or False?" (`tf`). Choosing it unsets the answer.

Two other values exist:

| Value         | Meaning                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `IDENTIFY_AS` | The visitor chose a persona. The chosen text is stored with it. Sent by the **Identify As Widget** and the `identifyAs` action. |
| `UNSET`       | The answer was taken back.                                                                                                      |

### Custom values

- Start with a letter.
- Contain only letters, digits, `!`, `?` and single spaces.
- At most 128 bytes.

Custom values can also be edited from the pane editor, under **Edit Custom Values for ...** in **Magic Paths**.

The **Belief Widget** (dropdown) does not offer `custom` beliefs. A custom belief is answered through the **Identify As Widget**, an **Interactive Disclosure** card, or the `declare` and `identifyAs` actions. See [Widgets](/reference/widgets/) and [Actions language](/reference/actions/).

### One answer per belief per visitor

- Each belief holds one value per visitor. A new answer replaces the old one.
- Answers belong to the visitor, not to the page. An answer given on one page applies on every page and every open tab.
- The server does not check that an answer is on the belief's scale. Any value up to 128 bytes is accepted for an existing belief.

## How a rule is evaluated

A pane stores its rules as belief slug to list of values: `heldBeliefs` for **Show Content When**, `withheldBeliefs` for **Hide Content When**.

| Rule                          | Behaviour                                                                                |
| ----------------------------- | ---------------------------------------------------------------------------------------- |
| No rules                      | The pane is shown.                                                                       |
| **Show Content When**         | Every belief listed must match.                                                          |
| **Hide Content When**         | If any belief listed matches, the pane is hidden.                                        |
| Both                          | Shown only when every show condition matches and no hide condition matches.              |
| Several values for one belief | OR: any one of them matches.                                                             |
| `*` (**Match Any Value**)     | Matches any answer. Does not match a belief the visitor has not answered.                |
| Several beliefs               | AND, unless they are listed under Match Across.                                          |
| Matching                      | Exact text only. There is no order on a scale, so "agree or stronger" cannot be written. |

### Reserved rule keys

| Key              | Label                                                        | Behaviour                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MATCH-ACROSS`   | **Match Across Logic**, tagged "OR between selected beliefs" | The beliefs listed leave the AND group. At least one of them must match. The rest must all match. Offered in **Show Content When** only, once two or more beliefs are chosen. |
| `LINKED-BELIEFS` | **Linked Beliefs**, tagged "Unset together"                  | Extra beliefs that the pane's **Go Back** button takes back too. Linking never sets a belief. Offered in **Show Content When** only.                                          |

## What a visitor sees when a rule changes

| Event                        | Behaviour                                                                                                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| An answer changes            | The server finds every pane on every page whose rules or widgets use that belief. Only those panes are fetched again. The page does not reload.                               |
| A pane is revealed           | The page scrolls to it after 350 ms. If several are revealed at once, which one is scrolled to is not guaranteed to be the topmost.                                           |
| A revealed pane              | Gets a round **Go Back** button. It takes back the answers that opened the pane, plus any **Linked Beliefs**, and scrolls to the nearest pane that gave one of those answers. |
| A pane with only a hide rule | Gets no **Go Back** button.                                                                                                                                                   |
| Code hook panes              | Follow the same rules. They are shown or hidden in place, not fetched again.                                                                                                  |

## Where rules can be set

| Pane                    | **Only some visitors see this** / **Everyone sees this** button |
| ----------------------- | --------------------------------------------------------------- |
| Standard pane on a page | Yes                                                             |
| Code hook pane          | Yes                                                             |
| Context pane            | No                                                              |
| Creative (HTML) pane    | No                                                              |
| Template                | No                                                              |

There is no preview or simulation of a rule in the editor.

:::caution[A hidden pane is still in the page]
A hidden pane's full HTML is sent in the page, wrapped in `display:none`. Anyone who views the page source can read it. Do not use rules to hide private content.
:::

## Related

- [Widgets](/reference/widgets/)
- [Actions language](/reference/actions/)
- [Events](/reference/events/)
- [Ask visitors a question](/guides/adaptive/ask-a-question/)
- [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/)
- [What happens when a visitor answers](/how-it-works/visitor-answers/)
