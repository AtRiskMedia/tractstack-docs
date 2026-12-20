---
title: Extend
description: What you may write through Extend, where it goes, and within what limits.
type: reference
reader: developer
sources:
  [
    C-EXTEND-14,
    C-EXTEND-15,
    C-EXTEND-16,
    C-EXTEND-17,
    C-EXTEND-18,
    C-EXTEND-19,
    C-EXTEND-20,
    C-EXTEND-21,
    C-EXTEND-22,
    C-EXTEND-23,
    C-EXTEND-26,
    C-EXTEND-27,
    C-RENDER-12,
  ]
needs: single-site install (production single site, dedicated site or developer copy)
checked: 2026-12-20, branch installer
---

**Badge: Single-site only.**

This page lists what **Extend** (StoryKeep > **Extend**, `/storykeep/extend`) lets you write, where each file lives, and the limits on each part.

## Who can use it

| Install mode           | Extend | **Rebuild site** |
| ---------------------- | ------ | ---------------- |
| Developer copy         | Yes    | No               |
| Production single site | Yes    | Yes              |
| Dedicated site         | Yes    | Yes              |
| Multi-site server      | No     | No               |

- On a multi-site server (`ENABLE_MULTI_TENANT=true`), every `/api/v1/extend/*` route answers 403 "Extend is not available on multi-tenant installs". A signed-out caller gets 401 first.
- With `PUBLIC_ENABLE_MULTI_TENANT=true` the **Extend** tab is hidden and `/storykeep/extend` redirects.
- The sandbox at `/sandbox` has no Extend.
- Admins and editors can both use Extend. An editor can write code that runs on the server after a rebuild.

## The panels

| Panel               | Labels on screen                                                                     | What it manages                            |
| ------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------ |
| **Source**          | **Hooks** > **Create hook**; **Routes** > **Create route**; **Files** > **New file** | The site's own code                        |
| **Assets**          | **Upload files**, **Upload folder**, **Expand zip**, **New folder**, **Delete**      | Static files served at `/custom/`          |
| **Edit custom.css** | (opens the editor)                                                                   | The site stylesheet `custom.css`           |
| **Build**           | **Rebuild site**, **History** > **Restore site to this point**                       | Builds and site points                     |
| Editor window       | **File history** > **Restore**                                                       | Earlier versions of one file               |
| Guide               | "Extend with an AI agent": "Building blocks", "Publish and verify", **Copy context** | Text to paste into an outside coding agent |

Badges on a file: `saved`, `live (built)`, `live (dev)`.

## Where you may write

Source files live under the source root `<install>/src/my-tractstack`. If the source root is not in that place, every source route answers 404 "extend source root not available".

| What                            | File                                                                                           | Made by                |
| ------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------- |
| A code hook                     | `src/pages/codehooks/<id>.astro`                                                               | **Create hook**        |
| A collection route              | `src/pages/<route>/[param1].astro`                                                             | **Create route**       |
| The view for a collection route | `src/custom/pages/<Name>.astro` (`<Name>` is the route name in upper camel case, split on `-`) | **Create route**       |
| The header widget               | `src/custom/HeaderWidget.astro`                                                                | Shipped, commented out |
| Site helper functions           | `src/custom/customHelpers.ts`                                                                  | Shipped                |
| Any other site file             | `src/custom/**`                                                                                | **New file**           |
| Static files                    | `config/<tenant>/custom/`, served at `/custom/`                                                | **Assets**             |
| Stylesheet                      | `config/<tenant>/media/css/custom.css`, served at `/media/css/custom.css`                      | **Edit custom.css**    |

## What is refused

- Any path outside the list above.
- `.env*`, `package.json`, `astro.config.mjs`, `src/lib`, `src/components`, `src/layouts`, the package's own hook files, and the build stamp `src/generated/buildStamp.ts`.
- Deleting `src/custom/HeaderWidget.astro` or `src/custom/customHelpers.ts`.
- A hook or route id that is a core id or a platform name (`api`, `media`, `custom`, `codehooks` and others).
- **New file** with a name that already exists.

## Id and name rules

| Item                      | Rule                                            |
| ------------------------- | ----------------------------------------------- |
| Hook id and route name    | `^[a-z][a-z0-9-]{1,62}$`                        |
| Hook id as used in a pane | `^[A-Za-z0-9_-]+$`                              |
| Site id                   | `^[a-z0-9][a-z0-9-]{1,10}[a-z0-9]$`             |
| Asset path segment        | at most 128 characters from `A-Z a-z 0-9 . _ -` |

## Hooks

- **Create hook** writes the file from a scaffold of kind `astro` or `astro+jsx`, and records it in `config/<tenant>/extend.json`.
- The file name becomes the hook id after a rebuild. A new hook cannot be used until then.
- Removing a hook is refused (409, with the list) while a pane shows it or an action `(modal (codehook <id>))` opens it.
- The file is copied to history before it is deleted.

## Collection routes

- **Create route** writes a route file and a view file.
- The route file loads all resources of the category with the same name as the route. It passes `{route, slug, resources}` to the view.
- The route file answers 404 only when there is no slug. A slug with no matching resource still renders the view, unless the view makes it a 404.
- The view must wrap itself in `Layout`, or the page has no header, footer or styles.
- Route pages are not listed in `sitemap.xml` or `llms.txt`.
- A route has one URL segment after its name: `/<route>/<slug>`.
- Removing a route is refused while a menu link, a resource action or a pane action points at `/<route>/`, or while a page uses that slug.

## Header widget

`src/custom/HeaderWidget.astro` renders above the main header on every public page that uses the site layout. It does not render in StoryKeep or the editor. It receives `tenantId` as a prop. It runs on every request.

## Site helper functions

`src/custom/customHelpers.ts` belongs to the site and is never overwritten. The package imports these names from it:

| Name                     | Used for                               | Template default                                                |
| ------------------------ | -------------------------------------- | --------------------------------------------------------------- |
| `getResourceUrl`         | Links from search results to resources | `/<category>/<slug without "<category>-">`                      |
| `getResourceImage`       | Images in search results               | Returns `/static.jpg` and logs "please define getResourceImage" |
| `getResourceDescription` | Text in search results                 | Returns `null`                                                  |
| `initSearch`             | Search set-up                          |                                                                 |
| `resourceFormHideFields` | Fields hidden in the resource form     | `shopifyImage`                                                  |
| `resourceJsonifyFields`  | Fields edited as formatted JSON        | `shopifyData`, `shopifyImage`                                   |
| `RESOURCE_TTL_MS`        | How long resource answers are cached   | 5 minutes                                                       |

## Assets

| Limit        | Value                    |
| ------------ | ------------------------ |
| Folder depth | 12                       |
| Path segment | 128 characters           |
| One upload   | 512 MiB                  |
| Zip expanded | 2 GiB and 20,000 entries |
| Tree listing | 20,000 entries           |

- Allowed file types: images, fonts, `css`, `js`, `json`, `txt`, `md`, `csv`, `pdf`, `wasm`, `data`, `unityweb`, `glb`, `mp3`, `ogg`, `zip`.
- A zip that holds any other type is refused whole.
- Text files you can edit in place: `.js .css .json .txt .md .svg .csv`.
- Files are live as soon as they are uploaded. No rebuild is needed.
- Deleting a file that the site's code names as `/custom/<path>` is refused unless you force it. A folder in use is never deleted.
- On a server built by the installer, nginx serves `/custom/` with `no-cache` and `nosniff`, and with `Content-Security-Policy: sandbox` for `.svg` and `.html` files.
- Under `astro dev`, Astro serves `/custom/`. In a build, Astro's `/custom/` route answers 404, so a site not behind the installer's nginx has no `/custom/` in production.

## custom.css

- Size limit 2 MiB, UTF-8 only.
- A save is refused if the file changed since you opened it. The browser sends the SHA-256 of what it read. A client that sends no hash skips this check.
- A save sets `STYLES_VER` to the current time, so every visitor's browser fetches the new file.
- Saving brand colours in **Branding** also rewrites the eight brand colour variables (`--brand-1` to `--brand-8`) in this file.

## Source files

| Limit                        | Value          |
| ---------------------------- | -------------- |
| One source file              | 2 MiB          |
| Source tree listing          | 20,000 entries |
| Request body for text writes | 3 MiB          |

## File history

- Before any write to a source file, asset or `custom.css`, the current version is copied to `config/<tenant>/extend-history/`. If that copy fails, the write is refused.
- One version is kept per file per build. Several saves within one build keep only the version from before the first of them.
- Slots per file: `EXTEND_FILE_HISTORY_SLOTS`, default 3, minimum 1.
- **Restore** writes the old version at once. A restored source file is live only after a rebuild.

## Build jobs

**Rebuild site** works only on an install under `/home/t8k/sites/<site-id>` with a writable `/home/t8k/state`. Elsewhere the route answers 404 "rebuild unavailable" and the **Build** panel is hidden. It is also hidden under `astro dev`.

| State       | Meaning                                                          |
| ----------- | ---------------------------------------------------------------- |
| `queued`    | Waiting for the build service                                    |
| `building`  | `pnpm build` is running into `releases/<jobId>`                  |
| `swapping`  | The `dist` link is moved to the new release                      |
| `reloading` | The site's Astro server, `tractstack-astro@<site>`, is restarted |
| `succeeded` | The new build is live                                            |
| `failed`    | The build stopped; the live site is unchanged                    |

- One rebuild at a time per install. A second request answers 409 with the running job's id.
- The job view shows the last 200 log lines while building and after a failure.
- A job with no build-service heartbeat for 30 seconds is marked failed, with a reason.
- Job files: `<install>/jobs/`. Trigger file: `/home/t8k/state/build-<jobId>.csv`. Heartbeat: `/home/t8k/log/concierge.heartbeat`.
- The dashboard card **Site Build** shows the running build's time and id.
- A new Tailwind class needs a rebuild and then a page save.

## Site points

- Each successful rebuild keeps a site point. It holds `src/custom/**`, the site's own hook and route files, the assets and `custom.css`.
- A site point does not hold pages, resources, settings or the database.
- Points kept: `EXTEND_SITE_HISTORY_SLOTS`, default 3.
- **Restore site to this point** copies back the files that differ and deletes files the point did not have. The confirmation reads "A rebuild starts immediately after restore." The browser starts that rebuild.

## The agent guide

"Extend with an AI agent" is closed by default. It holds a base context and one context per building block (code hook, collection route, custom header, state in the header, custom files, custom.css, publish and verify), each with **Copy context**. The base context ends with an output contract: complete files headed by their path, then the lines `Rebuild: yes/no`, `New Tailwind classes: yes/no` and `custom.css changed: yes/no`.

Tract Stack does not call an agent. You paste the reply by hand. Nothing checks that a reply meets the contract.

## Known faults

| Fault                                                                                                                                                                          | Ledger      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| A build that compiles but fails when it runs still goes live. The only check before the swap is that `server/entry.mjs` exists. The way back is a site restore.                | C-EXTEND-21 |
| A failed restart of the site's Astro server is logged as a warning and the job still moves on.                                                                                 | C-EXTEND-21 |
| The template `getResourceUrl` drops the `<category>-` prefix from a slug, while the agent guide tells a route view to match the full slug. With prefixed slugs these disagree. | C-EXTEND-15 |

## Related

- [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/)
- [Work with an outside AI agent](/guides/extend/work-with-an-ai-agent/)
- [Code hooks](/reference/code-hooks/)
- [Limits](/reference/limits/)
- [The build system](/how-it-works/build-system/)
