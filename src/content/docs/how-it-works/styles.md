---
title: How the stylesheet is built
description: Where does the CSS on a Tract Stack site come from, and when does it change?
type: explanation
reader: developer
sources:
  [
    C-RENDER-10,
    C-RENDER-11,
    C-RENDER-12,
    C-WEBPRESS-09,
    C-WEBPRESS-10,
    C-EDITOR-09,
    C-EDITOR-10,
    C-EXTEND-19,
    C-EXTEND-21,
    C-OPS-21,
    C-MODEL-03,
    "RENDER For the docs",
    "templates/src/layouts/Layout.astro:68-80 (StoryKeep stylesheet)",
  ]
needs: nothing; applies to every install mode. Editing custom.css in Extend is single-site only.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** developers. **Needs:** nothing.

## The idea

You never write a class name in the editor. You pick style settings from a fixed list, per screen size, and the editor stores the matching classes in each pane (a section of a page). When a save stores a pane, the site rebuilds its visitor stylesheet from the classes that the stored panes use. So the stylesheet holds the classes the site uses, plus a short list the templates need.

Creative panes (free-form HTML) are the exception. Each one carries its own compiled CSS.

## How it works: one save

1. You change a style on a standard pane and click **Save**.
2. The save stores the pane. Its classes are stored with it.
3. The save reaches its styles stage. The site asks the backend for every class in every stored pane, plus the class whitelist.
4. Tailwind compiles a stylesheet that keeps exactly those classes. Its base styles are always included.
5. The backend writes the new stylesheet to the site's media folder and records a new style version: the current time.
6. Every page links the stylesheet with that version in its address. Browsers see a new address and fetch the new file.

A save that changes only page settings, and stores no pane, does not rebuild the stylesheet.

## The whitelist

Some classes are used only in the site's templates, not in any pane. The whitelist keeps them in the stylesheet. It is made by scanning the built site and the backend's templates. The installer makes it, and every build makes it again.

## Creative panes

When you make or change a creative pane, the editor compiles Tailwind for that pane's HTML alone, plus any CSS you pasted. It renames every class to a hashed name that starts with `t8k-`. The compiled CSS is stored with the pane and sent inline with it. So a creative pane does not depend on the site stylesheet, and its classes cannot clash with the site's.

## Brand colours and fonts

Your brand colours are eight CSS variables, `--brand-1` to `--brand-8`, in the site's `custom.css`. Saving brand colours in **Branding** rewrites those eight values, and the colours apply across the site through them.

The fonts are Inter until you choose others in **Branding > Fonts** (new in 2.19.0). A choice is written to its own stylesheet, `media/css/fonts.css`, loaded after `custom.css`, so `custom.css` is not touched. All fonts are served from your own site, not from a font service.

## Three screen sizes

The editor's mobile, tablet and desktop views match three breakpoints:

| Name           | Starts at |
| -------------- | --------- |
| `xs` (mobile)  | 0 px      |
| `md` (tablet)  | 801 px    |
| `xl` (desktop) | 1367 px   |

## Two stylesheets, two pipelines

- **StoryKeep and the sign-in pages** use `storykeep.css`. It ships with the package and is copied into the site. Saving a page never changes it.
- **Visitor pages** use `frontend.css`, rebuilt on each save that stores a pane, as above. They also load `custom.css`.

On a single-site install, you can edit `custom.css` in **Extend**. That edit is live when saved. A new class used in code you write in Extend needs a site rebuild, then a page save, before it reaches the stylesheet.

## What follows from this

- The visitor stylesheet holds only the classes in use, plus the whitelist and Tailwind's base styles.
- A style change is live on the next page load. There is no build step for content.
- A creative pane's CSS changes only when that pane changes.

## Limits of this design

- The stylesheet is not minified.
- In CSS pasted into a creative pane, only class selectors are renamed. An element selector such as `h1 { }` stays global and can restyle the rest of the page.
- In creative panes, `vw` and `vh` units are converted only in the editor's preview, not in the CSS visitors get.
- The whitelist is written only to the shared `config/default/` folder, never per site. If the whitelist file is missing, the rebuild skips it, and template-only classes drop out of the next stylesheet.
- The reduced-motion rule in `custom.css` has no selector, so it does nothing. Smooth scrolling applies to every visitor.
- Fonts are not preloaded.
- The icon stylesheet (Bootstrap Icons) loads from `cdn.jsdelivr.net` on every page.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Rebuild: Astro `POST /api/tailwind` asks Go `POST /api/v1/tailwind/classes` for the classes stored in each pane's `parentCss`, `elementCss` and `gridCss`, then posts the result to `POST /api/v1/tailwind/update`. Save stage `PROCESSING_STYLES`.
- Files: `config/<tenant>/media/css/frontend.css`, `config/<tenant>/media/css/custom.css`, whitelist `config/default/tailwindWhitelist.json` (made by `extractTailwindWhitelist.py`).
- Version: brand key `STYLES_VER`; pages link `/media/css/frontend.css?v=<STYLES_VER>` and `/media/css/custom.css?v=<STYLES_VER>`. Before a site is set up, both come from `/styles/`.
- StoryKeep: `/media/css/storykeep.css` (copied from the package's `templates/css/storykeep.css`), chosen in `templates/src/layouts/Layout.astro`.
- Creative panes: Astro `POST /api/css` (10 MB limit), class prefix `t8k-`, editor snapshots at `xs`, `md` 801 px, `xl` 1367 px.
- Breakpoints: `tailwind.config.cjs`. Editor style settings: 152 keys in the class table (`utils/compositor/tailwindClasses.ts`), 112 of them offered, in 32 panels. A value is offered only when it is a real Tailwind class that the editor's prebuilt stylesheet (`storykeep.css`) holds for phones, tablet and desktop; a test fails otherwise. One function, `classNameFor`, turns a key and a value into a class for the editor, the save, the parser and the design library. No key is removed from the table, because a stored pane's class string is rebuilt from its keys and values at every save.
  :::

## Related

- [Write and style text](/guides/pages/write-and-style/)
- [Edit CSS, upload files, add a header widget](/guides/extend/css-assets-header/)
- [Files and folders](/reference/files-and-folders/)
- [The caches](/how-it-works/caches/)
