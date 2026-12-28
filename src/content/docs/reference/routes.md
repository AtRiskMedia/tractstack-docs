---
title: Routes
description: Which addresses a Tract Stack site answers, and what each one serves.
type: reference
reader: developer, operator
sources:
  [
    C-RENDER-01,
    C-RENDER-08,
    C-MODEL-07,
    C-WEBPRESS-03,
    C-WEBPRESS-04,
    C-AI-15,
    C-EXTEND-15,
    C-EXTEND-18,
    C-OPS-14,
    C-OPS-16,
    C-TENANCY-05,
    C-TENANCY-13,
    C-STORYKEEP-01,
    RENDER FTD,
    STORYKEEP FTD,
    WEBPRESS FTD,
    EDITOR FTD,
    SESSION FTD "Pages",
    MODEL FTD "Slug rules",
    COMMERCE FTD,
    VIDEO FTD,
    fix real-404 as built,
    fix A1 as built,
    fix A4 as built,
    fix A5 as built,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the addresses a site answers in a browser. The JSON routes of the backend are on [HTTP API](/reference/http-api/).

## Visitor pages

| Address              | Serves                                                                                                                                                                                                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                  | The home page (the page whose slug is the **Home Page** setting, `HOME_SLUG`).                                                                                                                                                                                                                                                             |
| `/<slug>`            | A page.                                                                                                                                                                                                                                                                                                                                    |
| `/context/<slug>`    | A context page: one pane with its own address. It has **Close** and **Home** buttons.                                                                                                                                                                                                                                                      |
| `/cart`              | The cart and checkout.                                                                                                                                                                                                                                                                                                                     |
| `/cart/reset`        | Clears the cart.                                                                                                                                                                                                                                                                                                                           |
| `/privacy`           | Privacy page. Fixed text.                                                                                                                                                                                                                                                                                                                  |
| `/terms`             | Terms page. Fixed text.                                                                                                                                                                                                                                                                                                                    |
| `/storykeep/profile` | The visitor's own profile, titled "You and this site".                                                                                                                                                                                                                                                                                     |
| `/maint?from=<path>` | Shown when the backend cannot be reached. Title "Service Temporarily Unavailable". It checks every 30 seconds and sends the visitor back when the backend answers. A page that fails its first health check is sent with `from=/`, so the visitor comes back to the home page, not the page asked for. It stops after 240 tries (2 hours). |
| `/sandbox`           | Makes a draft from a visitor's own website or channel, with no account. `?from=` fills in the address; `?edit=<page>` opens a page of their draft. Single-site installs with the sandbox secrets set only. See [The sandbox](/guides/operate/sandbox/).                                                                                    |
| `/<route>/<slug>`    | A page in a family of pages made in Extend from one content type (collection route). Single-site installs only.                                                                                                                                                                                                                            |

Every visitor page is complete server-rendered HTML.

### What a missing page answers

**New in 4.** An address with no page behind it answers with HTTP status 404 and the not-found page, at the address that was asked for. It is not redirected, unless it is the old slug of a renamed page.

| Request                                                                                                                  | Answer                                                                             |
| ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| An unknown `/<slug>`, at any depth                                                                                       | 404 with the not-found page                                                        |
| An unknown `/context/<slug>`, or one whose pane is not a context pane                                                    | 404 with the not-found page                                                        |
| `/404`                                                                                                                   | 404 with the not-found page                                                        |
| An address under `images/`, `media/` or `custom/` with no file ending                                                    | 404 with the not-found page                                                        |
| `/` when the site has no home page                                                                                       | 404 with the not-found page                                                        |
| An unknown `/<slug>` that is the old slug of a renamed page                                                              | 301 to the page's current slug (see below)                                         |
| `/edit` or `/context/edit` (the editor with no slug)                                                                     | 404 with an empty body                                                             |
| A missing address ending in `.webp`, `.png`, `.jpg`, `.jpeg`, `.gif`, `.svg`, `.css`, `.js`, `.woff`, `.woff2` or `.ttf` | 404 with an empty body                                                             |
| A missing address whose path starts with `/.`                                                                            | 404 with an empty body                                                             |
| A missing file under `/media/` or `/custom/` on an installer-built host                                                  | nginx's own 404                                                                    |
| An unknown slug on a collection route                                                                                    | Decided by that route's own file. It does not answer 404 unless the file makes it. |
| Any page while the backend cannot be reached                                                                             | Redirect to `/maint`                                                               |
| A page while the backend answers 5xx                                                                                     | The same status, with an empty body                                                |

The not-found page is `src/pages/404.astro`. It is titled "404 - Page Not Found", with the heading "404 - Page Not Found", the line "The page could not be found." and a link **Go to Home** to `/`. Its `<html lang>` is the **Site Language** setting. Since 2.21.0 it uses the site layout, with its header, footer, fonts and structured data, and no menu. Its text is fixed English. The file is copied into the site on every build, so edits to it are overwritten.

### Redirects the site makes

| Request                                                  | Goes to                       |
| -------------------------------------------------------- | ----------------------------- |
| The home page asked for by its own slug (`/<home slug>`) | `/`                           |
| A page with no panes                                     | `/storykeep`                  |
| Any page on a site not yet set up                        | `/storykeep/init`             |
| The old slug of a renamed page                           | `/<current slug>`, status 301 |

### Redirects for moved pages

**New in 4.** When a page's slug is changed and saved, the old address answers 301 to the new one. Renaming again points every older address at the newest slug, so there is always one hop. Renaming back to an old slug removes that slug's redirect. A redirect is used only when no page has the address.

| Limit                                                          | What happens                                                           |
| -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Both sides are page slugs (lowercase letters, digits, hyphens) | Redirects to other sites are not made. The target must be a live page. |
| The query string                                               | Not carried over.                                                      |
| A deleted page                                                 | Redirects aimed at it lead to the not-found page.                      |

:::note
Admins and editors list, add and remove redirects in StoryKeep > **Content**, sub-tab **Redirects**: fields **Old path** and **Target page**, button **Add Redirect**, and a trash button on each row. Scripts can also use the backend routes under `/api/v1/admin/redirects`. See [HTTP API](/reference/http-api/).
:::

## Generated files

| Address        | Serves                                                                                                                                                                                                                                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/sitemap.xml` | The site's pages and context pages. Cached for 1 hour. In staging mode it is empty and not cached. Collection route pages are not listed. Until **Site URL** is set, every address in it starts with `https://example.com`.                                                                                     |
| `/robots.txt`  | Crawler rules.                                                                                                                                                                                                                                                                                                  |
| `/llms.txt`    | Plain text for AI systems: the site's title, description and slogan, and the address of every page and context page. Cached for 1 hour.                                                                                                                                                                         |
| `/rss.xml`     | **New in 4.** An RSS 2.0 feed of the pages that have a **Page Description**, newest change first, at most 50. `?topic=a,b` keeps pages with any of those topics (up to 20). Cached for 1 hour. Answers 404 until **Site URL** is set, and 503 when the backend does not answer. Every visitor page links to it. |

:::note[Not yet]
`/llms.txt` lists addresses only, with no page content. It always states that the content is available for AI training, and there is no setting to change that. The RSS feed dates each page by its last change, so an edit moves a page to the top. It carries no full content or images, and lists no context pages or resources. There is no Atom or JSON feed.
:::

## Files

| Address                                                    | Serves                                                                                                                             |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `/media/...`                                               | Uploaded images, brand files, the stylesheets `/media/css/frontend.css` and `/media/css/custom.css`, and fonts in `/media/fonts/`. |
| `/custom/...`                                              | Files uploaded in Extend.                                                                                                          |
| `/client/htmx.min.js`, `/client/app.js`, `/client/view.js` | The scripts every public page loads.                                                                                               |

On an installer-built host, nginx serves `/media/` and `/custom/` itself: `/media/` with a 30-day cache, `/custom/` checked again on every request. Under `astro dev`, the Astro site serves them.

## Code hooks

| Address                                      | Serves                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `/codehooks/<id>?paneId=<id>&options=<json>` | The HTML of one code hook. A page fetches this from its own server and puts it in the page. |

An id with no hook file answers "CodeHook not activated for this install." See [Code hooks](/reference/code-hooks/).

## StoryKeep

All StoryKeep pages need a staff sign-in, except the sign-in pages themselves.

| Address                  | Tab or page                                                                                 | Who sees it                                              |
| ------------------------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `/storykeep`             | **Analytics** (the dashboard)                                                               | Admins and editors                                       |
| `/storykeep/pages`       | **Content**                                                                                 | Admins and editors                                       |
| `/storykeep/start`       | The start screen: a draft from what you have. Open before the site is set up. New in 2.19.0 | Admins and editors; admins only until the site is set up |
| `/storykeep/manage`      | Sends you to `/storykeep/pages` since 2.19.0                                                | Admins and editors                                       |
| `/storykeep/branding`    | **Branding**                                                                                | Admins and editors                                       |
| `/storykeep/advanced`    | **Advanced**                                                                                | Admins. Editors are sent to `/storykeep`.                |
| `/storykeep/extend`      | **Extend**                                                                                  | Admins and editors, single-site installs only            |
| `/storykeep/shopify`     | **Shopify**                                                                                 | When Store is on                                         |
| `/storykeep/bookings`    | **Bookings**                                                                                | When Bookings is on                                      |
| `/storykeep/transcripts` | **Transcripts**                                                                             | When Video is on                                         |
| `/storykeep/youtube`     | **YouTube**                                                                                 | When YouTube is on                                       |
| `/storykeep/account`     | **Account**                                                                                 | Any signed-in staff member                               |
| `/storykeep/init`        | **Install Tract Stack** form                                                                | A site not yet set up, single-site installs only         |
| `/storykeep/login`       | Sign in                                                                                     | Anyone                                                   |
| `/storykeep/logout`      | Sign out                                                                                    | Anyone                                                   |
| `/storykeep/forgot`      | Forgotten password                                                                          | Anyone                                                   |
| `/storykeep/reset`       | Password reset                                                                              | Anyone with a reset link                                 |

## Page editor

| Address                | Opens                             |
| ---------------------- | --------------------------------- |
| `/<slug>/edit`         | The editor on a page.             |
| `/create/edit`         | The editor on a new page.         |
| `/context/<slug>/edit` | The editor on a context page.     |
| `/context/create/edit` | The editor on a new context page. |

Add `?menu` or `?seo` to open the page's menu or **Page SEO** panel.

## Backend addresses outside the site

These are served by the Go backend on its own port, not by the Astro site.

| Address                            | Serves                                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| `https://<domain>:<goPort>/health` | `{"status":"alive"}`. `GET` only.                                                     |
| `https://<domain>:<goPort>/sysop`  | The SysOp dashboard. Its files load without sign-in. Its data needs an admin sign-in. |

On production the backend speaks HTTPS only, so `http://localhost:<port>/health` does not answer.

## Reserved slugs

The page editor refuses these slugs (the backend does not check them):

`api`, `privacy`, `terms`, `collections`, `create`, `edit`, `concierge`, `context`, `products`, `storykeep`, `cart`, `404`, `transcribe`, `sitemap`, `sandbox`, `robots`, `llm`, `custom`, `media`, `codehooks`.

A page slug has lowercase letters and digits in groups joined by single hyphens (`^[a-z0-9]+(?:-[a-z0-9]+)*$`). See [Limits](/reference/limits/) for lengths.

## Related

- [HTTP API](/reference/http-api/)
- [Code hooks](/reference/code-hooks/)
- [StoryKeep screens](/reference/storykeep-screens/)
- [Create a page and set its address](/guides/pages/create-a-page/)
- [Make a context page](/guides/pages/context-pages/)
