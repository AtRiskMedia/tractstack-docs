---
title: Read content over the JSON API
description: How does my own program read a site's content?
type: how-to
reader: developer
sources:
  [
    C-EXTEND-05,
    C-EXTEND-24,
    C-EXTEND-01,
    C-MODEL-20,
    C-SESSION-15,
    C-TENANCY-02,
  ]
needs: none; all install modes
checked: 2026-12-13, branch four
---

**For:** developers whose own program reads a site's pages, records or menus.
**Needs:** nothing. Read routes need no sign-in. Works on every install mode.

The Go server (`tractstack-go`) answers JSON under `/api/v1`. For the address of that server on your install, see [Routes](/reference/routes/).

## Name the site

On a single-site install the server always uses the site id `default` and ignores the header. On a multi-site server, send the site id in the `X-Tenant-ID` header. There, a call without it is refused, and an id the server does not know is refused.

```sh
curl -H 'X-Tenant-ID: default' https://<backend>/api/v1/nodes/resources/slug/spring-fair
```

## Read records

| Route                                    | Returns                                                                       |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| `GET /api/v1/nodes/resources/:id`        | one record by id                                                              |
| `GET /api/v1/nodes/resources/slug/:slug` | one record by slug                                                            |
| `POST /api/v1/nodes/resources`           | records by filter. Body: `{"resourceIds": [], "categories": [], "slugs": []}` |

A record has `title`, `slug`, `oneliner`, `categorySlug`, and its own fields in `optionsPayload`.

The filter route sends a weak `ETag`. Send it back in `If-None-Match`. The server answers `304 Not Modified` when no record of the site has changed since. Any record save changes the tag.

## Read the whole site's structure

`GET /api/v1/content/full-map` returns every menu, pane, page, belief, funnel (`epinet`) and record of the site, plus the topic list. For pages it includes the parent, the panes, description, topics, last change date, social image and thumbnails. For records it includes only id, title, slug and category. Fetch a record's fields with the routes above.

The built-in hooks for page lists, featured pages, search and journey charts read this map too.

## Read other content

The other reads under `/api/v1/nodes/` return menus, panes, pages (`storyfragments`), beliefs, files and funnels by id. Panes, pages and beliefs can also be read by slug. `GET /api/v1/fragments/panes/:id` returns one pane as rendered HTML. The full list is in [HTTP API](/reference/http-api/).

## What needs a staff sign-in

Every write needs a StoryKeep sign-in: creating, changing or deleting records, pages, panes, menus, beliefs and files. The server accepts the sign-in as the session cookie or as `Authorization: Bearer <token>`. The sign-in route does not return a token in its body, so a script that writes must keep the cookie it is given.

## Calls from a browser on another site

A browser call that sends an `Origin` header from a host that is not one of the site's own is refused with 403 `origin not allowed for tenant`. Calls with no `Origin` header, such as from a server or a script, are not refused. A request body is capped at 1 MiB unless a route sets its own cap.

## Check it worked

- `GET /api/v1/content/full-map` with your site's `X-Tenant-ID` returns JSON that lists your pages.

:::caution[Not yet]

- There are no API keys and no scoped tokens. A program that writes signs in as a staff member.
- Every field of every record is public. There is no private field and no unpublished state.
- The fields each category has are not in the public site settings.
- The filter route has no pagination. It returns every match in one answer.
- The full map's "not changed" check compares with the current second, so it almost never answers 304.
- There is no import route for content. New in Tract Stack 4: admins can download a content export from `GET /api/v1/config/export` (a zip of JSON files; editors get 403).

See [Limits](/reference/limits/).
:::

## Related

- [HTTP API](/reference/http-api/)
- [Resources and field types](/reference/resources/)
- [Roles and permissions](/reference/roles/)
- [One server, many sites](/how-it-works/tenancy/)
