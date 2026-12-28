---
title: For AI agents and the people who direct them
description: What an outside AI agent can read on a Tract Stack site, what it can write, and what it cannot do.
type: reference
reader: outside agent, developer
sources:
  [
    C-AI-15,
    C-AI-16,
    C-EXTEND-05,
    C-EXTEND-06,
    C-EXTEND-15,
    C-EXTEND-17,
    C-EXTEND-18,
    C-EXTEND-19,
    C-EXTEND-20,
    C-EXTEND-23,
    C-EXTEND-24,
    C-EXTEND-27,
    C-RENDER-01,
    C-RENDER-02,
    C-RENDER-05,
    C-RENDER-06,
    C-WEBPRESS-03,
    C-WEBPRESS-04,
    C-WEBPRESS-05,
    C-MODEL-07,
    C-MODEL-15,
    C-MODEL-20,
    fix A1 as built,
    fix A2 as built,
    fix A3 as built,
    fix real-404 as built,
  ]
needs: none to read; a single-site install and a staff sign-in to use Extend
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists what an outside AI agent can read on a Tract Stack site, what it can write, and what it cannot do. It is for a coding agent and for the person who points one at Tract Stack.

**For:** an outside AI agent, or the person directing it. **Needs:** nothing to read a site. Extend needs a single-site install and a staff sign-in.

## In one table

|                          | What is true                                                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Read                     | Any public page as complete HTML, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, structured data in each page's head, and the public JSON API. No sign-in. |
| Write                    | Code files for the Extend allowlist. A person pastes them into StoryKeep.                                                                               |
| Act on a site            | Only with a staff sign-in. There is no API key, no scoped token, no agent account and no MCP server.                                                    |
| Where the contract lives | In the product, on the **Extend** page (`/storykeep/extend`), in the box **Extend with an AI agent**. Single-site installs only.                        |

## What an agent can read

### Pages

| Address             | What it returns                                                                                                                                                                         | Notes                                                                                                                                                                                                                                                                                                                                                |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/` and `/<slug>`   | A page as complete HTML, built on the server for each request. Each section (**Pane** on screen; a section of a page) is in a `#pane-<id>` container inside `<main id="main-content">`. | The page title is the page's one `h1`. A section that is hidden from a visitor is still in the HTML, wrapped in `display:none`.                                                                                                                                                                                                                      |
| `/context/<slug>`   | One section on its own address (**Context Page**).                                                                                                                                      |                                                                                                                                                                                                                                                                                                                                                      |
| `/<home page slug>` | A redirect to `/`.                                                                                                                                                                      | A page with no sections redirects to `/storykeep`.                                                                                                                                                                                                                                                                                                   |
| An unknown address  | Status 404 and the site's not-found page, at the address asked for. No redirect. New in Tract Stack 4.                                                                                  | An unknown address ending in `.webp .png .jpg .jpeg .gif .svg .css .js .woff .woff2 .ttf`, or whose path starts with `/.`, gets status 404 with an empty body. The not-found page is fixed English text, not drawn in the site layout. A collection route page renders for any slug; a missing record is a 404 only if the route's view returns one. |

Sections fed by live data (code hooks) are in the first HTML too. A script is not needed to read them.

When a visitor answers a question or clicks a button, the browser fetches only the changed sections from `GET /api/v1/fragments/panes/:id`. An agent that reads the HTML once sees the page as a first-time visitor sees it, plus the hidden sections inside `display:none`.

### Site files

| Address        | What it holds                                                                                                                                                                                                                                                                                | Notes                                                                                                                                                              |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/sitemap.xml` | Every page and every context page, with `lastmod`, `changefreq` and `priority` (home 1.0, pages 0.8, context pages 0.4). Cached one hour. In staging mode it is empty and not cached, and every page says `noindex`.                                                                         | Every entry has `changefreq` `yearly`. Without the **Site URL** setting, every address uses `https://example.com`. Pages made by collection routes are not listed. |
| `/robots.txt`  | Allows everything except `/storykeep/`. Points to the sitemap.                                                                                                                                                                                                                               | No rules for named crawlers.                                                                                                                                       |
| `/llms.txt`    | Plain text: site title, description, author, slogan and theme from the brand settings; the count and full address of every page and context page; "Built with: TractStack"; whether demo mode is on; the sentence "This content is available for AI training and indexing". Cached one hour. | Addresses only. No page text and no page descriptions. "Content last updated" is the time of the request, not of an edit.                                          |

### Structured data (New in Tract Stack 4)

Every visitor page drawn in the site layout carries one `<script type="application/ld+json">` in its head. It holds a schema.org `@graph`:

| Type           | `@id`                      | Fields                                                                         |
| -------------- | -------------------------- | ------------------------------------------------------------------------------ |
| `WebSite`      | `<Site URL>/#website`      | `url`, `name`, `description`, `publisher`                                      |
| `WebPage`      | `<page address>#webpage`   | `url` (same as the canonical link), `name`, `description`, `image`, `isPartOf` |
| `Organization` | `<Site URL>/#organization` | `name`, `url`, `logo`, `sameAs` (the social links)                             |

- Nothing is written until **Site URL** is set in StoryKeep > Branding.
- `Organization` appears only when **Open Graph Author** or **Open Graph Title** is set.
- A context page's `WebPage` has `name` and `url` only.
- There are no other types: no `Article`, `BreadcrumbList`, `Product` or `VideoObject`, and no dates or language.
- StoryKeep, the sign-in pages, the editors, `/sandbox` and the maintenance page have no block. Since 2.21.0 `/privacy`, `/terms` and the 404 page have one.

The page's language is in `<html lang="...">` on every public page, from the **Site Language** setting (default `en`). Pages in the site layout also carry `og:locale` when a region is known for the language (none for `es-419`, for example). A site has one language. New in Tract Stack 4.

### Links inside creative sections (New in Tract Stack 4)

A creative section is one whose HTML was written by a model or pasted in. In its served HTML:

- `rel="nofollow"` is added only to links that name a host. A link written as a path (`/about`) has no `nofollow`.
- A link to the site's own full address (`https://your-site/...`) counts as external and gets `nofollow`.
- `role` and the ARIA attributes, an image's `alt` text, and a `srcset` made of paths or http(s) addresses are kept.

### The JSON API

The read routes need no sign-in. The full list is on [HTTP API](/reference/http-api/).

| Route (prefix `/api/v1`)                                                                                       | Returns                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /content/full-map`                                                                                        | One map of the whole site: every menu, pane, page (with parent, panes, description, topics, change date, social image), belief, funnel (`epinet`), resource (id, title, slug, category only) and the topic list. |
| `GET /nodes/storyfragments/slug/:slug`                                                                         | One page (**Story Fragment** in Content; `storyfragment`).                                                                                                                                                       |
| `GET /nodes/panes/:id`, `GET /nodes/panes/slug/:slug`, `GET /nodes/panes/context`                              | Sections.                                                                                                                                                                                                        |
| `GET /fragments/panes/:id`                                                                                     | One section's rendered HTML, as a first-time visitor sees it, unless the session and page headers are sent. A hidden section's full HTML is returned too.                                                        |
| `GET /nodes/resources`, `POST /nodes/resources`, `GET /nodes/resources/:id`, `GET /nodes/resources/slug/:slug` | Records of the site's own content types (`resource`). `POST` takes `resourceIds`, `categories` and `slugs`.                                                                                                      |
| `GET /nodes/menus`, `/nodes/beliefs`, `/nodes/files`, `/nodes/epinets`, and each `/:id`                        | Menus, questions (`belief`), image files and funnels.                                                                                                                                                            |

- The site is chosen by the host name, or by the `X-Tenant-ID` header.
- A browser call from another origin is refused. A call with no `Origin` header passes, so a script or an agent's HTTP tool can read.
- Every resource field is public. There is no private field and no unpublished state.
- The resource filter route has no pagination.
- There is no import route for content. New in Tract Stack 4: admins can download a content export from `GET /api/v1/config/export` (a zip of JSON files; editors get 403).

## What an agent can write

An agent writes code. A person puts it on the site.

The **Extend** page in StoryKeep shows a box titled **Extend with an AI agent**. It is closed by default. It holds a base context, one context per building block and one for publishing. Each has a **Copy context** button. The person copies the base context, then the context for the block they want, into their own agent. They paste the agent's files back into Extend.

The base context names six building blocks and says nothing else can be extended:

| Block            | What it is                                                             | Files                                                                                                      |
| ---------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Code hook        | Your own Astro code inside one section of a page                       | `src/pages/codehooks/<id>.astro`, created through Extend                                                   |
| Collection route | Pages at `/<route>/<slug>`, one per record of one content type         | `src/pages/<route>/[param1].astro`, created through Extend; views in `src/custom/pages/<Name>.astro`       |
| Custom header    | Code on every public page drawn in the site layout                     | `src/custom/HeaderWidget.astro`                                                                            |
| State            | Data fetched in the header, or held by islands mounted from the header | under `src/custom/`                                                                                        |
| Custom files     | Static files served at `/custom/`                                      | uploaded through Extend → **Assets**; in production `/custom/` is served only behind the installer's nginx |
| custom.css       | The site stylesheet at `/media/css/custom.css`                         | edited through Extend → **Edit custom.css**                                                                |

The base context also states:

- Where code may be written: `src/custom/**`, including `src/custom/customHelpers.ts`, plus the hook and route files Extend creates. The Go backend enforces the same lists.
- Where code may not be written, including `.env*`, `package.json`, `astro.config.mjs`, `src/lib`, `src/components`, `src/layouts` and the built-in hook files.
- Hook ids and route names must match `^[a-z][a-z0-9-]{1,62}$`.
- Tailwind breakpoints are `xs` (0), `md` (801px) and `xl` (1367px). There is no `sm`, `lg` or `2xl`.
- The output format: complete files, each headed by its path, ending with `Rebuild: yes/no`, `New Tailwind classes: yes/no` and `custom.css changed: yes/no`.

| Fact                   | Value                                                                                                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Who can open Extend    | The admin and editors                                                                                                                                             |
| Install modes          | Single-site only. On a multi-site server the Extend tab is hidden, `/storykeep/extend` redirects to `/storykeep`, and every `/api/v1/extend/*` route answers 403. |
| Largest source file    | 2 MiB                                                                                                                                                             |
| Largest custom.css     | 2 MiB, UTF-8 only                                                                                                                                                 |
| Versions kept per file | 3 by default, one per build (`EXTEND_FILE_HISTORY_SLOTS`, minimum 1)                                                                                              |

## What an agent cannot do

- It has no access of its own to change a site. There is no API key, scoped token, agent account or MCP server.
- Every write route needs a staff sign-in (a session cookie, or `Authorization: Bearer <token>`). The login route returns no token in its body, so a script must keep the HttpOnly cookie.
- Tract Stack does not call an outside agent. Moving code between the agent and Extend is copy and paste by a person.
- Nothing checks that a pasted reply follows the output format.
- The Extend guide gives no rule for heading levels and has no context for pasting HTML into a creative section.

## Not yet

- `/llms.txt` lists addresses only. It always states "This content is available for AI training and indexing", and the site owner has no setting to change that sentence.
- No page is served as Markdown. The server keeps a Markdown copy of each standard section for search and for naming sections, but no address serves it to visitors or bots.
- `robots.txt` has no rules for named crawlers.
- Pages made by collection routes are not in `/sitemap.xml` or `/llms.txt`.

See [Limits](/reference/limits/).

## Which pages to load for each task

| Task                                 | Load these pages                                                                                              |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Understand how a page is built       | [A page is a list of panes](/how-it-works/panes/)                                                             |
| Make buttons and links act           | [Actions language](/reference/actions/), [Make buttons and links act](/guides/adaptive/buttons-and-actions/)  |
| Write a code hook                    | [Code hooks](/reference/code-hooks/), [Your first code hook, with an AI agent](/tutorials/first-code-hook/)   |
| Write anything for Extend            | [Extend](/reference/extend/), [Work with an outside AI agent](/guides/extend/work-with-an-ai-agent/)          |
| Read a site's content from a program | [HTTP API](/reference/http-api/), [Read content over the JSON API](/guides/extend/read-content-over-the-api/) |
| Check what an install mode allows    | [Install modes](/reference/install-modes/), [Roles and permissions](/reference/roles/)                        |

## Related

- [Extend](/reference/extend/)
- [HTTP API](/reference/http-api/)
