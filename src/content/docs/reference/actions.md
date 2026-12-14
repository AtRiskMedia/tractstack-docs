---
title: Actions language
description: What a button or link can be told to do, and how each action is written.
type: reference
reader: site owner, developer
sources:
  [
    C-ADAPT-11,
    C-ADAPT-12,
    C-EXTEND-13,
    C-RENDER-18,
    C-VIDEO-12,
    C-ANALYTICS-03,
    C-STORYKEEP-09,
    ADAPT FTD "Action language",
    VIDEO FTD,
    01 "Differences settled" (where modal can be entered),
  ]
needs: none
checked: 2026-12-13, branch four
---

This page lists the five commands a button, link, menu item, impression or card can run, how each is written, and where each can be entered.

An action is a short line of text in brackets. You enter it in the **Action** field (**Action Type** chooses the command). The field is in link and button settings, **Interactive Disclosure** cards, **Impression Settings** and menu links.

## Commands

| Command       | Written as                                                        | Does                                                        |
| ------------- | ----------------------------------------------------------------- | ----------------------------------------------------------- |
| `goto`        | `(goto (<target> ...))`                                           | Goes to an address. See [`goto` targets](#goto-targets).    |
| `declare`     | `(declare <BeliefSlug> <VALUE>)`                                  | Sets the visitor's answer to a belief.                      |
| `identifyAs`  | `(identifyAs <BeliefSlug> "<value>")`                             | Sets a persona answer (`IDENTIFY_AS`) with the given text.  |
| `modal`       | `(modal (codehook <hook-id>))` or `(modal (url <https-address>))` | Opens a full-screen window over the page.                   |
| `bunnyMoment` | `(bunnyMoment (<libraryId>/<videoId> <seconds>))`                 | Makes the Bunny player on the page jump to a time and play. |

Spelling and letter case are exact. `storyFragment` is not `storyfragment`. A command that is not one of the five does nothing.

### Examples

```text
(goto (home))
(goto (storyFragment pricing))
(goto (storyFragmentPane pricing faq))
(goto (context terms-of-sale))
(goto (url https://example.com/))
(declare InterestLevel INTERESTED)
(identifyAs Persona "Small business")
(modal (codehook my-game))
(modal (url https://example.com/tool))
(bunnyMoment (12345/your-video-guid 95))
```

## `goto` targets

| Target              | Written as                                                    | Goes to                                                                                 |
| ------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `home`              | `(goto (home))`                                               | `/`                                                                                     |
| `storyFragment`     | `(goto (storyFragment <page-slug>))`                          | `/<page-slug>`, or `/` for the home page                                                |
| `storyFragmentPane` | `(goto (storyFragmentPane <page-slug> <pane-slug>))`          | `/<page-slug>#<pane-slug>`                                                              |
| `context`           | `(goto (context <context-slug>))`                             | `/context/<context-slug>`                                                               |
| `url`               | `(goto (url <address>))`                                      | The address as written                                                                  |
| `storykeep`         | `(goto (storykeep dashboard))`, `login`, `logout`, `settings` | `/storykeep`, `/storykeep/login?force=true`, `/storykeep/logout`, `/storykeep/settings` |
| `sandbox`           | `(goto (sandbox))`                                            | `/sandbox`                                                                              |
| `concierge`         | `(goto (concierge profile))`                                  | `/concierge/profile`                                                                    |
| `bunny`             | `(goto (bunny <page-slug> <seconds> <video-id>))`             | `/<page-slug>?t=<seconds>s`                                                             |

The last four targets work in links only. See [Known faults](#known-faults).

A button or link whose action is `goto` records a `CLICKED` event for its pane. See [Events](/reference/events/).

## `declare` and `identifyAs`

- `<BeliefSlug>` is the belief's slug (letters only).
- `declare` takes a value from the belief's scale, for example `BELIEVES_YES` or `INTERESTED`. See [Beliefs and rules](/reference/beliefs-and-rules/#scales-and-their-values).
- `identifyAs` takes any text. Put it in double quotes when it has spaces.
- Before an `identifyAs` answer is sent, the browser first takes back the visitor's earlier answer to that belief.
- The server does not check the value against the belief's scale. Any value up to 128 bytes is accepted.

## `modal`

| Form                            | Opens                                                                                                                            |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `(modal (codehook <hook-id>))`  | `/codehooks/<hook-id>?paneId=<id>&modal=1` in a window over the page. The hook id may contain only letters, digits, `_` and `-`. |
| `(modal (url <https-address>))` | The address in a window over the page. Only `https:` addresses open.                                                             |

The window allows full screen, pointer lock, gamepads and autoplay. **Close** or Escape closes it. Navigating away closes it too.

The window shows the hook on its own, without the site layout. It has no site stylesheet unless the hook loads one.

## `bunnyMoment`

- `<libraryId>/<videoId>` names the Bunny video. `<seconds>` is the start time.
- The player on the same page seeks, plays and scrolls into view. The button gets a play icon.
- It records no event.
- The action builder has a chapter and time picker for it.

## Where each command can be entered

| Place                                    | `goto` | `declare` | `identifyAs` | `modal` | `bunnyMoment` |
| ---------------------------------------- | ------ | --------- | ------------ | ------- | ------------- |
| Button in a pane                         | Yes    | Yes       | Yes          | Yes     | Yes           |
| Link in a pane                           | Yes    | Yes       | Yes          | Yes     | Yes           |
| Link or button in a creative (HTML) pane | Yes    | Yes       | Yes          | Yes     | Yes           |
| **Interactive Disclosure** card          | Yes    | Yes       | Yes          | Yes     | Yes           |
| Menu link                                | Yes    | Yes       | Yes          | No      | No            |
| **Impression Settings**                  | Yes    | No        | No           | No      | No            |

An impression records its click only for `goto home`, `goto storyFragment` and `goto storyFragmentPane`. The other targets still navigate.

## Known faults

| Fault                                                                        | What happens                                                                                      | Ledger              |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------- |
| `;` with no new line after it                                                | Typing a `;` in an action, with no line break after it, makes the browser tab stop responding.    | C-ADAPT-11 (Tested) |
| `(goto (storykeep settings))`                                                | Leads to `/storykeep/settings`, which does not exist.                                             | C-ADAPT-11 (Tested) |
| `(goto (concierge profile))`                                                 | Leads to `/concierge/profile`, which does not exist.                                              | C-ADAPT-11 (Tested) |
| `storykeep`, `sandbox`, `concierge` and `bunny` targets on buttons and cards | Buttons and **Interactive Disclosure** cards point to `#` and go nowhere. Links are not affected. | C-ADAPT-11 (Tested) |
| `modal` window                                                               | Has no focus trap. It is marked `role="dialog"` with no `aria-modal` and no label.                | C-RENDER-18         |

## Related

- [Beliefs and rules](/reference/beliefs-and-rules/)
- [Widgets](/reference/widgets/)
- [Code hooks](/reference/code-hooks/)
- [Events](/reference/events/)
- [Make buttons and links act](/guides/adaptive/buttons-and-actions/)
