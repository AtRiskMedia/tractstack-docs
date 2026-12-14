---
title: Add images
description: How do I add an image that loads well and is described?
type: how-to
reader: site owner
sources:
  - C-EDITOR-05
  - C-EDITOR-11
  - C-EDITOR-22
  - C-MODEL-14
  - C-STORYKEEP-20
  - C-WEBPRESS-07
  - C-WEBPRESS-08
  - fixes/01-A3
needs: A site you can sign in to as an admin or editor. All install modes. No outside service.
checked: 2026-12-13, branch four, from the code audit (not walked on a running site)
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing beyond a site you can sign in to.

A pane is a section of a page. An image sits inside a pane.

## Add an image to a standard pane

1. Open the page in the editor and choose **Add** mode.
2. Choose **Image** and click a "+" zone in a pane (or drag **Image** onto it). The image panel opens.
3. Choose the picture:
   - **Upload New** takes a JPEG, PNG or WebP file from your computer;
   - **Select Existing** lists images already uploaded to the site.
4. In **Alt Description**, describe what the image shows.
5. Click **Save** in the editor header. Files are uploaded during the save, at the "Uploading files" stage.

## Limits on an upload

The server checks every upload:

| Limit           | Value                                         |
| --------------- | --------------------------------------------- |
| File size       | 10 MiB at most                                |
| Width or height | 12000 px at most                              |
| Total pixels    | 40 megapixels at most                         |
| Type            | checked from the file's content, not its name |

## What the server makes

For each upload, the server makes three WebP files, 1920, 1080 and 600 px wide, at quality 85. It deletes the original. The page uses the 1920 px file as `src` and lists all three in `srcset`, so the browser picks the size it needs. The files are stored under `media/images/<year>-<month>/`.

:::caution[Not yet]

- An image smaller than 1920 px wide is scaled up to 1920 px.
- An animated GIF keeps only its first frame.
- Images get no `width`, `height`, `sizes` or `loading="lazy"`. The page can shift while images load.
  :::

## Write the alt text

Always fill **Alt Description**.

:::caution[Not yet]
An empty alt field does not stay empty. The visitor's page gets placeholder text as the image description:

- a new upload gets `Image - <file name>`;
- a chosen image with no description gets "This image requires a description!!";
- an image saved from the panel with the field empty gets "!!This is requires a description!!".

Nothing stops the save. There is no "decorative image" option that writes an empty alt.
:::

## Images in a creative pane

In a creative pane, hover an image (or a background image) and click its ✎ handle. The image panel sets the source, the alt text, the image collection and the background mode.

**New in Tract Stack 4.** A creative pane keeps an image's alt text as written. It keeps an image's `srcset` when every address in it is a path or an `http(s)` address. If any address is something else, such as a `data:` address, the whole `srcset` is dropped and the image keeps its `src`.

## Check it worked

- After **Save**, open the page and view its source. The image has a `srcset` with three widths and your alt text.
- In **Select Existing**, the new image is listed.

:::caution[Not yet]

- StoryKeep has no screen to browse, rename, re-describe or delete uploaded files. The server refuses to delete a file that a pane or resource still uses.
- The alt text lives on each image in a pane, not on the file. Using the same file twice means writing the alt text twice.
  :::

## Related

- [Limits](/reference/limits/)
- [Files and folders](/reference/files-and-folders/)
- [Defaults: what holds without setup](/reference/defaults/)
