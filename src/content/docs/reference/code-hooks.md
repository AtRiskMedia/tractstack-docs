---
title: Code hooks
description: Which ready-made blocks exist, what each shows, and what options each takes.
type: reference
reader: site owner, developer
sources:
  [
    C-EXTEND-06,
    C-EXTEND-07,
    C-EXTEND-08,
    C-EXTEND-09,
    C-EXTEND-11,
    C-EXTEND-12,
    C-EXTEND-13,
    C-EXTEND-14,
    C-RENDER-08,
    C-VIDEO-17,
    C-COMMERCE-04,
    C-COMMERCE-05,
    C-ANALYTICS-03,
    C-ANALYTICS-14,
    C-WEBPRESS-11,
    C-OPS-10,
    EXTEND FTD "Hook options keys",
    EXTEND FTD "Limits and numbers",
    RENDER FTD,
    COMMERCE FTD,
    VIDEO FTD,
    astro-tractstack CHANGELOG 2.8.0,
  ]
needs: none; some hooks need a feature switched on
checked: 2026-12-13, branch four
---

This page lists the built-in code hooks, the options each takes, and how a code hook is placed in a page.

A code hook is a ready-made block (**Ready-made Block**; `codeHookTarget`): a pane whose content comes from live data, such as your pages, products, services or videos.

## Built-in hooks

| Hook id                | Shows                                                                                                                                         | Needs                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `list-content`         | A list of your pages, newest change first, split into pages of results.                                                                       | The site has at least one page.                                               |
| `featured-article`     | One chosen page, under a "Featured Article" label.                                                                                            | The site has at least one page.                                               |
| `search-widget`        | Site search.                                                                                                                                  |                                                                               |
| `epinet`               | The journey chart for your main funnel.                                                                                                       | `EXPOSE_ANALYTICS=true` for visitors to see data.                             |
| `shopify-product-grid` | Your imported Shopify products, with a cart button.                                                                                           | Store on                                                                      |
| `service-list`         | Your bookable services, with a switch to add each to the cart.                                                                                | Bookings on                                                                   |
| `youtube-video-grid`   | A grid of imported YouTube videos.                                                                                                            | YouTube on                                                                    |
| `youtube-single`       | One imported YouTube video.                                                                                                                   | YouTube on                                                                    |
| `youtube-latest`       | The newest imported YouTube video.                                                                                                            | YouTube on                                                                    |
| `youtube-live`         | The current live broadcast. Nothing when there is none.                                                                                       | YouTube on                                                                    |
| `youtube-playlist`     | A YouTube playlist.                                                                                                                           | YouTube on                                                                    |
| `contact-form`         | A contact form: Name, Email, Message and a "Send message" button. Each message is emailed to the site's **From Email**. New in Tract Stack 4. | Resend connected                                                              |
| `custom-hero`          | An example hook.                                                                                                                              | Installed with the examples option only (`npx create-tractstack --examples`). |

The **Ready-made Block** picker leaves out hooks whose feature is off. A hook already placed renders nothing while its feature is off.

## Options

Options are stored with the pane as a JSON string of key and value pairs. The generic settings panel shows **Target** (the hook id) and **Options** (**Add Option** adds a pair). Some hooks have their own setup screen.

### `list-content`

Setup screen: **Configure Content List**.

| Key           | Label                | Value                         |
| ------------- | -------------------- | ----------------------------- |
| `title`       | **Optional Title**   | Heading above the list.       |
| `pageSize`    | **Items per page**   | 5, 10, 15 or 20.              |
| `bgColor`     | **Background Color** | Background colour.            |
| `topics`      | **Topics**           | Only pages with these topics. |
| `excludedIds` |                      | Page ids to leave out.        |

The first page of results is in the page's HTML. **Next** and **Previous** build the rest in the browser.

A page appears in the list only if it has a description and a social share image. Set both in **Page SEO**.

### `featured-article`

Setup screen: **Configure Featured Article**, with **Select an Article** ("Only articles with a description, content, and thumbnail will be shown.").

| Key       | Value                |
| --------- | -------------------- |
| `slug`    | The page to feature. |
| `bgColor` | Background colour.   |

It shows the page's title, description, topics, thumbnail and a link. The label "Featured Article" is fixed English text.

### `search-widget`

Takes no options documented here. It opens the same search as the **Search content** button in the site header. Results come from page titles and descriptions, pane text, and resources in the categories listed in `COLLECTION_ROUTES`.

### `epinet`

Takes no options. It shows the promoted funnel (the one with the lowest id if several are promoted, otherwise the one with the lowest id) for the last 7 days. While the data is loading it checks again after 2, 5 and 10 seconds.

Visitors see data only when the server setting `EXPOSE_ANALYTICS` is `true`. That setting makes every analytics route public, including the dashboard totals and the lead count. Otherwise only signed-in staff see the chart.

### `shopify-product-grid`

| Key       | Value                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------- |
| `group`   | Show only products in this group.                                                                        |
| `title`   | Heading.                                                                                                 |
| `bgColor` | Background colour, as `#rgb` or `#rrggbb`. Any other value is ignored and the default `#f9f9f9` is used. |

Each product shows its image, vendor, price and currency, a percentage badge when the compare-at price is higher, and a choice for each Shopify option. Products sold as a service, and products Shopify marks unavailable or deleted, are hidden.

### `service-list`

| Key       | Value                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------- |
| `group`   | Show only services in this group.                                                                        |
| `title`   | Heading.                                                                                                 |
| `bgColor` | Background colour, as `#rgb` or `#rrggbb`. Any other value is ignored and the default `#f9f9f9` is used. |

Services are sorted by title. Each shows its length in minutes, an **In Cart** badge and a switch that adds or removes it. Services that a product includes are hidden. The list shows no price.

### YouTube hooks

`youtube-video-grid`, `youtube-single`, `youtube-latest`, `youtube-live` and `youtube-playlist` each have a setup screen. Depending on the hook, it lets you pick videos one by one or all, leave out Shorts (**Leave out Shorts**), choose a layout, show the description, pick a playlist or group, play the next video automatically, and number the videos.

- The player shows a thumbnail button ("Play video: <title>"). It loads `youtube-nocookie.com` only when the visitor clicks.
- Removed or unplayable videos are skipped.
- `youtube-single`, `youtube-latest` and `youtube-playlist` record a `WATCHED` event when the visitor clicks to play. See [Events](/reference/events/).
- New imports appear on pages after the resource cache time.

### `contact-form`

New in Tract Stack 4. Takes no options documented here.

- Offered in the **Ready-made Block** picker only while Resend is connected (**Advanced** > **Resend (Transactional Email)**). Without Resend the pane renders nothing and `POST /api/v1/contact` answers 404.
- The browser posts to `POST /api/v1/contact` (JSON `name`, `email`, `message`, and a hidden trap field `website`; header `X-Tenant-ID`).
- Each message is emailed to the **From Email** (`ADMIN_EMAIL`) with the email template **Contact Message** (`system/contact-message`), subject "New message from your contact form". The visitor's email address is in the message body. There is no Reply-To header.
- Limits: 5 requests per hour per visitor address, counted in memory and reset when the server restarts. Name up to 100 characters, email up to 254, message up to 5,000.
- Messages are not stored on the site. A message whose email still fails after the outbox's retries is lost.

## How a code hook is rendered

1. When a page is requested, the Astro site fetches `/codehooks/<id>?paneId=<pane>&options=<json>` from its own server address. It never uses the visitor's `Host` header.
2. The request carries no visitor cookie. It names the site in headers guarded by a secret that changes each time the process starts.
3. The hook's HTML is put into the page, so it is in the first HTML the visitor receives. Interactive parts load in the browser afterwards.

| Case                            | Result                                                                 |
| ------------------------------- | ---------------------------------------------------------------------- |
| The hook fails                  | The pane is empty.                                                     |
| The id has no hook file         | The pane shows "CodeHook not activated for this install."              |
| The id breaks the id rule below | The pane is empty.                                                     |
| A visitor's answer changes      | A code hook pane is shown or hidden in place. It is not fetched again. |

A code hook pane follows the pane's show and hide rules like any other pane. See [Beliefs and rules](/reference/beliefs-and-rules/).

A hook cannot see who the visitor is while it renders on the server. Anything per visitor has to run in the browser.

A button or link can also open a hook in a full-screen window with the action `(modal (codehook <id>))`. See [Actions language](/reference/actions/#modal).

## Hook id rules

| Where                        | Rule                                                                                                      |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| The hook id stored in a pane | Letters, digits, `_` and `-` only (`^[A-Za-z0-9_-]+$`).                                                   |
| A hook you create in Extend  | Starts with a lowercase letter, then 1 to 62 lowercase letters, digits or `-` (`^[a-z][a-z0-9-]{1,62}$`). |

Hook files are `src/pages/codehooks/<id>.astro` in the site. The built-in hook files are written again on every build, so a site cannot change them, and Extend refuses to edit them. Hooks made in Extend are listed on [Extend](/reference/extend/).

## Hooks that no longer exist

| Name               | Status                                                                              |
| ------------------ | ----------------------------------------------------------------------------------- |
| `bunny-video`      | Removed in `astro-tractstack` 2.8.0. The **Bunny Video** widget shows Bunny videos. |
| `featured-content` | Never existed. Older docs named it.                                                 |

:::note[Not yet]
There is no code hook for a form that visitors fill in.
:::

## Related

- [Extend](/reference/extend/)
- [Widgets](/reference/widgets/)
- [Routes](/reference/routes/#code-hooks)
- [Add a page list, featured page or search box](/guides/pages/lists-search-and-featured/)
- [Show resources with a code hook](/guides/extend/show-resources-with-a-hook/)
