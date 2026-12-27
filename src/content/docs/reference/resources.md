---
title: Resources and field types
description: The field types a content type can have, what bulk import accepts, and the content types Tract Stack owns.
type: reference
reader: site owner, developer
sources:
  [
    C-EXTEND-01,
    C-EXTEND-02,
    C-EXTEND-03,
    C-EXTEND-04,
    C-EXTEND-05,
    C-COMMERCE-03,
    C-COMMERCE-13,
    C-VIDEO-01,
    C-VIDEO-13,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the parts of a content type you define (a **Resource Category**; `resource` in the API), the field types, the bulk import format, and the categories Tract Stack creates itself.

Where to find it: StoryKeep > **Content** > **Kinds of thing** > **New Category** ("Create Resource Category"). Admins and editors. All install modes.

## Category

| Item               | Rule                                                                                                      |
| ------------------ | --------------------------------------------------------------------------------------------------------- |
| **Category Name**  | `^[a-z0-9-]+$`, unique. The form says "Must be lowercase with hyphens. Cannot be changed after creation." |
| Where it is stored | `config/<tenant>/knownResources.json` (brand key `KNOWN_RESOURCES`)                                       |
| Delete             | Refused in StoryKeep while the category holds resources                                                   |
| Field changes      | Once the category holds resources, its existing fields are locked. You can still add fields               |

## Field types

| **Type** on screen | Stored as | Input in the resource form                     |
| ------------------ | --------- | ---------------------------------------------- |
| Text               | `string`  | Text box, or a dropdown when it is a reference |
| Number             | `number`  | Number, with **Min Value** and **Max Value**   |
| True/False         | `boolean` | Toggle                                         |
| Multiple Values    | `multi`   | A list of paragraphs                           |
| Date/Time          | `date`    | Date and time picker                           |
| Image              | `image`   | Image upload                                   |

Every field can be marked **Optional**.

## Field definition keys

| Key                 | Meaning                                          |
| ------------------- | ------------------------------------------------ |
| `type`              | One of the stored values above                   |
| `optional`          | `true` or `false`                                |
| `defaultValue`      | Exists in the type. The form has no input for it |
| `belongsToCategory` | The target category of a reference field         |
| `minNumber`         | Lowest number allowed                            |
| `maxNumber`         | Highest number allowed                           |

## Reference fields

- Only a Text field can be a reference: tick **Reference Category?** and pick a **Target Category**.
- The resource form then shows a dropdown of the target category's resources. The field stores the chosen resource's slug.
- One reference per field. A category cannot reference itself.

## A resource

Every resource has these fields, plus one per field of its category:

| Field          | Label              | Rule                                               |
| -------------- | ------------------ | -------------------------------------------------- |
| `title`        | Title              | Required                                           |
| `slug`         | Slug               | `^[a-z0-9-]+$` in the form; unique across the site |
| `oneliner`     | One-liner          | Optional                                           |
| `categorySlug` | (the category tab) | Required                                           |
| `actionLisp`   | (none)             | Optional action                                    |

Create and edit: StoryKeep > **Content** > the category's own tab > **Create <Category>**.

## Image fields

- An image chosen in the form is stored as the original under `media/images/resources/`, plus WebP copies 1920, 1080 and 600 px wide.
- The field then holds `{fileId, src, srcSet}`.
- An image may be at most 10 MiB after decoding. A resource write may be at most 25 MiB.
- The image's alt text is the fixed string "Image requiring description".

## Bulk import

**Bulk Import** opens "Bulk Import Resources". It is on the **Resources** tab and on each category tab. The box is labelled **JSON Data**.

The input is a JSON array of objects:

| Key                          | Required                           |
| ---------------------------- | ---------------------------------- |
| `title`                      | Yes                                |
| `slug`                       | Yes                                |
| `category` or `categorySlug` | Yes                                |
| `oneliner`                   | No                                 |
| `actionLisp`                 | No                                 |
| Any other key                | Treated as a field of the category |

```json
[
  {
    "title": "Spring walk",
    "slug": "spring-walk",
    "category": "itinerary",
    "oneliner": "Three hours along the river",
    "days": 1
  }
]
```

Before saving, the browser reports for each item: missing required fields, wrong types, numbers outside **Min Value** and **Max Value**, unknown fields, an unknown category, slugs used twice in the batch, and slugs already used on the site.

- Dates may be ISO strings (converted to Unix seconds) or numbers.
- Valid items are saved one at a time, with a 10 second timeout for each.
- Items with errors are skipped.
- Image fields take a string (a file id) and store it as given. No file is created.

## Categories Tract Stack owns

These categories are created by a feature. You cannot create resources in `bunny-video`, `youtube-video` or `youtube-playlist` from the resource form. Fields the server owns cannot be changed by an editor's write.

| Category           | Created by                                                                                                                                | Fields set once     | Fields the server keeps up to date                                                                                                                 | Other fields                                                                                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `product`          | Made when the Shopify area is first opened                                                                                                |                     |                                                                                                                                                    | `gid`, `allowMultiple`, `group`, `sharedServiceFee`, `shopifyData`, `shopifyImage`, `serviceBound`, `shopifyStatus` (`available`, `unavailable` or `deleted`) |
| `service`          | Made when the Bookings area is first opened. A Shopify product imported as **Service (Bookable)** is stored here, with its linked product |                     |                                                                                                                                                    | `gid`, `group`, `allowRemote`, `remoteOnly`, `bookingLengthMinutes` (15 to 120, default 15)                                                                   |
| `bunny-video`      | Made when the Transcripts area is first opened                                                                                            | `guid`, `libraryId` | `bunnyData`, `lengthSeconds`, `thumbnailUrl`, `encodeStatus`, `mediaUrl`, `pipelineStatus`, `pipelineError`, `transcriptId`, `pageStoryFragmentId` |                                                                                                                                                               |
| `youtube-video`    | Importing from a connected YouTube channel                                                                                                | `videoId`           | `youtubeData`, `publishedAt`, `durationSeconds`, `thumbnailUrl`, `embeddable`, `privacyStatus`, `liveStatus`, `removedOnYouTube`, `playlist`       |                                                                                                                                                               |
| `youtube-playlist` | Importing a playlist                                                                                                                      | `playlistId`        | `youtubeData`, `itemCount`, `thumbnailUrl`, `privacyStatus`, `removedOnYouTube`                                                                    |                                                                                                                                                               |

`encodeStatus` on a `bunny-video` resource is one of `uploading`, `processing`, `finished`, `error`.

## Reading resources

Resources are public. Any program can read them without signing in:

- `GET /api/v1/nodes/resources`
- `POST /api/v1/nodes/resources` with `{resourceIds, categories, slugs}`
- `GET /api/v1/nodes/resources/:id`
- `GET /api/v1/nodes/resources/slug/:slug`

Every field of every resource is in these answers. There is no private field and no unpublished state.

## Known faults

| Fault                                                                                                                                           | Ledger                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| The field rules are checked only in the browser. The server stores whatever fields it is sent, and checks only that title and slug are present. | C-EXTEND-01, C-EXTEND-03 |
| The server does not check the slug pattern.                                                                                                     | C-EXTEND-03              |
| Nothing checks that a referenced slug exists, and deleting a referenced resource is not blocked.                                                | C-EXTEND-02              |
| Bulk import is not all or nothing. It stops at the first failed save, and the items saved before it stay.                                       | C-EXTEND-04              |
| Required-field marks in the resource form are not enforced by the form's own check.                                                             | C-EXTEND-03              |

## Related

- [Define your own content types](/guides/extend/content-types/)
- [Show resources with a code hook](/guides/extend/show-resources-with-a-hook/)
- [Create a family of pages from one content type](/guides/extend/collection-routes/)
- [HTTP API](/reference/http-api/)
- [Limits](/reference/limits/)
