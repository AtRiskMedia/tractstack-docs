---
title: Define your own content types
description: How do I manage structured records such as people, events or products?
type: how-to
reader: site owner or developer
sources:
  [
    C-EXTEND-01,
    C-EXTEND-02,
    C-EXTEND-03,
    C-EXTEND-04,
    C-EXTEND-05,
    C-STORYKEEP-10,
  ]
needs: none; all install modes
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners and developers who want records with fixed fields, such as people, events or places.
**Needs:** a StoryKeep sign-in as admin or editor. Works on every install mode.

A record type you define is a category (**Resources** tab, **New Category**; stored in `KNOWN_RESOURCES` in the code). Each category has a list of typed fields. Each record in it is a resource (`resource` in the code).

For people, news, events and questions there are ready-made lists and blocks: see [Show your people, news, events and questions](/guides/pages/people-news-events-questions/). This guide makes a category of your own and fills it. To show the records on a page, see [Show resources with a code hook](/guides/extend/show-resources-with-a-hook/) or [Create a family of pages from one content type](/guides/extend/collection-routes/).

## Create a category

1. In StoryKeep, open **Content**, then the **Kinds of thing** tab.
2. Click **New Category**. The form "Create Resource Category" opens.
3. Enter the **Category Name**. Use lowercase letters, digits and hyphens only (for example `team-members`). The name cannot be changed after the category is created.
4. Click **Add field** for each field you need. For each field, choose a **Type**:

   | Type            | What it holds                                                                |
   | --------------- | ---------------------------------------------------------------------------- |
   | Text            | text (`string`); a field named `text` or `answer` has a box of several lines |
   | Number          | a number; set **Min Value** and **Max Value** if you need bounds             |
   | True/False      | a switch                                                                     |
   | Multiple Values | a list of paragraphs (`multi`)                                               |
   | Date/Time       | a date and time                                                              |
   | Image           | an uploaded image                                                            |

5. Tick **Optional** on any field a record may leave empty.
6. Save the category. A new tab with the category's name appears in **Content**.

## Point a field at another category

A Text field can hold a link to a record in another category. For example, an `event` can point at a `location`.

1. In the category form, on a field of type **Text**, tick **Reference Category?**.
2. Choose the **Target Category**.
3. Save.

In the record form, that field is now a dropdown of the target category's records. The field stores the chosen record's slug.

:::caution[Limit]
One reference per field. A category cannot point at itself. Nothing checks that the slug still exists: deleting a record that others point at is not blocked, so the reference is left dangling. Following the reference is up to your hook or route code.
:::

## Add a record

1. Open the category's tab in **Content**.
2. Click **Create <Category>** (the button carries the category's name).
3. Fill **Title**, **Slug** and **One-liner**, then one input per field.
4. Save.

The slug must use lowercase letters, digits and hyphens, and must not be used by anything else on the site.

An image chosen in the form is stored once as the original under `media/images/resources/`, and as WebP copies 1920, 1080 and 600 pixels wide. The largest image accepted is 10 MiB. Replacing an image deletes the old file when nothing else uses it.

:::caution[Not yet]

- An image in a record gets the fixed alt text "Image requiring description". The form has no alt text input.
- A field marked as required in the form is not enforced when you save.
  :::

## Import many records from JSON

1. Click **Bulk Import**. On the **Resources** tab it accepts any category. On a category's tab the example is for that category.
2. In "Bulk Import Resources", paste a JSON array. The placeholder shows an example object built from the category's fields.
3. Each object needs `title`, `slug` and `category` (or `categorySlug`). `oneliner` and `actionLisp` are optional. Every other key is a field.
4. Read the error list. It reports, per item: missing required fields, wrong types, numbers outside Min/Max, unknown fields, an unknown category, slugs repeated in the batch and slugs already used on the site.
5. Save. Valid items are saved one at a time, with a progress count. Items with errors are skipped.

Dates may be ISO strings or numbers. ISO strings are converted to Unix seconds.

:::caution[Not yet]

- A bulk import is not rolled back. The save stops at the first item that fails. The items saved before it stay.
- An Image field in a bulk import takes only a string, stored as given. No image file is created.
  :::

## Change a category later

- You can add new fields to a category at any time.
- Once a category holds records, its existing fields are locked. A field cannot be renamed or given another type.
- StoryKeep refuses to delete a category that holds records. Delete its records first. The server itself does not check this.

The categories `bunny-video`, `youtube-video` and `youtube-playlist` belong to the video and YouTube features. You cannot create records in them here.

## Check it worked

- The category's tab lists the new records.
- The public read route returns them: `GET /api/v1/nodes/resources/slug/<slug>` (see [Read content over the JSON API](/guides/extend/read-content-over-the-api/)).

:::caution[Not yet]

- The field rules are checked only in the browser. The server stores whatever fields a request sends, and checks only that a title and a slug are present. A program writing through the API can store records that do not match the category.
- Every field of every record is public. Anyone can read it over the JSON API. There is no private field and no unpublished record. Do not put anything secret in a record.
- The list of categories and their fields is not in the public site settings, so code on the visitor side cannot read the schema.

See [Limits](/reference/limits/).
:::

## Related

- [Resources and field types](/reference/resources/)
- [HTTP API](/reference/http-api/)
- [Show resources with a code hook](/guides/extend/show-resources-with-a-hook/)
- [A page is a list of panes](/how-it-works/panes/)
