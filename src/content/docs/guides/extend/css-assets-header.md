---
title: Edit CSS, upload files, add a header widget
description: How do I change styles or add my own files?
type: how-to
reader: developer
sources:
  [
    C-EXTEND-16,
    C-EXTEND-17,
    C-EXTEND-18,
    C-EXTEND-19,
    C-EXTEND-20,
    C-EXTEND-21,
    C-EXTEND-27,
  ]
needs: single-site install; admin or editor
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
sidebar:
  badge: Single-site only
---

**For:** developers who need styles Tailwind cannot express, their own static files, or something on every page.
**Needs:** a single-site install. A StoryKeep sign-in as admin or editor.

All three jobs are in StoryKeep under **Extend**. Every save first copies the old version into history. If that copy fails, the save is refused.

## Edit the site stylesheet

The site stylesheet is `custom.css`. Every public page loads it from `/media/css/custom.css`, before the Tailwind styles. Use it for what Tailwind cannot do: keyframes, complex selectors, overrides for a third-party widget.

1. In **Extend**, click **Edit custom.css**.
2. Make your change. Keep the `:root` brand variables (`--brand-1` to `--brand-8`, `--font-main`, `--font-action`, `--scale`) and the `@font-face` rules. Fonts chosen in **Branding > Fonts** are in a stylesheet of their own and win over these: to set fonts here, choose **What the site has now** there first. Brand colour saves in StoryKeep rewrite those variables.
3. Click **Save**.

The change is live at once. No rebuild is needed. The stylesheet's address gets a new version (`STYLES_VER`), so every visitor's browser fetches the new file. Reload any editor tab that was open before the save.

If the file changed after you opened it, for example through a brand colour save or another person, the save is refused. The message reads: "custom.css has been changed elsewhere since you opened it, for example by a brand colour save. Saving now would undo that change." You can reload the current file, which drops your unsaved edits. Or copy your edits, close and reopen custom.css, then apply them again.

:::caution[Limit]
`custom.css` can be at most 2 MiB, UTF-8 only. It cannot be changed.
:::

## Upload your own files

Files you upload are served at `/custom/<path>`. Use them for images, fonts, scripts, data, or a game or tool to open from a button.

1. In **Extend**, open **Assets** ("Custom files at /custom/, live on upload.").
2. Pick a folder, or use **New folder**.
3. Use **Upload files**, **Upload folder** or **Expand zip**.

Files are live on upload. No rebuild is needed. You can rename a file, and edit text files (`.js`, `.css`, `.json`, `.txt`, `.md`, `.svg`, `.csv`) in place.

Allowed file types: images, fonts, `css`, `js`, `json`, `txt`, `md`, `csv`, `pdf`, `wasm`, `data`, `unityweb`, `glb`, `mp3`, `ogg` and `zip`. A zip that holds any other type is refused whole.

**Delete** refuses to remove a file that the site's code mentions as `/custom/<path>`, unless you force it. A folder is deleted only when it is empty.

| Limit                      | Value                                          |
| -------------------------- | ---------------------------------------------- |
| Folder depth               | 12                                             |
| Name of one file or folder | 128 characters: letters, digits, `.`, `_`, `-` |
| One upload                 | 512 MiB                                        |
| One zip, expanded          | 2 GiB, 20,000 entries                          |

:::caution[Limit]
`/custom/` is served by the nginx the installer sets up. A site not behind the installer's nginx has no `/custom/` in production. Files under `/custom/` are always checked again by the browser (`no-cache`) and are never cached for long.
:::

## Add a header widget

`src/custom/HeaderWidget.astro` renders above the main header on every public page that uses the site layout. It does not render in StoryKeep or the editor. Use it for a site-wide banner, an alert, or a React island that every page needs. It receives `tenantId` as its prop.

1. In **Extend**, under **Source**, in **Hooks**, open `HeaderWidget.astro`. It ships with all its content commented out.
2. Write the widget. To load records, call `getHeaderResources(tenantId, categories, ttl)`. The last argument is optional.
3. Click **Save**.
4. Rebuild the site. See [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/).

`HeaderWidget.astro` and `customHelpers.ts` cannot be deleted.

:::caution[Limit]
The widget runs on every page request. Slow code in it slows every page. On the server it cannot see who the visitor is.
:::

## Edit other files of your own

The **Source** tree lists `src/custom/**`, your hook files and your route files. **New file** creates an empty file and refuses a name that exists. **Delete** removes a file under `src/custom/`, after you confirm.

Everything else is refused. This includes `.env` files, `package.json`, `astro.config.mjs`, `src/lib`, `src/components`, `src/layouts`, and the hooks that ship with the package.

A source file can be at most 2 MiB. Changes to source files go live only after a rebuild.

:::caution[Editors can write code]
On a single-site install, an editor can use **Extend** as well as an admin. Code written there runs on the server after a rebuild.
:::

## Put back an earlier version of a file

1. Open the file in the Extend editor.
2. Open **File history**. It lists the versions kept.
3. Click **Restore** on the version you want, and confirm.

The old content is written back at once. A restored source file goes live after a rebuild. A restored asset or `custom.css` is live at once. If the version is a "did not exist" entry, the file is deleted.

History keeps one version per file per build: the version from before the first save in that build. The newest 3 are kept. The operator can change the number with `EXTEND_FILE_HISTORY_SLOTS` (at least 1).

:::caution[Limit]
Several saves within one build keep only the version from before the first of them. There is no finer undo.
:::

## Check it worked

- `custom.css`: reload a public page; the new rule applies.
- Assets: open `/custom/<path>` in a browser.
- Header widget: after the rebuild, it shows above the header on public pages.

## Related

- [Extend](/reference/extend/)
- [Limits](/reference/limits/)
- [How the stylesheet is built](/how-it-works/styles/)
- [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/)
