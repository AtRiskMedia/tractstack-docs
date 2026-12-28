---
title: HTTP API
description: Which API routes exist on a Tract Stack backend, and who may call each one.
type: reference
reader: developer
sources:
  [
    C-EXTEND-05,
    C-SESSION-11,
    C-SESSION-15,
    C-TENANCY-02,
    C-TENANCY-06,
    C-TENANCY-10,
    C-ANALYTICS-14,
    C-WEBPRESS-11,
    C-EXTEND-27,
    C-ADAPT-07,
    C-OPS-14,
    fix A4 as built,
    MODEL FTD,
    ADAPT FTD,
    AI FTD,
    ANALYTICS FTD,
    COMMERCE FTD,
    EXTEND FTD,
    OPS FTD,
    RENDER FTD,
    SESSION FTD,
    STORYKEEP FTD,
    TENANCY FTD,
    VIDEO FTD,
    WEBPRESS FTD,
    routes.go re-checked on branch four,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists every route of the Go backend, grouped by area, with who may call it. Addresses a browser opens are on [Routes](/reference/routes/).

## Conventions

- **Prefix.** Every route starts with `/api/v1`, except `GET /health`.
- **Address.** The backend has its own address and port: `PUBLIC_GO_BACKEND` in the site's `.env`. Visitors' browsers call it directly.
- **Which site.** Send the site id in the `X-Tenant-ID` header. Live-update streams and webhooks take `?tenantId=` instead. On a single-site install the backend always uses `default`. On a multi-site server it accepts only an id listed in `tenants.json`.
- **Origin check.** A browser request whose `Origin` is not one of the site's own hosts is refused with 403 `origin not allowed for tenant`. A request with no `Origin` header (a server or a script) passes.
- **Sign-in.** Staff sign in with `POST /api/v1/auth/login`. The answer sets an HttpOnly cookie, `admin_auth_<tenantId>` or `editor_auth_<tenantId>`, valid for 24 hours. Routes marked "signed in" also accept `Authorization: Bearer <token>`. The login answer does not return the token in its body, so a script must keep the cookie.
- **No API keys.** There are no API keys and no scoped tokens. Reads marked "public" need nothing.
- **Body size.** Request bodies are capped at 1 MiB unless a route has its own cap. Route caps go up to 25 MiB; Extend uploads up to 513 MiB.
- **Visitor headers.** Visitor routes read `X-TractStack-Session-ID` and `X-StoryFragment-ID`.

### Access levels used below

| Access                          | Meaning                                                                                                                     |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Public                          | No sign-in.                                                                                                                 |
| Signed in                       | An admin or an editor.                                                                                                      |
| Admin                           | An admin. Editors get 403 `Admin access required`.                                                                          |
| Store, Bookings, Video, YouTube | The feature must be on. Otherwise 403. See [Site settings](/reference/site-settings/#features-and-the-services-each-needs). |
| Single-site                     | Refused with 403 on a multi-site server.                                                                                    |

### Error texts

| Status     | Text                                                         |
| ---------- | ------------------------------------------------------------ |
| 400        | `invalid session ID`                                         |
| 401        | `Authentication required`                                    |
| 403        | `Admin access required`                                      |
| 403        | `Password change required`                                   |
| 403        | `origin not allowed for tenant`                              |
| 404        | `unknown session`                                            |
| 409 or 500 | `profile could not be created`                               |
| 429        | `Too many attempts`, with a `Retry-After` header             |
| 503        | The site is not available. Sent with a `Retry-After` header. |

## Health and setup

| Method | Path                                 | Access                                                                                                                    | Does                                                                                                                                                                                                                                                                                |
| ------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/health`                            | Public, no site needed                                                                                                    | Answers `{"status":"alive"}`.                                                                                                                                                                                                                                                       |
| GET    | `/api/v1/health`                     | Public                                                                                                                    | `healthy` for an active site; `needsSetup: true` for a site not yet set up; otherwise 503.                                                                                                                                                                                          |
| POST   | `/api/v1/setup/initialize`           | Public, or `X-Provisioning-Secret` when `PROVISIONING_SECRET` is set, or `setupCode` in the body when `SETUP_CODE` is set | Sets up a site. Body: `setupCode`, `tenantId`, `adminEmail`, `adminPassword`, `adminPasswordHash`, `hydrationToken`, `tursoDatabaseURL`, `tursoAuthToken`, `domain`, `aaiApiKey`, `claudeApiKey`, `saasEndpoint` (only with the secret; `hostedPlan` until 2.22.0), `wantedDomain`. |
| POST   | `/api/v1/setup/suitcase`             | Main admin                                                                                                                | Takes in the draft a hosted site was ordered with, once, and answers `{"id"}` of a draft ready to save, or 404. Until 2.19.0 this was a `GET`, with `/api/v1/setup/complete` to end it; both are gone.                                                                              |
| GET    | `/api/v1/tenant/capacity`            | Public. Multi-site servers only.                                                                                          |                                                                                                                                                                                                                                                                                     |
| GET    | `/api/v1/resolve-domain?host=<host>` | Public, no site needed                                                                                                    | Returns the site id registered for a hostname.                                                                                                                                                                                                                                      |
| GET    | `/api/v1/admin/db/stats`             | Signed in                                                                                                                 | Database connection counts.                                                                                                                                                                                                                                                         |
| GET    | `/api/v1/admin/orphan-analysis`      | Signed in                                                                                                                 | Content that nothing uses.                                                                                                                                                                                                                                                          |

## Redirects

**New in 4.** Redirects from the old slug of a renamed page to its current slug. They can also be managed in StoryKeep > **Content**, sub-tab **Redirects**. See [Routes](/reference/routes/#redirects-for-moved-pages).

| Method | Path                            | Access    | Does                                                                                                                            |
| ------ | ------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/api/v1/redirects/:slug`       | Public    | Answers `{"toSlug": "..."}`, or 404.                                                                                            |
| GET    | `/api/v1/admin/redirects`       | Signed in | Answers `{"redirects": [{"fromSlug", "toSlug", "createdAt"}]}`.                                                                 |
| POST   | `/api/v1/admin/redirects`       | Signed in | Adds one. Body `{"fromSlug", "toSlug"}`. Both must be page slugs; the target must be a live page; the old slug must not be one. |
| DELETE | `/api/v1/admin/redirects/:slug` | Signed in | Removes one.                                                                                                                    |

## Content: reads

All public. Each content type has the same three reads.

| Method | Path                       | Returns                              |
| ------ | -------------------------- | ------------------------------------ |
| GET    | `/api/v1/nodes/<type>`     | All ids of that type.                |
| POST   | `/api/v1/nodes/<type>`     | The items whose ids are in the body. |
| GET    | `/api/v1/nodes/<type>/:id` | One item.                            |

`<type>` is one of `menus`, `panes`, `resources`, `storyfragments` (pages), `tractstacks`, `beliefs`, `files`, `epinets` (funnels).

More public reads:

| Method | Path                                                           | Returns                                                                                                           |
| ------ | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| GET    | `/api/v1/nodes/storyfragments/slug/:slug`                      | A page by slug.                                                                                                   |
| GET    | `/api/v1/nodes/storyfragments/slug/:slug/full-payload`         | A page with its panes.                                                                                            |
| GET    | `/api/v1/nodes/storyfragments/slug/:slug/personalized-payload` | A page as the current visitor sees it. Keys include `fragments`, `impressions`, `codeHookVisibility`.             |
| GET    | `/api/v1/nodes/storyfragments/home`                            | The home page.                                                                                                    |
| GET    | `/api/v1/nodes/storyfragments/home/personalized-payload`       | The home page as the current visitor sees it.                                                                     |
| GET    | `/api/v1/nodes/panes/slug/:slug`                               | A pane by slug.                                                                                                   |
| GET    | `/api/v1/nodes/panes/:id/template`                             | A pane as a reusable template.                                                                                    |
| GET    | `/api/v1/nodes/panes/context`                                  | All context panes.                                                                                                |
| GET    | `/api/v1/nodes/panes/slug/:slug/full-payload`                  | A context pane with its content.                                                                                  |
| GET    | `/api/v1/nodes/resources/slug/:slug`                           | A resource by slug.                                                                                               |
| GET    | `/api/v1/nodes/tractstacks/slug/:slug`                         | A tract stack by slug.                                                                                            |
| GET    | `/api/v1/nodes/beliefs/slug/:slug`                             | A belief by slug.                                                                                                 |
| GET    | `/api/v1/content/full-map`                                     | One map of the whole site's content. Since 2.18.0 a pane's row carries `codeHook`, the ready-made block it shows. |
| GET    | `/api/v1/fragments/panes/:id`                                  | One pane's rendered HTML for the current visitor.                                                                 |
| GET    | `/api/v1/fragments/panes/:id/static`                           | One pane's rendered HTML, not personalised.                                                                       |
| POST   | `/api/v1/fragments/panes`                                      | Rendered HTML for up to 200 panes.                                                                                |

**Drafts (new in 2.18.0).** A page made with `/create` is a draft, whatever the request says, and no save publishes it. To a request with no admin or editor sign-in, a draft does not exist: its addresses answer 404 as for a page that was never made, and it is left out of every list, of `/api/v1/content/full-map` and of search. The same holds for a pane that is not on a published page and is not a context page. A redirect that leads to a draft answers 404. A signed-in admin or editor is given all of them, with `isPublished` on each page.

**A pane's private meta (new in 2.17.0).** For a signed-in admin or editor, each pane in the two payloads the editor loads, `/api/v1/nodes/storyfragments/slug/:slug/full-payload` and `/api/v1/nodes/panes/slug/:slug/full-payload`, carries `meta`: its rows of `pane_meta` by key. `meta.made` is the record of what made the pane, newest first, at most ten: `{step, calls: [{prompt, vendor, model, secondTry}], release, when, lost: [{kind, count}]}`. Anyone else gets the same panes without `meta`, and no other pane read ever carries it. `POST /api/v1/nodes/panes/bulk` takes a `meta` object beside a pane's fields: a key with a value is stored, a key sent as `null` is deleted, a key not sent is left as it is. Only the key `made` is accepted. `POST /api/v1/recipes/run-section` answers `vendor` and `model` beside `html`.

`POST /api/v1/nodes/resources` also takes filters: `{"resourceIds": [...], "categories": [...], "slugs": [...]}`. It answers with a weak ETag and 304 when nothing changed. It has no pagination.

A page's private meta (the `story` record of a video page) is returned only to a signed-in admin or editor.

## Content: writes

All signed in.

| Method | Path                                         | Does                                                                                                                                                                                  |
| ------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| POST   | `/api/v1/nodes/storyfragments/create`        | Creates a page.                                                                                                                                                                       |
| PUT    | `/api/v1/nodes/storyfragments/:id/complete`  | Saves a whole page.                                                                                                                                                                   |
| PUT    | `/api/v1/nodes/storyfragments/:id/seo`       | New in 2.17.0. Saves a page's `description`, `topics` and `socialImagePath`, whichever are sent, and its changed date, and nothing else. Signed in.                                   |
| PUT    | `/api/v1/nodes/storyfragments/:id/published` | New in 2.18.0. `{"published": true}` publishes a page; `false` makes it a draft again. It changes nothing else but the changed date. The home page answers 409 to `false`. Signed in. |
| PUT    | `/api/v1/nodes/panes/:id/seo`                | New in 2.17.0. Saves a context page's `description` and `socialImagePath`. Refused for a pane that is not a context pane, and for `topics`. Signed in.                                |
| DELETE | `/api/v1/nodes/storyfragments/:id`           | Deletes a page.                                                                                                                                                                       |
| POST   | `/api/v1/nodes/panes/bulk`                   | Saves panes.                                                                                                                                                                          |
| DELETE | `/api/v1/nodes/panes/bulk`                   | Deletes panes.                                                                                                                                                                        |
| POST   | `/api/v1/nodes/panes/files/bulk`             | Links images to panes.                                                                                                                                                                |
| POST   | `/api/v1/nodes/<type>/create`                | Creates a menu, resource, tract stack, belief or epinet.                                                                                                                              |
| PUT    | `/api/v1/nodes/<type>/:id`                   | Updates one.                                                                                                                                                                          |
| DELETE | `/api/v1/nodes/<type>/:id`                   | Deletes one. A belief that a pane uses cannot be deleted.                                                                                                                             |
| POST   | `/api/v1/nodes/files/create`                 | Uploads an image.                                                                                                                                                                     |
| DELETE | `/api/v1/nodes/files/:id`                    | Deletes an image.                                                                                                                                                                     |
| POST   | `/api/v1/nodes/images/og`                    | Uploads a social share image.                                                                                                                                                         |
| POST   | `/api/v1/tailwind/classes`                   | Style classes in use.                                                                                                                                                                 |
| POST   | `/api/v1/tailwind/update`                    | Rebuilds the site stylesheet.                                                                                                                                                         |

## Site settings

| Method | Path                        | Access                                                                                                                                                                                                                                                  |
| ------ | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/api/v1/config/brand`      | Public. A subset of `brand.json`, plus the `HAS_*` and `FEATURE_*` flags, and `STAGING_MODE` while it is on.                                                                                                                                            |
| GET    | `/api/v1/config/brand/full` | Signed in                                                                                                                                                                                                                                               |
| PUT    | `/api/v1/config/brand`      | Signed in. Each key has its own role; see [Site settings](/reference/site-settings/).                                                                                                                                                                   |
| GET    | `/api/v1/config/advanced`   | Signed in. Returns only whether each key is set, and `stagingMode`. On a site that has a host also `hosted: true`.                                                                                                                                      |
| PUT    | `/api/v1/config/advanced`   | Admin. Key fields need the main admin. `STAGING_MODE` (`true` or `false`) does not. The site's pages follow at the next one served.                                                                                                                     |
| GET    | `/api/v1/config/host`       | Admin, on a site that has a host. How the site stands, asked of the host at that moment and passed on: `plan`, `left`, `pointsAWeek`, `newOn`, `toBegin`, `notice`, `contact`, `offers`. 404 without a host; 503 when it does not answer. Since 2.22.0. |
| POST   | `/api/v1/config/buy`        | Main admin, on a site that has a host. Body `what`: the `id` of one of the host's offers. Answers `{"url"}`, where to pay.                                                                                                                              |
| GET    | `/api/v1/config/features`   | Signed in                                                                                                                                                                                                                                               |
| PUT    | `/api/v1/config/features`   | Admin                                                                                                                                                                                                                                                   |
| GET    | `/api/v1/config/export`     | Admin; editors get 403. **New in 4.** A zip file `content-export.zip` of the site's content as JSON.                                                                                                                                                    |

## Domains

For a site's main admin only, and only on a production install; elsewhere they answer 404. The main admin of the `default` site acts on the site itself. On a multi-site server the main admin of any other site acts on that site's own names, and is told nothing of anyone else's. See [Add a redirect domain, or change your domain](/guides/site/redirect-domains/).

| Method | Path                          | Access     | Does                                                                                                                                                                                                                                                   |
| ------ | ----------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET    | `/api/v1/domains`             | Main admin | The domain, the redirect domains and whether each answers, the certificate's names and last day, a job that is running, and the domain named when the site was ordered (`wantedDomain`, `wantedState`).                                                |
| POST   | `/api/v1/domains/lookup`      | Main admin | Body: `names`. What DNS says of each name now: where it points, and its certificate record. Changes nothing.                                                                                                                                           |
| POST   | `/api/v1/domains/jobs`        | Main admin | Body: `action` (`check`, `set` or `promote`) and `names`. 403 on the free plan, but for `promote` to the first address. Queues the job for the server's build concierge and returns `jobId`. 409 while another job of the server is queued or running. |
| GET    | `/api/v1/domains/jobs/:jobId` | Main admin | The job: its status, phase, message, result and the last lines of its log. A job of another site is not found.                                                                                                                                         |
| DELETE | `/api/v1/domains/wanted`      | Main admin | Stops offering the domain named when the site was ordered. Changes nothing else.                                                                                                                                                                       |

## Visitors

| Method | Path                                                     | Access                | Does                                                                     |
| ------ | -------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------ |
| POST   | `/api/v1/auth/visit`                                     | Public                | Starts or restores a visitor session.                                    |
| GET    | `/api/v1/auth/sse?sessionId=&storyfragmentId=&tenantId=` | Public, known session | Live-update stream. See [Events](/reference/events/#live-update-stream). |
| POST   | `/api/v1/state`                                          | Public, known session | Records an event or an answer. See [Events](/reference/events/).         |
| GET    | `/api/v1/auth/profile/decode`                            | Public                | Reads the visitor's profile token.                                       |
| POST   | `/api/v1/auth/profile`                                   | Public                | Creates or signs in to a visitor profile.                                |
| POST   | `/api/v1/auth/codeword/forgot`                           | Public                | Sends a codeword reset email.                                            |
| GET    | `/api/v1/auth/codeword/token`                            | Public                | Checks a codeword reset link.                                            |
| POST   | `/api/v1/auth/codeword/reset`                            | Public                | Sets a new codeword.                                                     |

## Staff accounts

| Method           | Path                           | Access    | Does                                                                             |
| ---------------- | ------------------------------ | --------- | -------------------------------------------------------------------------------- |
| POST             | `/api/v1/auth/login`           | Public    | Signs in. At most 10 failures per 15 minutes per key, then 429.                  |
| POST             | `/api/v1/auth/logout`          | Public    | Signs out.                                                                       |
| GET              | `/api/v1/auth/status`          | Public    | Whether the caller is signed in.                                                 |
| POST             | `/api/v1/auth/refresh`         | Public    | Renews the sign-in.                                                              |
| POST             | `/api/v1/auth/password/forgot` | Public    | Sends a password reset email.                                                    |
| GET              | `/api/v1/auth/password/token`  | Public    | Checks a reset link.                                                             |
| POST             | `/api/v1/auth/password/reset`  | Public    | Sets a new password.                                                             |
| GET, PUT, DELETE | `/api/v1/auth/me`              | Signed in | Reads, edits or deletes your own account.                                        |
| POST             | `/api/v1/auth/password`        | Signed in | Changes your own password.                                                       |
| GET, POST        | `/api/v1/admins`               | Admin     | Lists or creates staff accounts.                                                 |
| PUT, DELETE      | `/api/v1/admins/:id`           | Admin     | Edits or deletes a staff account. Only the main admin may change admin accounts. |

## Search

| Method | Path                                                | Access                                  | Does                                                            |
| ------ | --------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------- |
| GET    | `/api/v1/search/discover?q=<text>`                  | Public, needs `X-TractStack-Session-ID` | Suggests terms. One call per session per second.                |
| GET    | `/api/v1/search/retrieve?term=<term>&topic=<topic>` | Public, needs `X-TractStack-Session-ID` | Returns matching pages, context pages and collection resources. |

## Analytics and leads

| Method    | Path                                | Access                                                                                                                                                                                  |
| --------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET       | `/api/v1/analytics/dashboard`       | Signed in, or public when `EXPOSE_ANALYTICS=true`                                                                                                                                       |
| GET       | `/api/v1/analytics/content-summary` | Same                                                                                                                                                                                    |
| GET       | `/api/v1/analytics/epinet/:id`      | Same                                                                                                                                                                                    |
| GET       | `/api/v1/analytics/all`             | Same                                                                                                                                                                                    |
| GET       | `/api/v1/analytics/pages`           | Signed in, whatever `EXPOSE_ANALYTICS` says: it names drafts                                                                                                                            |
| GET       | `/api/v1/admin/pulse`               | Signed in                                                                                                                                                                               |
| GET       | `/api/v1/admin/leads`               | Admin                                                                                                                                                                                   |
| GET       | `/api/v1/admin/leads/download`      | Admin. A file `leads.csv` with the columns `ID, First Name, Email, Created At, Preference, Joined From`.                                                                                |
| POST      | `/api/v1/admin/leads/:id/remove`    | Admin. Sets the preference to None                                                                                                                                                      |
| GET, POST | `/api/v1/admin/campaigns`           | Signed in                                                                                                                                                                               |
| PUT       | `/api/v1/admin/campaigns/:id`       | Signed in. Everything but the link's ending                                                                                                                                             |
| POST      | `/api/v1/list/join`                 | Public. Body `firstName`, `email`, `source` (`list` or `sandbox`), `page`, `note`, `sessionId`. The answer is the same whether or not the email was known. 404 on a shop without Resend |
| POST      | `/api/v1/list/leave`                | Public. Body `token`, from the link in the welcome email                                                                                                                                |

Analytics query parameters:

| Parameter        | Value                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| `startHour`      | Hours ago the range starts. Default 168, at most 673.                                           |
| `endHour`        | Hours ago the range ends. Default 0, at most 672.                                               |
| `visitorType`    | `all`, `known` or `anonymous`.                                                                  |
| `userId`         | A visitor alias.                                                                                |
| `appliedFilters` | JSON list of `{beliefSlug, value}`.                                                             |
| `arrival`        | `new` or `returning`.                                                                           |
| `campaign`       | A campaign's id.                                                                                |
| `split`          | `arrival`, `known`, `campaign` or `q:<question slug>`: the group the journey chart starts with. |

Answers may carry `refreshing`, `userCountsTruncated` or `status: "loading"`. An unknown epinet answers 404. A bad hour answers 400. While the analytics service is backing off after a failure, the answer is 503 (the back-off is 60 seconds).

## AI

| Method | Path                            | Access                           |
| ------ | ------------------------------- | -------------------------------- |
| POST   | `/api/v1/llm/generate`          | Signed in, or the sandbox secret |
| POST   | `/api/v1/fragments/preview`     | Signed in, or the sandbox secret |
| POST   | `/api/v1/fragments/ast-preview` | Signed in, or the sandbox secret |
| POST   | `/api/v1/fragments/ast-check`   | Signed in, or the sandbox secret |

`/api/v1/llm/generate` replaces `/api/v1/aai/aai`, which is gone. Body: `user` (required) and `system`, sent to the model as two messages; `max_tokens`; `schema`, a JSON schema the reply is held to, with an optional `schema_name`. The model is chosen on the server; a model name or a temperature in the body is ignored. Answer: `{success: true, data: {response, vendor, model, usage: {input, output}, elapsed_ms}}`, where `response` is always text. The call goes to Claude when the site has a Claude key and to AssemblyAI's gateway when it does not.

A call that gives no usable reply answers `{success: false, error: "llm:<kind>:<vendor>"}`. The kinds are `truncated` (the reply stopped at the length limit), `refused`, `key`, `credit`, `busy`, `timeout`, `off` (the site has no key) and `failed`. The status is 409 for `key`, `credit` and `off`, and 502 for the rest. A cut-off or declined reply is never returned as a success.

`/api/v1/fragments/ast-check` takes the body of `ast-preview` and answers `{html, report: {items: [{kind, count, detail}]}, tree}`: the pane as it will be served, what in it will be removed or out of the editor's reach (`element-removed`, `text-not-editable`, `link-unset`; until 2.17.0 also `link-not-configurable`, which the editor now ignores), and, since 2.17.0, `tree`: the tree that was sent with every element and attribute the live page removes taken out. The editor stores that tree. A removed element's children take its place; a link is never removed, and an address that is not served becomes `#`.

## First drafts

New in 2.19.0. For a signed-in admin or editor, or for a sandbox visitor through `/api/sandbox`. Each sees only their own; another's answers 404.

| Method | Path                                             | Does                                                                                                                                                                                                                                                                                             |
| ------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| POST   | `/api/v1/builds`                                 | Starts one. Body `source` (`kind`: `website`, `youtube`, `words` or `answers`; `address`, `words`, `answers`, `videos`, `type`) and `blocks`. 409 when one is under way. 429 `limit:points` with `left`, `need` and `resets` on a hosted site with fewer points than its host says a draft needs |
| GET    | `/api/v1/builds/current`                         | `id` of the one under way, `saved` (the last one saved, when none is), `channels` (`any`, `own` or `none`) and `writes`                                                                                                                                                                          |
| GET    | `/api/v1/builds/:id?since=<version>`             | How it stands. Short when nothing changed since that version                                                                                                                                                                                                                                     |
| DELETE | `/api/v1/builds/:id`                             | Deletes it                                                                                                                                                                                                                                                                                       |
| PUT    | `/api/v1/builds/:id/understanding`               | Changes the card: `name`, `oneLine`, `language`                                                                                                                                                                                                                                                  |
| PUT    | `/api/v1/builds/:id/cards`                       | Keeps the cards as the author left them (`cards`), and starts the build (`build`)                                                                                                                                                                                                                |
| POST   | `/api/v1/builds/:id/retry`                       | Goes on after a failure. `again: "plan"` plans the pages anew                                                                                                                                                                                                                                    |
| POST   | `/api/v1/builds/:id/panes/:pane/draft`           | Hands a section over to be drafted                                                                                                                                                                                                                                                               |
| PUT    | `/api/v1/builds/:id/panes/:pane`, `/pages/:page` | Keeps a finished section, or a page changed by hand                                                                                                                                                                                                                                              |
| POST   | `/api/v1/builds/:id/change`                      | Changes a section, for the sandbox                                                                                                                                                                                                                                                               |
| POST   | `/api/v1/builds/:id/paths`                       | The magic paths that were found. Body `do`: `go` with `keep` (their keys), `refine` or `look` with `words`. Answers `found`, how many a search came to. Until `go`, `/cards` answers 409 `unchecked` to a build                                                                                  |
| GET    | `/api/v1/builds/:id/pictures/:picture?size=full` | A picture, as base64 in JSON                                                                                                                                                                                                                                                                     |
| POST   | `/api/v1/builds/:id/pictures/full`               | Fetches the pictures in use at full size                                                                                                                                                                                                                                                         |
| GET    | `/api/v1/builds/:id/suitcase`                    | The finished draft as one [file](/reference/suitcase/)                                                                                                                                                                                                                                           |
| POST   | `/api/v1/builds/:id/saved`                       | Notes that its pages are on the site                                                                                                                                                                                                                                                             |
| POST   | `/api/v1/suitcases`                              | Takes a file in. Signed in only                                                                                                                                                                                                                                                                  |
| POST   | `/api/v1/sandbox/said`                           | Counts a step of the sandbox                                                                                                                                                                                                                                                                     |
| GET    | `/api/v1/sandbox/days?days=28`                   | The sandbox's counts. Signed in only                                                                                                                                                                                                                                                             |

## Fonts

New in 2.19.0.

| Method | Path                                                                                          | Access                                   |
| ------ | --------------------------------------------------------------------------------------------- | ---------------------------------------- |
| GET    | `/api/v1/config/fonts`                                                                        | Signed in                                |
| PUT    | `/api/v1/config/fonts`                                                                        | Admin                                    |
| GET    | `/api/v1/config/fonts/find?q=`; POST `/install`, `/upload`; DELETE `/api/v1/config/fonts/:id` | Admin. Not on a multi-site server        |
| GET    | `/api/v1/fonts/core/:file`                                                                    | Public. A file of the ten built-in pairs |

## Store and bookings

| Method    | Path                                           | Access              |
| --------- | ---------------------------------------------- | ------------------- |
| GET       | `/api/v1/shopify/products`                     | Signed in, Store    |
| POST      | `/api/v1/shopify/checkout`                     | Public, Store       |
| GET       | `/api/v1/sales/list`                           | Signed in, Store    |
| GET       | `/api/v1/sales/metrics`                        | Signed in, Store    |
| GET       | `/api/v1/bookings/availability`                | Public, Bookings    |
| POST      | `/api/v1/bookings/hold`                        | Public, Bookings    |
| POST      | `/api/v1/bookings/confirm`                     | Public, Bookings    |
| DELETE    | `/api/v1/bookings/hold/:traceId`               | Public, Bookings    |
| GET       | `/api/v1/bookings/list`                        | Signed in, Bookings |
| GET       | `/api/v1/bookings/metrics`                     | Signed in, Bookings |
| POST      | `/api/v1/bookings/:traceId/cancel`             | Signed in, Bookings |
| POST      | `/api/v1/google/oauth/start`                   | Admin               |
| POST      | `/api/v1/google/oauth/disconnect`              | Admin               |
| GET       | `/api/v1/google/oauth/callback`                | Public              |
| GET       | `/api/v1/emails/templates`                     | Signed in           |
| GET, POST | `/api/v1/emails/templates/:category/:template` | Signed in           |
| POST      | `/api/v1/emails/preview`                       | Signed in           |

List routes return 50 items by default and at most 200.

## Video and YouTube

| Method            | Path                                                                    | Access                               |
| ----------------- | ----------------------------------------------------------------------- | ------------------------------------ |
| GET               | `/api/v1/bunny/videos?q=&page=`                                         | Signed in, Video                     |
| POST              | `/api/v1/bunny/import`                                                  | Signed in, Video                     |
| POST              | `/api/v1/bunny/uploads`                                                 | Signed in, Video                     |
| DELETE            | `/api/v1/bunny/uploads/:resourceId`                                     | Signed in, Video                     |
| POST              | `/api/v1/bunny/videos/:resourceId/transcribe`                           | Signed in, Video                     |
| GET               | `/api/v1/bunny/transcripts/recoverable`                                 | Signed in, Video                     |
| POST              | `/api/v1/bunny/transcripts/recover`                                     | Signed in, Video                     |
| GET               | `/api/v1/bunny/libraries`                                               | Admin                                |
| GET               | `/api/v1/bunny/library/status`                                          | Admin                                |
| POST              | `/api/v1/bunny/library/apply-recommended`                               | Admin                                |
| GET               | `/api/v1/transcripts/:id`                                               | Signed in, Video                     |
| GET               | `/api/v1/transcripts/:id/words?fromChunk=&toChunk=`                     | Signed in, Video                     |
| PUT               | `/api/v1/transcripts/:id/edits`                                         | Signed in, Video                     |
| GET               | `/api/v1/transcripts/:id/text?format=plain\|prompt&startWord=&endWord=` | Signed in, Video                     |
| GET, POST         | `/api/v1/transcripts/:id/moments`                                       | Signed in, Video                     |
| PUT               | `/api/v1/transcripts/:id/moments/order`                                 | Signed in, Video                     |
| PUT, DELETE       | `/api/v1/transcript-moments/:mid`                                       | Signed in, Video                     |
| GET               | `/api/v1/recipes/templates`                                             | Signed in, Video                     |
| GET, POST, DELETE | `/api/v1/recipes/templates/:category/:name`                             | Signed in, Video                     |
| POST              | `/api/v1/recipes/preview`                                               | Signed in, Video                     |
| POST              | `/api/v1/recipes/run-section`                                           | Signed in, Video                     |
| POST              | `/api/v1/recipes/input-hashes`                                          | Signed in, Video. At most 500 items. |
| GET               | `/api/v1/youtube/channel`                                               | Signed in, YouTube                   |
| GET               | `/api/v1/youtube/videos?q=&cursor=&filter=&refresh=&playlistId=`        | Signed in, YouTube                   |
| GET               | `/api/v1/youtube/videos/resolve?url=`                                   | Signed in, YouTube                   |
| GET               | `/api/v1/youtube/playlists?cursor=`                                     | Signed in, YouTube                   |
| POST              | `/api/v1/youtube/import`                                                | Signed in, YouTube                   |
| POST              | `/api/v1/youtube/sync/:videoId`                                         | Signed in, YouTube                   |
| POST              | `/api/v1/youtube/reconcile`                                             | Signed in, YouTube                   |
| POST              | `/api/v1/youtube/websub/subscribe`                                      | Admin, YouTube                       |
| GET, PUT          | `/api/v1/youtube/settings`                                              | Signed in, YouTube                   |

## Extend

All signed in, single-site. On a multi-site server every route answers 403 "Extend is not available on multi-tenant installs".

| Method                 | Path                                                                              |
| ---------------------- | --------------------------------------------------------------------------------- |
| GET                    | `/api/v1/extend/assets/tree`                                                      |
| GET, PUT, DELETE       | `/api/v1/extend/assets/file`                                                      |
| POST                   | `/api/v1/extend/assets/upload`                                                    |
| POST                   | `/api/v1/extend/assets/mkdir`                                                     |
| POST                   | `/api/v1/extend/assets/rename`                                                    |
| POST                   | `/api/v1/extend/assets/unzip`                                                     |
| GET                    | `/api/v1/extend/assets/references`                                                |
| GET, PUT               | `/api/v1/extend/custom-css`                                                       |
| GET                    | `/api/v1/extend/source/tree`                                                      |
| GET, POST, PUT, DELETE | `/api/v1/extend/source/file`                                                      |
| GET                    | `/api/v1/extend/source/registry`                                                  |
| POST                   | `/api/v1/extend/source/hooks`                                                     |
| DELETE                 | `/api/v1/extend/source/hooks/:id`                                                 |
| GET                    | `/api/v1/extend/source/hooks/:id/usages`                                          |
| POST                   | `/api/v1/extend/source/routes`                                                    |
| DELETE                 | `/api/v1/extend/source/routes/:name`                                              |
| GET                    | `/api/v1/extend/source/routes/:name/usages`                                       |
| POST                   | `/api/v1/extend/rebuild`                                                          |
| GET                    | `/api/v1/extend/rebuild/latest`                                                   |
| GET                    | `/api/v1/extend/rebuild/:jobId`                                                   |
| GET                    | `/api/v1/extend/history/assets`, `/custom-css`, `/source`                         |
| POST                   | `/api/v1/extend/history/assets/restore`, `/custom-css/restore`, `/source/restore` |
| GET                    | `/api/v1/extend/history/site`                                                     |
| GET                    | `/api/v1/extend/history/site/:jobId`                                              |
| POST                   | `/api/v1/extend/history/site/:jobId/restore`                                      |

See [Extend](/reference/extend/).

## SysOp

All admin.

| Method    | Path                           |
| --------- | ------------------------------ |
| GET       | `/api/v1/sysop/activity`       |
| GET       | `/api/v1/sysop/graph`          |
| GET       | `/api/v1/sysop/ws/session-map` |
| GET       | `/api/v1/sysop/logs/stream`    |
| GET, POST | `/api/v1/sysop/logs/levels`    |

## Webhooks

Called by outside services. Each takes `?tenantId=<site>`. While the feature is off, each answers with the status in the last column and does nothing.

| Method | Path                    | Feature                   | Status while off |
| ------ | ----------------------- | ------------------------- | ---------------- |
| POST   | `/api/v1/hooks/shopify` | Store                     | 200              |
| POST   | `/api/v1/hooks/bunny`   | Video                     | 403              |
| POST   | `/api/v1/hooks/aai`     | Video                     | 403              |
| GET    | `/api/v1/hooks/youtube` | none (subscription check) |                  |
| POST   | `/api/v1/hooks/youtube` | YouTube                   | 204              |

## Routes on the Astro site

The Astro site has its own `/api/` routes. Most pass a call on to the backend.

| Path                                                                                   | Use                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/auth/profile`, `/api/auth/decode`, `/api/auth/login`, `/api/auth/logout`         | Sign-in                                                                                                                                                                                                         |
| `/api/booking/availability`, `hold`, `release`, `confirm`, `cancel`, `list`, `metrics` | Bookings                                                                                                                                                                                                        |
| `/api/shopify/createCart`, `/api/shopify/getProducts`                                  | Store                                                                                                                                                                                                           |
| `/api/sales/list`, `/api/sales/metrics`                                                | Store                                                                                                                                                                                                           |
| `/api/google/oauth/start`, `callback`, `disconnect`                                    | Google sign-in                                                                                                                                                                                                  |
| `/api/bunny/getVideos`                                                                 | Video                                                                                                                                                                                                           |
| `/api/youtube/getVideos`, `/api/youtube/getCurrentBroadcast`                           | YouTube. Public, not cached.                                                                                                                                                                                    |
| `/api/css`                                                                             | Compiles a creative pane's CSS. Body up to 10 MB.                                                                                                                                                               |
| `/api/tailwind`                                                                        | Rebuilds the stylesheet on save.                                                                                                                                                                                |
| `/api/sandbox`                                                                         | Sandbox relay. Actions `preview`, `ast-preview`, `ast-check`, `llm`, `press` (a draft's own requests, each by name) and `renew` (a new token). Needs the `X-Sandbox-Token` header and the `sandbox_sid` cookie. |
| `/api/extend/stamp`                                                                    | Which build is live.                                                                                                                                                                                            |
| `/api/orphan-analysis`                                                                 | Relays the orphan scan. 30-second timeout.                                                                                                                                                                      |

## Related

- [Routes](/reference/routes/)
- [Events](/reference/events/)
- [Roles and permissions](/reference/roles/)
- [Read content over the JSON API](/guides/extend/read-content-over-the-api/)
- [For AI agents](/agents/)
