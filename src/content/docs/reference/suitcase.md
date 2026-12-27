---
title: The suitcase file
description: What is in a downloaded draft?
type: reference
reader: developer, operator
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: none
checked: 2026-12-26, branch storyinit, from the code
---

A suitcase is a first draft in one JSON file, `<name>.suitcase.json`. It is made by **Download my draft** in a [sandbox](/guides/operate/sandbox/), and opened by **Bring a draft** ([how](/guides/pages/bring-a-draft/)). Saving a draft on your own site goes through the same shape. New in 2.19.0.

## Top level

| Field           | Holds                                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `format`        | `tractstack-suitcase`                                                                                                                |
| `version`       | `1`. A higher number is refused with a message to update                                                                             |
| `made`          | `at` (time), `in` (`site` or `sandbox`), `release` (package version)                                                                 |
| `source`        | `kind` (`website`, `youtube`, `words`, `answers`) and `address`                                                                      |
| `site`          | `name`, `language`, `fonts` (the id of a pair in the core set), `logo` (`picture:<id>`), and maybe `slogan`, `description`, `footer` |
| `understanding` | `type`, `oneLine`, `visitors`, `facts`, `links`, `missing`. A fact's `from` is the page it was read on, or `author`                  |
| `look`          | `idea`, `palette`, `bands`, `fonts`, `rules`                                                                                         |
| `menu`          | List of `label` and `to` (`page:<key>`)                                                                                              |
| `questions`     | List of `key`, `question`, `answers`. Absent when the pages ask none                                                                 |
| `pages`         | List of `key`, `home`, `title`, `slug`, `description`, `panes`. An article has no panes: see below                                   |
| `lists`         | What the list blocks show: `people`, `news`, `events`, `questions`. Absent when no page shows one                                    |
| `pictures`      | List of `id`, `type`, `width`, `height`, `alt`, `from`, `data` (base64)                                                              |

A field that is not known is ignored.

## A pane

| Field           | Holds                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------- |
| `key`, `title`  | Its name in the file                                                                                    |
| `kind`          | `creative`, `standard`, `block` or `question`                                                           |
| `pane`          | By kind: `htmlAst`; `template`; `name` and `options`; or `question` (a question's key) and `background` |
| `brief`, `made` | What it was drafted from, and what made it                                                              |
| `for`           | List of `question` and `answer`: who sees it. Absent, everyone does                                     |
| `edited`        | Whether it was changed by hand                                                                          |

Pages, panes and pictures point at each other as `page:<key>` and `picture:<id>`. The file holds no database ids. Unpacking makes new ones, so one file can be opened several times.

## An item of a list

`key`, `title`, `weight` and, where known, `role`, `group`, `when`, `date`, `end`, `place`, `text`, `picture` (`picture:<id>`) and `link`. `date` and `end` are `YYYY-MM-DD`, and only there when the year was published; `when` is the date in the words it was given. Each item becomes a [record](/guides/extend/content-types/) of the site. A list block names the items it shows by their keys, which become the records' slugs.

## An article

A page in its author's own words, which no model wrote. It has an `article` (`text`, and maybe a `picture`) and no panes, `published` (the day it first was, which the page keeps) and `topic` (`news`).

## Limits

| Limit                      | Value                                                                            |
| -------------------------- | -------------------------------------------------------------------------------- |
| A file as it is made       | 8 MB. Pictures are made narrower until it fits: 1600, 1200, 900, then 560 pixels |
| A file as it is brought    | 10 MB                                                                            |
| Pages, pictures            | 30 and 100                                                                       |
| Items in each list         | 60                                                                               |
| Panes in a page            | 60                                                                               |
| Questions, answers in each | 10, and 2 to 8                                                                   |

## What is checked when one is brought

- The shape above. A file that breaks it is refused, with the part at fault named, and nothing is written.
- Every picture is opened as a PNG, JPEG, GIF or WebP, whatever it says it is. SVG is refused.
- A link may be a page of the file, `http`, `https`, `mailto:` or `tel:`. Any other becomes `#`.
- A button's action may only go to a page or an address. Any other is removed.
- Creative panes pass the same check as [pasted HTML](/guides/pages/design-with-ai/).
- A block your site does not offer is left out, and you are told.
- `from` addresses are kept as a record and are not fetched.

It holds no name, email address, password or key of the person who made it.

## Routes

`GET /api/v1/builds/:id/suitcase` gives one and `POST /api/v1/suitcases` takes one. See [HTTP API](/reference/http-api/#first-drafts).
