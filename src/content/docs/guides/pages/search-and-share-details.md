---
title: Set search and share details
description: How do I control how a page looks in search results and when shared?
type: how-to
reader: site owner
sources:
  - C-EDITOR-17
  - C-MODEL-11
  - C-RENDER-09
  - C-RENDER-15
  - C-WEBPRESS-01
  - C-WEBPRESS-02
  - C-WEBPRESS-03
  - C-STORYKEEP-18
  - fixes/02-A1
  - fixes/03-A2
needs: A site you can sign in to as an admin or editor. All install modes. Setting the Site URL needs the main admin.
checked: 2026-12-24, branch llm (built, not released), from the code and its tests (not walked on a running site)
---

**For:** site owners signed in as admin or editor.
**Needs:** nothing for the page settings. The site-wide **Site URL** can be set only by the main admin.

## Fill in the page's details

1. Open the page in the editor.
2. In the page bar, click **SEO Ready?** (or **Title: …**). The **Page SEO** panel opens. Adding `?seo` to the editor address opens it on load.
3. Fill **Page Title**. 35 to 60 characters is marked valid; 70 is the most.
4. Fill **Page Description**. The counter under the box shows its length against 155 characters.
   - On a site with a Claude or AssemblyAI key, **Write from this page** writes it for you from the page's title and text. It replaces what is in the box; **Undo** puts the previous text back. The button is disabled until the page has some text.
5. Add **Topics**. Pick existing topics or type new ones. Topics are shared across the site; visitors can search by them.
   - After **Write from this page**, up to five topics are offered under **Suggested from this page**. Click the ones you want; none is added by itself.
6. Set the **Social Share Image** (see below).
7. Click **Apply Changes**.
8. Click **Save** in the editor header.

The pill in the page bar reads **SEO Ready** once the page has a description.

:::caution[Not yet]
**← Close Panel** closes the panel without applying your changes and without asking. Always click **Apply Changes** first. The description and topics are not part of undo.
:::

## Set the share image

The share image is the picture shown when someone shares the page.

- **Upload Image** (or **Replace Image**) takes a JPEG or PNG of at most 2048 KB. The browser resizes and crops it to 1200 × 630 px.
- With no upload, the panel draws a title card: the page title on a 1200 × 630 px image, in the **Text Color** and **Background Color** you choose.

The image is uploaded when you save. The server also makes 1200, 600 and 300 px WebP copies.

:::caution[Not yet]
The title card is made only when someone opens the **Page SEO** panel for that page. A page whose panel was never opened uses the site's Open Graph image from **Branding**, or a default image.
:::

## What every page gets without setup

Every visitor page carries these in its HTML head:

| Item                             | Where the value comes from                                                                                     |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Title                            | **Page Title**. No site name is added                                                                          |
| Description                      | **Page Description**; else **Open Graph Description** in **Branding**; else a fixed sentence about the product |
| Canonical address                | **Site URL** in **Branding** plus the page path. The query string is dropped                                   |
| Open Graph and Twitter card tags | The page title, description and share image; else the brand's Open Graph image                                 |
| Sitemap entry                    | Every page and context page is listed in `/sitemap.xml`                                                        |

Fill **Open Graph Description** in **Branding**. Without it, pages with no description of their own carry a sentence about the product, not about your site.

Without **Site URL**, the canonical address and the image addresses are relative paths, and the sitemap uses `https://example.com`. See [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/).

### New in Tract Stack 4: structured data

Every visitor page served in the site layout carries one block of schema.org structured data (JSON-LD) with:

- `WebSite`: the site's name and description from **Branding**;
- `WebPage`: the page address, **Page Title**, **Page Description** and **Social Share Image**;
- `Organization`: the name, logo and social links from **Branding**.

Limits:

- Nothing is written until **Site URL** is set.
- `Organization` needs **Open Graph Author** or **Open Graph Title** in **Branding**.
- Only those three types are written. There is no `Article`, `BreadcrumbList`, `Product` or `VideoObject`, and no dates.
- `/privacy`, `/terms`, the maintenance page and the not-found page have no block.

### New in Tract Stack 4: page language

Every public page states the site's one language in `<html lang>`. Pages in the site layout also get an `og:locale` tag. The language is set once for the site, in **Branding > Site Configuration > Site Language**. The default is `en`. There is no per-page language and no translation.

## Check it worked

- The page bar pill reads **SEO Ready**.
- Open the page as a visitor and view the source. The `<title>`, `meta name="description"` and `og:image` tags show your values.
- With **Site URL** set, the head has one `<script type="application/ld+json">` block.

:::caution[Not yet]

- `og:image:width` and `og:image:height` always say 1200 × 630, whatever the image is.
- A context page has no description or share image of its own. It uses the site's.
- There is no way to keep a page out of the sitemap or out of search engines.
- Every sitemap entry gets the change frequency `yearly`.
- The structured data was not checked in Google's Rich Results Test or a schema.org validator on a live site.
  :::

## Related

- [Site settings](/reference/site-settings/)
- [Defaults: what holds without setup](/reference/defaults/)
- [Limits](/reference/limits/)
