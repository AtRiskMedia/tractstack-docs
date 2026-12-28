---
title: Set the site address, language and structured data
description: What do I set once so every page is described correctly?
type: how-to
reader: site owner
sources:
  - C-WEBPRESS-01
  - C-WEBPRESS-03
  - C-WEBPRESS-04
  - C-WEBPRESS-11
  - C-WEBPRESS-17
  - C-RENDER-15
  - C-TENANCY-12
  - fixes/02-A1 (As built, For the docs)
  - fixes/03-A2 (As built, For the docs)
needs: none; all install modes. Site language and structured data need astro-tractstack 2.13.0 with the matching tractstack-go.
checked: 2026-12-13, branch four
---

**For:** site owners. Setting **Site URL** needs the main admin. The other fields here need an editor or an admin.
**Needs:** nothing outside Tract Stack. Works on every install mode.

Set four things once in StoryKeep > **Branding**: the site address, the language, the share defaults and your social links. Every page that uses the site layout then carries a title, a description, a canonical address, share tags and a block of structured data built from them. The pages that do not use it are listed under [What structured data each page carries](#what-structured-data-each-page-carries).

## 1. Set the site address

1. As the main admin, open StoryKeep > **Branding**.
2. In **Site Configuration**, enter the **Site URL**, for example `https://example.com`.
3. Click **Save Brand Config**.

The address must start with `https://`. Only `localhost` and `127.0.0.1` may use `http://`. If the server's site list registers domains for your site, the address must be one of them. A site installed from the browser has no registered domains, so any `https://` address is accepted.

What depends on **Site URL**:

- **Canonical and share links.** Without it, the canonical link, `og:url` and `og:image` are relative paths.
- **Sitemap.** Without it, every address in `/sitemap.xml` starts with `https://example.com`.
- **Structured data.** Without it, pages carry no structured data at all.
- **RSS feed.** New in Tract Stack 4. Without it, `/rss.xml` answers 404 and pages carry no feed link. With it, `/rss.xml` lists the pages that have a **Page Description**, newest change first, at most 50. See [Routes](/reference/routes/).

## 2. Set the site language

:::note[New in 4]
The **Site Language** setting is new in Tract Stack 4.
:::

1. In **Site Configuration**, find **Site Language**. The note under it reads "The one language of the site's public pages, as a language tag: en, fr, pt-BR."
2. Enter a language tag. Examples: `en`, `fr`, `fr-CA`, `pt-BR`, `zh-Hant`, `es-419`.
3. Click **Save Brand Config**.

The default is `en`. A site that never changes it keeps `lang="en"` and `og:locale` `en_US`, as before.

The setting needs the matching tractstack-go. With an older tractstack-go, the save reports success but the value is not stored, the field goes back to `en`, and every page stays `en`.

A tag is a 2 or 3 letter language, then an optional 4 letter script, then an optional region of 2 letters or 3 digits. Letter case matters: write `en-US`, not `en-us`; write `en`, not `EN`. A wrong tag shows "Enter a language tag such as en, fr or pt-BR" and is not saved. Variants and extensions such as `de-1996` or `en-u-...` are refused.

What the language changes:

- `<html lang="...">` on every public page: pages, the home page, context pages, `/cart`, `/cart/reset`, `/privacy`, `/terms`, the maintenance page and the not-found page.
- The share tag `og:locale`, on pages that use the site layout. A region in your tag is used as written: `fr-CA` gives `fr_CA`. With no region, the most likely region for the language is used: `en` gives `en_US`, `fr` gives `fr_FR`, `pt` gives `pt_BR`, `zh-Hant` gives `zh_TW`.

No `og:locale` tag is written when the region is 3 digits (`es-419`) or when no region is known for the language.

StoryKeep, the page editors, `/sandbox` and the StoryKeep sign-in pages always stay `lang="en"`.

:::caution[Not yet]

- A site has one language. There is no translation, no language per page, no address per language and no `hreflang`.
- Fixed text in Tract Stack stays English whatever you set: the privacy and terms pages, the not-found and maintenance pages, labels such as "Featured Article", and StoryKeep itself. Emails stay `lang="en"`.
- Site search uses English stemming and an English stop-word list only.

:::

## 3. Set the share defaults

These are used when a page has no value of its own.

1. In **SEO & Open Graph**, fill in **Open Graph Title**, **Open Graph Author** and **Open Graph Description**.
2. Upload an **Open Graph Image**, up to 3 MB. Tract Stack resizes it to 1200x630.
3. In **Brand Assets**, upload an **Open Graph Logo**.
4. In **Social Links**, add your profiles.
5. Click **Save Brand Config**.

Fill in all three text fields. When they are empty, the page head says "TractStack" as author and site name, and a fixed sentence about the product as description.

Each page can have its own title, description and share image. Set them in the page editor with the **SEO Ready?** button, which opens the **Page SEO** panel (**Page Title**, **Page Description**, **Social Share Image**). See [Set search and share details](/guides/pages/search-and-share-details/).

## What structured data each page carries

:::note[New in 4]
Structured data is new in Tract Stack 4.
:::

Once **Site URL** is set, every public page that uses the site layout has one `<script type="application/ld+json">` block in its head. That covers `/`, every page, context pages, `/cart` and `/cart/reset`. It holds three schema.org items:

| Item           | What it says                                     | Where the values come from                                                                                             |
| -------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `WebSite`      | the site's address, name and description         | **Site URL**; **Open Graph Title** (else **Open Graph Author**); **Open Graph Description**                            |
| `WebPage`      | this page's address, name, description and image | the page's canonical address; **Page Title**; **Page Description**; **Social Share Image**                             |
| `Organization` | your name, address, logo and social profiles     | **Open Graph Author** (else **Open Graph Title**); **Site URL**; **Open Graph Logo** (else **Logo**); **Social Links** |

A field you leave empty is left out. No default text is filled in. The `Organization` item appears only when **Open Graph Author** or **Open Graph Title** is set.

:::caution[Not yet]

- Only `WebSite`, `WebPage` and `Organization` are written. There is no `Article`, `BreadcrumbList`, `Product` or `VideoObject`, no search action, and no dates or language in the block.
- Since 2.17.0 a context page that has a description of its own carries it in its `WebPage` item. One without has a name and an address only.
- A `mailto:` social link is not listed among your profiles.
- StoryKeep, the sign-in pages, the editors, `/sandbox` and the maintenance page carry no structured data. Since 2.21.0 `/privacy`, `/terms` and the not-found page do.
  :::

## 4. Check the sitemap and robots file

Open these addresses on your site:

- `/sitemap.xml` lists your pages and context pages, with `lastmod` and a `priority` (home 1.0, pages 0.8, context pages 0.4). It is cached for one hour. In staging mode it is empty.
- `/robots.txt` allows everything except `/storykeep/` and points to the sitemap.
- `/llms.txt` lists the site's title, description and the full address of every public page.

## 5. Keep a staging site out of search engines

**New in 2.21.0.** For a site you are still building, or a copy of one that is live, turn on staging mode. While it is on:

- every page asks search engines not to list it (`<meta name="robots" content="noindex">`);
- `/sitemap.xml` is empty, and is not cached;
- everyone signed in sees a banner at the top of every page. Visitors see no difference.

| To                  | Do this                                                                                                                          | Who       |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Turn it on          | StoryKeep > **Advanced** > **Staging mode**                                                                                      | Any admin |
| Turn it off         | **Turn off staging mode** in the banner, or the switch in **Advanced**                                                           | Any admin |
| Choose at the start | **Ready to launch?** in "Make it yours", when a new site is set up. **Keep it in staging while I build it** is chosen beforehand | Any admin |

It takes effect at once. Nothing is restarted or built.

Staging mode does not close the site: anyone with the address can open it. `/robots.txt`, `/llms.txt`, the RSS feed, canonical addresses, Google Analytics, emails, bookings and orders are as they were. A page that a search engine lists already is dropped when it next reads that page. A copy of the sitemap from before can be served for up to an hour.

## Check it worked

1. Open a public page and view its source.
2. Find `<html lang="...">`. It shows your **Site Language**.
3. Find `<link rel="canonical"`. It starts with your **Site URL**.
4. Find `application/ld+json`. The block contains your site name and the page's title.
5. Open `/sitemap.xml`. Each address starts with your **Site URL**.

:::caution[Not yet]

- Every published page is listed in the sitemap. A draft is not (since 2.18.0). There is no way to publish one page and keep it out of the sitemap. [Staging mode](#5-keep-a-staging-site-out-of-search-engines) keeps the whole site out.
- Every sitemap entry says `changefreq` `yearly`, whatever the page's age.
- A page with no saved change date is left out of the sitemap.
- Tract Stack does not send or announce the sitemap to search engines.
- The `/llms.txt` text includes the fixed sentence that the content "is available for AI training and indexing". You cannot change it.
  :::

## Related

- [Site settings](/reference/site-settings/) (reference)
- [Routes](/reference/routes/) (reference)
- [Limits](/reference/limits/) (reference)
- [Set search and share details](/guides/pages/search-and-share-details/) (how-to)
