---
title: Widgets
description: Which widgets you can put in a pane, what each one takes, what it sends and what it shows.
type: reference
reader: site owner
sources:
  [
    C-ADAPT-01,
    C-ADAPT-05,
    C-ADAPT-06,
    C-ADAPT-14,
    C-EDITOR-05,
    C-VIDEO-12,
    C-VIDEO-17,
    C-RENDER-02,
    C-ANALYTICS-03,
    ADAPT FTD "UI labels",
    EDITOR FTD "Add Elements",
    MODEL FTD "Block labels",
    01 "Differences settled" (widget panic),
  ]
needs: none; Bunny Video needs Bunny Stream connected
checked: 2026-12-13, branch four
---

This page lists the seven widgets you can add to a pane (a section of a page), with the parameters each takes.

You add a widget in the page editor: choose the **Add** tool, then the widget in the **Add Elements** toolbar. Its settings open in a panel titled **Configure Widget**. A widget is always placed inside a list item.

## Summary

| In **Add Elements**        | Panel title                | Code name               | Sends                  | Records an event      |
| -------------------------- | -------------------------- | ----------------------- | ---------------------- | --------------------- |
| **Belief Select**          | **Belief Widget**          | `belief`                | The chosen answer      | Answer only           |
| **Toggle Belief**          | **Toggle Belief Widget**   | `toggle`                | Yes or no              | Answer only           |
| **Identity As**            | **Identify As Widget**     | `identifyAs`            | A persona              | Answer only           |
| **Interactive Disclosure** | **Interactive Disclosure** | `interactiveDisclosure` | Each card's own action | Depends on the action |
| **YouTube Video**          | **YouTube Video Embed**    | `youtube`               | nothing                | No                    |
| **Bunny Video**            | **BunnyCDN Video Embed**   | `bunny`                 | nothing                | No                    |
| **Email Sign-up Widget**   | **Email Sign Up Widget**   | `signup`                | nothing                | No                    |

The toolbar spells it **Identity As**. The panel spells it **Identify As Widget**.

## Belief Select

A dropdown that asks one question.

| Parameter           | Default  | Value                                            |
| ------------------- | -------- | ------------------------------------------------ |
| **Belief Tag**      | `BELIEF` | The belief's slug.                               |
| **Scale**           | `yn`     | `likert`, `agreement`, `interest`, `yn` or `tf`. |
| **Question Prompt** | `Prompt` | The question shown as the label.                 |

- **Shows:** a labelled dropdown. Its first choice is a prompt such as "Choose: Yes or No?". The visitor's current answer is selected.
- **Sends:** the chosen value as soon as it changes. Choosing the first, empty choice takes the answer back (`UNSET`).
- **Does not offer:** beliefs with the `custom` scale.

Scale values are listed in [Beliefs and rules](/reference/beliefs-and-rules/#scales-and-their-values).

## Toggle Belief

An on/off switch.

| Parameter           | Default  | Value                         |
| ------------------- | -------- | ----------------------------- |
| **Belief Tag**      | `BELIEF` | The belief's slug.            |
| **Question Prompt** | `Prompt` | The label next to the switch. |

- **Shows:** a checkbox with `role="switch"`, set to the visitor's current answer.
- **Sends:** `BELIEVES_YES` when switched on, `BELIEVES_NO` when switched off.
- Switching off sends `BELIEVES_NO`. Nothing returns a switch to "not answered".
- The panel has no **Scale** choice, so a true/false (`tf`) switch cannot be built from the editor.

## Identify As

One button per persona.

| Parameter                    | Default  | Value                                                         |
| ---------------------------- | -------- | ------------------------------------------------------------- |
| **Belief Tag**               | `BELIEF` | The belief's slug.                                            |
| **Belief Matching Value(s)** | `*`      | The personas. One button is made for each value.              |
| **Question Prompt**          | `Prompt` | The button text. With no prompt, the text is "Tell me more!". |

- **Shows:** one button per value. The chosen button is highlighted and the others are muted.
- **Sends:** `IDENTIFY_AS` with the chosen value. The browser takes back the earlier answer first.
- Works with any belief, including `custom` beliefs.

## Interactive Disclosure

A grid of cards.

| Parameter      | Default  | Value              |
| -------------- | -------- | ------------------ |
| **Belief Tag** | `BELIEF` | The belief's slug. |

- **Shows:** a grid of cards. The card that matches the visitor's current answer has an active ring.
- **Sends:** each card runs its own action, usually `declare` or `identifyAs`. See [Actions language](/reference/actions/).

## YouTube Video

A YouTube player inside a pane.

| Parameter      | Default             | Value              |
| -------------- | ------------------- | ------------------ |
| **Embed Code** | `*`                 | The YouTube video. |
| **Title**      | `Descriptive Title` | The video's title. |

- **Shows:** a `lite-youtube` player.
- **Sends:** nothing. Plays are not recorded.

The five YouTube code hooks are different blocks. Their player loads from `youtube-nocookie.com` only on click. Three of them (`youtube-single`, `youtube-latest`, `youtube-playlist`) record plays. See [Code hooks](/reference/code-hooks/).

## Bunny Video

A Bunny Stream player, with chapters.

| Parameter    | Default             | Value                                                                                     |
| ------------ | ------------------- | ----------------------------------------------------------------------------------------- |
| **Video ID** | `234/uuid`          | `<libraryId>/<videoId>`, picked from your imported videos (**Select an imported video**). |
| **Title**    | `Descriptive Title` | The video's title.                                                                        |

Chapters are edited as rows in the same panel (**Remove chapter** deletes one).

- **Offered:** only when Bunny Stream is connected. Never in the sandbox.
- **Shows:** a Bunny player. The player frame is created when the page loads. With chapters, it shows a "Video Chapters" list that can be folded. It highlights the current chapter and shows its title with a "[Read More]" link that scrolls to the matching pane.
- **Starts at a time:** a `?t=` (or `bunny_start`) value in the page address starts playback there.
- **Seek buttons:** a button with the `bunnyMoment` action makes the player jump and play.
- **Sends:** nothing. Plays and seek clicks are not recorded.

## Email Sign-up

:::caution[Not yet]
This widget does not work on the live site. A visitor sees the text `SignUp Widget: <persona> - <prompt> (consent: <true|false>)`, not a form. Visitors cannot sign up through it.
:::

| Parameter           | Default              |
| ------------------- | -------------------- |
| **Contact Persona** | `Major Updates Only` |
| **Prompt Text**     | `Keep in touch!`     |
| **Clarify Consent** | `false`              |

## How widget panes are served

- A pane that holds a question widget is built again for each visitor, so it can show that visitor's current answer.
- When an answer changes, every pane on the page that uses that belief is fetched again. The page does not reload.

## Known faults

| Fault                                                                                          | What happens                                                                                      | Ledger               |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------- |
| A **Belief Select**, **Toggle Belief** or **Identify As** widget saved with an empty parameter | The whole page answers with HTTP status 500. The editor fills in defaults when a widget is added. | C-RENDER-02 (Tested) |
| **Email Sign-up**                                                                              | Prints placeholder text instead of a form.                                                        | C-ADAPT-06           |
| **YouTube Video** and **Bunny Video**                                                          | Send no analytics event.                                                                          | C-ANALYTICS-03       |

## Related

- [Beliefs and rules](/reference/beliefs-and-rules/)
- [Actions language](/reference/actions/)
- [Code hooks](/reference/code-hooks/)
- [Ask visitors a question](/guides/adaptive/ask-a-question/)
- [Add and arrange panes](/guides/pages/add-and-arrange-panes/)
