---
title: What changed in Tract Stack 4
description: What is new in Tract Stack 4, what changed, and where the old docs pages went.
type: reference
reader: all readers
sources:
  [
    fix A1,
    fix A2,
    fix A3,
    fix real-404,
    fix A4,
    fix A5,
    astro-tractstack CHANGELOG 2.13.0,
    DECISIONS,
  ]
needs: astro-tractstack 2.13.0 with the matching tractstack-go
checked: 2026-12-13, branch four
---

This page lists what Tract Stack 4 adds and changes, and where each old docs page went.

Tract Stack 4 ships as `astro-tractstack` 2.13.0 with the matching `tractstack-go`. The package and repository names do not change.

:::note[Status]
Each change below has been built and checked by tests. None has yet been run on a live site.
:::

## New

| Change                    | What you see                                                                                                                                                                                                                                                                                                                        | Where it is set                                                                                                                                                                                                                                                                   | Limits                                                                                                                                                                                                                                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Structured data           | Every visitor page that uses the site layout (`/`, `/<slug>`, `/context/<slug>`, `/cart`, `/cart/reset`, and your own pages that use `Layout.astro`) has one `<script type="application/ld+json">` block with `WebSite`, `WebPage` and, when named, `Organization`                                                                  | Branding: **Site URL**, **Open Graph Title**, **Open Graph Author**, **Open Graph Description**, **Open Graph Logo** or **Logo**, social links. Per page: **Page Title**, **Page Description**, **Social Share Image**                                                            | Nothing is written until **Site URL** is set. No `Organization` until **Open Graph Author** or **Open Graph Title** is set. No other types, no dates, no language. Not on StoryKeep, the editors, `/sandbox`, `/privacy`, `/terms`, the maintenance page or the 404 page                                                   |
| Site language             | Every public page has `<html lang="...">` from the setting. Pages that use the site layout also get `og:locale` (`en` gives `en_US`, `fr-CA` gives `fr_CA`)                                                                                                                                                                         | Branding > Site Configuration > **Site Language** (`SITE_LANG`). Default `en`. Editors and admins                                                                                                                                                                                 | One language per site. No translation, no per-language addresses, no `hreflang`. Fixed text in the package (privacy, terms, 404, maintenance pages, StoryKeep) stays English. Search stemming stays English. Emails stay `lang="en"`. Letter case matters: write `en-US`, not `en-us`                                      |
| RSS feed                  | `/rss.xml` lists the pages that have a **Page Description**, newest change first, at most 50, with title, address, description, topics and date of last change. `/rss.xml?topic=a,b` keeps pages with any of those topics (up to 20). Every visitor page links to the feed with `<link rel="alternate" type="application/rss+xml">` | Branding: **Site URL** turns it on. Channel title from **Open Graph Title**, else **Open Graph Author**, else the site's host. Language from **Site Language**                                                                                                                    | No feed (404) and no link until **Site URL** is set. A page's date is its last change, so editing a page moves it to the top. No full content, images or enclosures. Context pages and resources are not listed. No Atom or JSON Feed. Answers are cached one hour. If the backend does not answer, `/rss.xml` answers 503 |
| Redirects for moved pages | When a page's slug is changed and saved, the old address answers 301 to the new one. Moving a page again points every older address at the newest one, and moving it back to an old slug drops that slug's redirect, so there is one hop                                                                                            | Automatic on save. Admins and editors can also list, add and remove redirects in StoryKeep > Manage Content, sub-tab **Redirects** (**Old path**, **Target page**, **Add Redirect**), or through `GET`, `POST /api/v1/admin/redirects` and `DELETE /api/v1/admin/redirects/:slug` | A redirect is used only when no page has the address. The target must be a live page. No redirects to other sites. The query string is not carried over. Deleting a page leaves redirects aimed at it, which then lead to the not-found page. Needs the matching `tractstack-go`                                           |
| Content export            | StoryKeep > Advanced, section **Content Export**, button **Download** gives `content-export.zip`: `content/` holds the pages, panes, pane text, menus, resources, beliefs, epinets, file records and redirects as JSON arrays; `settings/` holds `brand.json`, `knownResources.json` and `designLibrary.json`                       | Admins only. Route `GET /api/v1/config/export` (editors get 403)                                                                                                                                                                                                                  | Media files, `env.json` and keys, staff accounts, leads, visitors, sessions, analytics, sales, bookings and transcripts are not included. There is no import: it is a record, not a restore                                                                                                                                |

## Changed

| Change                                                       | Before                                                                                                                               | Now                                                                                                                                                                                                                                                                                                               | Limits                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unknown pages answer 404                                     | An unknown address was redirected to `/404`, then to the home page, which answered 200                                               | The not-found page answers with status 404, in one response, at the address that was asked for. It is titled "404 - Page Not Found", with the line "The page could not be found." and a link **Go to Home**. The same page shows for an unknown context page, for `/404` itself, and for a site with no home page | A missing image, stylesheet, script or font gets an empty 404. The page has no site layout, menu or brand colours, and its text is fixed English. Edits to the site's own `404.astro` are overwritten on every build. When the backend cannot be reached, visitors still go to `/maint`                                                                                              |
| Creative (HTML) sections keep accessibility and image markup | `role` and `aria-*` were removed; `alt` with a colon or ampersand was removed; `srcset` was removed; every link got `rel="nofollow"` | `role` and the ARIA attributes are kept. `alt` is kept as written. `srcset` is kept when every address in it is a path or an http(s) address. `rel="nofollow"` goes only on links that name a host                                                                                                                | Script, style and iframe tags, `on*` attributes, `javascript:` addresses and hand-written `hx-*` attributes are still removed. `sizes`, `loading`, `tabindex` and `id` are not kept. A link written with the site's own full address counts as external; write internal links as paths. A section made before 2.13.0 must be made again from its HTML to get its `role` and `aria-*` |

`SITE_LANG`, the creative-section attributes and redirects need the matching `tractstack-go`. With an older backend, every page stays `en`, the attributes are not served, and a moved page shows the not-found page.

The full list of changes is in `CHANGELOG.md` in the `astro-tractstack` repository: https://github.com/AtRiskMedia/astro-tractstack

## Names

| Item            | Name                                            |
| --------------- | ----------------------------------------------- |
| The product     | Tract Stack 4 (two words)                       |
| The back office | StoryKeep (one word)                            |
| The packages    | `astro-tractstack`, `tractstack-go` (unchanged) |

## Where the old docs pages went

| Old page                                 | Now                                                                                                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index`                                  | [Tract Stack docs](/)                                                                                                                                                        |
| `getting-started/what-is-tractstack`     | [What is Tract Stack](/start/what-is-tract-stack/)                                                                                                                           |
| `getting-started/core-concepts-overview` | [What is Tract Stack](/start/what-is-tract-stack/), [A page is a list of panes](/how-it-works/panes/)                                                                        |
| `getting-started/quick-start`            | [Install a development copy](/tutorials/install-dev-copy/), [Choose your path](/start/choose-your-path/)                                                                     |
| `getting-started/license-pricing`        | [Licence](/reference/licence/)                                                                                                                                               |
| `installation/prerequisites`             | [Install a production site](/guides/operate/install-production/), [Commands and scripts](/reference/commands/)                                                               |
| `installation/development-setup`         | [Install a development copy](/tutorials/install-dev-copy/)                                                                                                                   |
| `installation/production-deployment`     | [Install a production site](/guides/operate/install-production/)                                                                                                             |
| `installation/ssl-configuration`         | [Set up DNS and certificates](/guides/operate/certificates-and-dns/)                                                                                                         |
| `configuration/initial-setup`            | [Your first page](/tutorials/first-page/), [Install a production site](/guides/operate/install-production/)                                                                  |
| `configuration/environment-variables`    | [Server settings](/reference/server-settings/), [Site settings](/reference/site-settings/)                                                                                   |
| `configuration/database-options`         | [Site settings](/reference/site-settings/), [One server, many sites](/how-it-works/tenancy/)                                                                                 |
| `configuration/domain-dns`               | [Set up DNS and certificates](/guides/operate/certificates-and-dns/)                                                                                                         |
| `user-guide/storykeep-dashboard`         | [StoryKeep screens](/reference/storykeep-screens/)                                                                                                                           |
| `user-guide/analytics`                   | [Read your analytics](/guides/adaptive/read-analytics/)                                                                                                                      |
| `user-guide/content-management`          | [StoryKeep screens](/reference/storykeep-screens/) and the Build pages guides                                                                                                |
| `user-guide/branding`                    | [Set brand, theme and logos](/guides/site/brand-and-theme/)                                                                                                                  |
| `user-guide/user-roles`                  | [Manage staff accounts](/guides/site/staff-accounts/), [Roles and permissions](/reference/roles/)                                                                            |
| `creating-content/story-fragments`       | [A page is a list of panes](/how-it-works/panes/), [Create a page and set its address](/guides/pages/create-a-page/)                                                         |
| `creating-content/context-pages`         | [Make a context page](/guides/pages/context-pages/)                                                                                                                          |
| `creating-content/menus-navigation`      | [Build a menu](/guides/pages/menus/)                                                                                                                                         |
| `magic-paths/belief-system-overview`     | [What happens when a visitor answers](/how-it-works/visitor-answers/), [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)                 |
| `magic-paths/widget-types`               | [Widgets](/reference/widgets/), [Ask visitors a question](/guides/adaptive/ask-a-question/)                                                                                  |
| `magic-paths/visibility-rules`           | [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/), [Beliefs and rules](/reference/beliefs-and-rules/)                                                   |
| `advanced-features/custom-code-hooks`    | [Code hooks](/reference/code-hooks/) and the Extend guides                                                                                                                   |
| `advanced-features/impressions-system`   | [Add an impression](/guides/adaptive/impressions/)                                                                                                                           |
| `advanced-features/analytics-tracking`   | [How measurement works](/how-it-works/measurement/), [Events](/reference/events/)                                                                                            |
| `integrations/google-analytics`          | [Add a Google Analytics tag](/guides/site/google-analytics/)                                                                                                                 |
| `integrations/assembly-ai`               | [Connect Bunny Stream and AssemblyAI](/guides/video/connect-bunny-and-assemblyai/), [Design a pane with AI](/guides/pages/design-with-ai/), [HTTP API](/reference/http-api/) |
| `integrations/resend-email`              | [Send and edit email](/guides/commerce/email/)                                                                                                                               |
| `integrations/bunny-cdn`                 | The Video and YouTube guides, starting with [Connect Bunny Stream and AssemblyAI](/guides/video/connect-bunny-and-assemblyai/)                                               |
| `integrations/third-party-apis`          | [Limits](/reference/limits/)                                                                                                                                                 |
| `operations/service-management`          | [Watch a running site](/guides/operate/monitor/), [Files and folders](/reference/files-and-folders/)                                                                         |
| `operations/build-system`                | [The build system](/how-it-works/build-system/), [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/), [Commands and scripts](/reference/commands/)       |
| `operations/monitoring-logs`             | [Watch a running site](/guides/operate/monitor/)                                                                                                                             |
| `operations/troubleshooting`             | [Troubleshoot](/guides/operate/troubleshoot/)                                                                                                                                |

## Related

- [Defaults: what holds without setup](/reference/defaults/)
- [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/)
