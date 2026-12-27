---
title: Page recipes
description: What a page recipe file holds, which placeholders it can use, and its limits.
type: reference
reader: developer, advanced site owner
sources: [C-VIDEO-08, C-AI-09, C-AI-12]
needs: Video feature (Bunny Stream connected and switched on); a key for Claude, ChatGPT, Gemini or AssemblyAI to preview or run
checked: 2026-12-13, branch four
---

This page lists the parts of a page recipe (the **Page recipes** tab), the JSON file that says how a video's transcript and moments become a page.

Where to find it: StoryKeep > **Transcripts** (`/storykeep/transcripts`) > **Page recipes**. Admins and editors. The tab needs the Video feature. Previewing or running a recipe needs a key for Claude, ChatGPT, Gemini or AssemblyAI; without either the server answers 400 "A key for Claude, ChatGPT, Gemini or AssemblyAI is required".

## Files

| File                           | Where                                                                                |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| Shipped recipe "Video moments" | `pkg/recipes/bunny-video/video-moments.json`, listed in `pkg/recipes/manifest.json`  |
| Your site's recipes            | `config/<tenant>/recipes/<category>/<name>.json`, with a manifest in the same folder |

A recipe is named `<category>/<name>`. On the **Page recipes** tab you can create (**New recipe title** > **Create**), **Edit**, **Export**, import a `.json` file, **Delete** and **Save Recipe**.

## Top-level keys

| Key                       | Holds                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| `id`                      | The recipe id                                                                              |
| `title`                   | The name shown in StoryKeep                                                                |
| `version`                 | The recipe's version                                                                       |
| `source.resourceCategory` | The resource category the recipe reads (`bunny-video` for the shipped recipe)              |
| `llm`                     | Model settings for the whole recipe: `model`, `maxTokens`, `temperature`, `timeoutSeconds` |
| `page`                    | Page settings                                                                              |
| `striping.colours`        | Two stripe colours for the page                                                            |
| `sections`                | The list of sections, in page order                                                        |

## Section keys

| Key                                                                             | Holds                                                    |
| ------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `id`                                                                            | The section id                                           |
| `label`                                                                         | The name shown in the wizard                             |
| `kind`                                                                          | `text`, `moments` or `player` (see below)                |
| `video`                                                                         | Which video the section uses                             |
| `input.source`                                                                  | `fullTranscript` or `moments`                            |
| `input.allowedSpanTypes`                                                        | Marked span types the section may use                    |
| `input.requiredSpanTypes`                                                       | Marked span types the section needs                      |
| `prompt.system`                                                                 | The system message to the model                          |
| `prompt.user_template`                                                          | The user message, with placeholders                      |
| `design.category`, `design.title`                                               | The design library entry the copy is placed in           |
| `llm`                                                                           | Model settings for this section only                     |
| `verbatimSpanTypes`                                                             | Span types whose words must appear unchanged in the copy |
| `seekButton.label`, `seekButton.buttonClasses`, `seekButton.buttonHoverClasses` | The button that plays the video from the moment          |
| `breaks.enabled`, `breaks.variants`, `breaks.collection`                        | Visual breaks between sections                           |

## Section kinds

| `kind`    | Makes                                      | Uses the model |
| --------- | ------------------------------------------ | -------------- |
| `text`    | One pane of copy from the whole transcript | Yes            |
| `player`  | The Bunny Video pane                       | No             |
| `moments` | One pane for each marked moment            | Yes            |

## Placeholders

| Placeholder                                    | Filled with                                                                                         |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `{{TRANSCRIPT}}`                               | The whole transcript                                                                                |
| `{{RANGE_TEXT}}`                               | The words of one moment                                                                             |
| `{{VIDEO_TITLE}}`                              | The video's title                                                                                   |
| `{{MOMENT_INDEX}}`                             | The moment's number                                                                                 |
| `{{MOMENT_COUNT}}`                             | How many moments there are                                                                          |
| `{{SHELL_JSON}}`                               | The design the copy goes into                                                                       |
| `{{HEADLINES}}`, `{{ANECDOTES}}`, `{{QUOTES}}` | The spans marked Headline, Anecdote and Quote in the moment. There is one placeholder per span type |

A filled value is not scanned again for placeholders.

## Checks when you save or run

- The design entry must exist and must be single-column. Two-column designs are refused for copy sections.
- The `player` section's design must hold a `bunny(` node.
- Breaks need two different stripe colours.
- `llm.model` is optional. Without it the default model of the service that writes the site's text is used (`claude-sonnet-5-5` on Claude). Every `llm.model` that is given is looked up in that service's model list: Claude's with a Claude key, the AssemblyAI gateway's public list without one. The list is cached for one hour. An unknown model is an error. A model with a retirement date is a warning. An unreachable list is a warning.
- `llm.temperature` is still read, so a stored recipe loads, but it is never sent to the model. A recipe that holds one gets a warning.
- `alternateDesign` in an older recipe is ignored, with a warning.

## Defaults and numbers

| Item                               | Value                                                        |
| ---------------------------------- | ------------------------------------------------------------ |
| Videos per recipe                  | 1 (`RecipeMaxVideos`)                                        |
| Moments sections per video         | 1                                                            |
| Model when none is set             | `claude-sonnet-5-5`                                          |
| Shipped recipe                     | 2,000 tokens, temperature 0.4, 90 s; the intro section 180 s |
| Timeout                            | 90 s. `timeoutSeconds` can only raise it                     |
| Seek button label when none is set | "Watch this Moment"                                          |
| Break collection when none is set  | `kCz`                                                        |
| Items per input-hash request       | 500 (`RecipeInputHashesMax`)                                 |

## Routes

All under `/api/v1`, signed in as an admin or editor, with the Video feature on:

- `GET /recipes/templates`
- `GET`, `POST`, `DELETE /recipes/templates/:category/:name`
- `POST /recipes/preview`: runs one section against sample values. Nothing is saved.
- `POST /recipes/run-section`: body `resourceId`, `recipe` (`<category>/<name>`), `sectionId`, `momentId`, `momentIndex`, `momentCount`, `shellJson`, `userTemplateOverride`. Answer `html`, `warnings`, `requestId`, `inputHash`.
- `POST /recipes/input-hashes`

## Known limits

| Limit                                                                                     | Ledger  |
| ----------------------------------------------------------------------------------------- | ------- |
| The model writes copy only. The page description, topics and social image are not filled. | C-AI-09 |
| A section cut off at the token limit is not detected.                                     | C-AI-09 |
| Model choice is limited to the models offered by the service that writes the site's text. | C-AI-12 |

## Related

- [Edit a page recipe](/guides/video/page-recipes/)
- [Create and update a page from a video](/guides/video/create-and-update-a-video-page/)
- [How AI output becomes editable content](/how-it-works/ai-content/)
