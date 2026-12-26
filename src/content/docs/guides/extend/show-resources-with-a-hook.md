---
title: Show resources with a code hook
description: How do I display my records on a page?
type: how-to
reader: developer
sources:
  [
    C-EXTEND-06,
    C-EXTEND-10,
    C-EXTEND-11,
    C-EXTEND-12,
    C-EXTEND-13,
    C-EXTEND-14,
    C-EXTEND-17,
    C-EXTEND-21,
    C-EXTEND-27,
    C-RENDER-08,
  ]
needs: single-site install; admin or editor
checked: 2026-12-13, branch four
sidebar:
  badge: Single-site only
---

**For:** developers who want a section of a page to show records from their own content types.
**Needs:** a single-site install. A StoryKeep sign-in as admin or editor. At least one category with records ([Define your own content types](/guides/extend/content-types/)).

A code hook is a ready-made block (**Ready-made Block**; `codeHookTarget`) placed in a page as one pane, a section of a page. The hook is an Astro file in your site. The server renders it and puts its HTML into the page before the page is sent.

:::note[Single-site only]
**Extend** is switched off on a multi-site server. There, every `/api/v1/extend/*` route answers 403 and the **Extend** tab is hidden. Sites on a shared server get the built-in hooks only.
:::

## Create the hook

1. In StoryKeep, open **Extend**.
2. Under **Source**, in **Hooks**, enter an id and pick a kind:
   - `astro` for plain Astro output.
   - `astro+jsx` if the hook mounts a React island.
3. Click **Create hook**.

The id must start with a letter, use lowercase letters, digits and hyphens, and be 2 to 63 characters long. Ids of the built-in hooks and platform names such as `api`, `media`, `custom` and `codehooks` are refused.

Extend writes `src/pages/codehooks/<id>.astro`. The file name is the hook id.

## Load records in the hook

1. Open `src/pages/codehooks/<id>.astro` from the **Source** tree.
2. Keep the first line, `export const partial = true;`.
3. Load records with the helpers. This example reads the categories and slugs from the pane's options:

   ```astro
   ---
   export const partial = true;
   import {
     parseCodeHookBladeContext,
     resolveCodeHookResources,
   } from "@/lib/codeHookHelper";

   const { tenantId, optionsStr } = parseCodeHookBladeContext(
     Astro.url.searchParams,
     Astro.locals
   );
   const resources = await resolveCodeHookResources(
     tenantId,
     optionsStr,
     "my-hook"
   );
   ---

   <ul>
     {
       resources.map(r => (
         <li>
           {r.title}: {r.oneliner}
         </li>
       ))
     }
   </ul>
   ```

4. Read your own fields from `r.optionsPayload` (for example `r.optionsPayload.date`).
5. Click **Save**.

`resolveCodeHookResources` reads three keys from the pane's options:

| Key        | Meaning                                | Example               |
| ---------- | -------------------------------------- | --------------------- |
| `category` | one or more categories, joined by `\|` | `event\|location`     |
| `slugs`    | several record slugs, joined by `,`    | `event-one,event-two` |
| `slug`     | one record slug                        | `event-one`           |

To load categories from code instead, call `getCodeHookResources(tenantId, categories, slugs, { ttlMs })` from `@/lib/resources`. One call can load several categories. Your code joins them, for example an event to its location by slug.

Rules for the hook's output:

- Output the section's HTML only. No `<html>`, no `<head>`, no `Layout`.
- The hook runs on the server with no visitor cookies. It cannot see who the visitor is. Anything per visitor must run in a React island in the browser.
- A React island must render on the server too. Use `client:visible`, or `client:load` if it must run before it is seen.

## Set a cache time

By default, each page render asks the backend whether any record changed. The backend answers "not changed" when nothing was written since the last answer. Any record save changes the answer. A record you change shows on the next page view.

To skip that check for a while, pass a cache time:

```ts
import { RESOURCE_TTL_MS } from "@/custom/customHelpers";
const resources = await resolveCodeHookResources(
  tenantId,
  optionsStr,
  "my-hook",
  { ttlMs: RESOURCE_TTL_MS }
);
```

`RESOURCE_TTL_MS` is 5 minutes in the starting `customHelpers.ts`. You can change it there. With a cache time, a page can show records up to that old.

:::caution[Limit]
"Live" means at each server render. A page a visitor already has open does not update. When the backend fails, the hook gets the last answer it had (or an empty list). The only sign is an error in the server log. The cache holds 200 answers per site process.
:::

## Make the hook available

A new hook, and every change to its file, takes effect only after a rebuild. See [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/). On a development copy running `astro dev`, the change applies at once (badge **live (dev)**).

## Place it on a page

1. Open the page in the editor.
2. Where you want the section, click **Ready-made Block**.
3. In "Search for a code hook...", find your hook id and pick it.
4. In the pane's settings, check **Target** shows your hook id.
5. Under **Options**, click **Add Option** and enter a key and a value, for example `category` and `event`.
6. Click **Save** in the editor header.

Options are flat pairs of text. The editor does not offer **Ready-made Block** in template mode.

## Show it only to some visitors

A code hook pane follows the same visibility rules as any pane. Set them in the pane's **Magic Paths** panel. See [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/).

## Open it full screen from a button

A button or link can open a hook in a full-screen window with the action `(modal (codehook <id>))`. The window loads the hook in a frame, with fullscreen and autoplay allowed. Escape or the close button closes it. This suits a game or tool uploaded as files under `/custom/`.

The action works on a pane button or link, a link or button in a creative pane, and an **Interactive Disclosure** widget. It does not work in a menu or an impression. See [Make buttons and links act](/guides/adaptive/buttons-and-actions/).

:::caution[Limit]
The window loads the hook on its own, without the site layout. It has no site stylesheet unless the hook includes one.
:::

## Remove a hook

Extend refuses to delete a hook while a pane shows it or a button opens it, and lists where it is used. The hook file is copied to history before it is deleted.

## Check it worked

- The page shows the records in the pane.
- View the page source: the records are in the HTML.
- If the pane is empty, the hook failed to render. A failed hook renders as an empty pane. Check the server log.
- If the pane shows "CodeHook not activated for this install.", the site has no hook with that id. Check **Target** and rebuild.

## Related

- [Code hooks](/reference/code-hooks/)
- [Extend](/reference/extend/)
- [A page is a list of panes](/how-it-works/panes/)
- [The build system](/how-it-works/build-system/)
