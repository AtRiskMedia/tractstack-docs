---
title: Site settings
description: What is stored for each site, and who may change it.
type: reference
reader: operator, site owner
sources:
  [
    C-TENANCY-03,
    C-TENANCY-04,
    C-TENANCY-10,
    C-TENANCY-11,
    C-TENANCY-12,
    C-SESSION-11,
    TENANCY FTD "env.json keys",
    TENANCY FTD "brand.json keys",
    TENANCY FTD "Features and modules",
    STORYKEEP FTD,
    MODEL FTD,
    COMMERCE FTD,
    VIDEO FTD,
    01 Contradictions 3,
    fix A2 as built,
    fix A1 as built,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the settings each site stores, the screen that sets each one, and the role that may change it.

Every site has its own config folder, `<GO_BACKEND_PATH>/config/<site-id>/`. Two files in it hold the settings:

- `brand.json`: brand, theme, search and share details, and a few site-wide choices. Set in StoryKeep **Branding** (`/storykeep/branding`).
- `env.json`: secrets, service keys and feature switches. Set in StoryKeep **Advanced** (`/storykeep/advanced`), by setup, and by the Google and YouTube sign-in flows.

Server-wide keys are on [Server settings](/reference/server-settings/).

## Roles

| Role       | Who                                                           |
| ---------- | ------------------------------------------------------------- |
| Editor     | A StoryKeep account with the role `editor`.                   |
| Admin      | A StoryKeep account with the role `admin`.                    |
| Main admin | The one admin account marked as main. It is created at setup. |

An admin may change everything an editor may change. The main admin may change everything. See [Roles and permissions](/reference/roles/).

## `brand.json` keys

| Key                    | Label in StoryKeep                                 | Who may change it     | Notes                                                                                                                                                                                                          |
| ---------------------- | -------------------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`             | **Site URL**                                       | Main admin            | The site's address. Must use `https` (`http` only for `localhost` and `127.0.0.1`). When the site registry lists domains for the site, it must be one of them. Structured data is written only once it is set. |
| `ADMIN_EMAIL`          | **Admin Email**                                    | Main admin            |                                                                                                                                                                                                                |
| `ADMIN_EMAIL_NAME`     | **Admin Email Name**                               | Main admin            | Sender name. Resend counts as connected only when this and `ADMIN_EMAIL` are set.                                                                                                                              |
| `GTAG`                 | **Google Analytics Tag**                           | Admin                 | Loads a Google tag on public pages.                                                                                                                                                                            |
| `TRACTSTACK_HOME_SLUG` | none                                               | Admin                 | Default `HELLO`.                                                                                                                                                                                               |
| `OPEN_DEMO`            | none                                               | Admin                 | Its only effect is a "Demo Mode Enabled" line in `/llms.txt`.                                                                                                                                                  |
| `SCHEDULING`           | none in Branding                                   | Admin                 | Booking rules. Keys below. Switching Bookings on without a time zone asks for one and stores it here.                                                                                                          |
| `SITE_LANG`            | **Site Language**                                  | Editor                | **New in 4.** Default `en`. See [Site language](#site-language).                                                                                                                                               |
| `THEME`                | **Theme**                                          | Editor                | One of the six themes below.                                                                                                                                                                                   |
| `BRAND_COLOURS`        | **Color Preset**                                   | Editor                | The brand colours.                                                                                                                                                                                             |
| `WORDMARK_MODE`        | **Display Mode**                                   | Editor                | `default`, `wordmark`, `logo` or `name` (new in 2.19.0: the logo, if there is one, and `OGTITLE` in the heading font).                                                                                         |
| `BRAND_FONTS`          | **Fonts**                                          | Admin                 | New in 2.19.0. The chosen typefaces. Written only by the fonts screen and `PUT /api/v1/config/fonts`. Absent: the fonts of `custom.css`.                                                                       |
| `SLOGAN`               | **Site Slogan**                                    | Editor                | Up to 142 characters. Also used in the email footer. Optional since 2.18.0, and an empty value clears it.                                                                                                      |
| `FOOTER`               | **Footer Text**                                    | Editor                | Up to 142 characters.                                                                                                                                                                                          |
| `OGTITLE`              | **Open Graph Title**                               | Editor                |                                                                                                                                                                                                                |
| `OGAUTHOR`             | **Open Graph Author**                              | Editor                |                                                                                                                                                                                                                |
| `OGDESC`               | **Open Graph Description**                         | Editor                |                                                                                                                                                                                                                |
| `OGCARD_BG`            | **Social card** background                         | Editor                | New in 2.17.0. A colour as `#rrggbb`. The background of the title card drawn for a page with no share image.                                                                                                   |
| `OGCARD_TEXT`          | **Social card** text                               | Editor                | New in 2.17.0. A colour as `#rrggbb`.                                                                                                                                                                          |
| `OGCARD_LOGO`          | **Draw the Open Graph logo on it**                 | Editor                | New in 2.17.0. `true` or `false`.                                                                                                                                                                              |
| `SOCIALS`              | social links                                       | Editor                |                                                                                                                                                                                                                |
| `LOGO`                 | **Logo**                                           | Editor                | Image up to 1 MB. Stored as `logo.<ext>`.                                                                                                                                                                      |
| `WORDMARK`             | **Wordmark**                                       | Editor                | Image up to 1 MB. Stored as `wordmark.<ext>`.                                                                                                                                                                  |
| `FAVICON`              | **Favicon**                                        | Editor                | Image up to 100 KB. Stored as `favicon.<ext>`.                                                                                                                                                                 |
| `OG`                   | **Open Graph Image**                               | Editor                | 1200 x 630 pixels, up to 3 MB. Stored as `og-v<N>.<ext>`.                                                                                                                                                      |
| `OGLOGO`               | **Open Graph Logo**                                | Editor                | 512 x 512 pixels, up to 1 MB. Stored as `oglogo-v<N>.<ext>`.                                                                                                                                                   |
| `HOME_SLUG`            | **Set as Home Page** (page editor)                 | Editor                | Slug of the home page. Default `hello`.                                                                                                                                                                        |
| `SHOW_SHOPIFY_HELPER`  | none                                               | Editor                |                                                                                                                                                                                                                |
| `STORYKEEPER_KINDS`    | The question on a new site, and **Your StoryKeep** | Admin                 | New in 2.18.0. The kinds of story chosen: `website`, `video`, `bookings`, `youtube`, `store`. Absent: never asked. `[]`: none chosen. It switches nothing on. Not in the public settings.                      |
| `SETUP_SKIPPED`        | **Not for me** in **Your StoryKeep**               | Editor                | New in 2.18.0. The setup steps set aside. Not in the public settings.                                                                                                                                          |
| `KNOWN_RESOURCES`      | **Content** > **Kinds of thing**                   | Editor                | Your content types. Saved to `knownResources.json`.                                                                                                                                                            |
| `DESIGN_LIBRARY`       | **Save Pane to Design Library** (page editor)      | Editor                | Saved designs. Saved to `designLibrary.json`.                                                                                                                                                                  |
| `SITE_INIT`            | none                                               | written by the system | Whether the site has been set up.                                                                                                                                                                              |
| `STYLES_VER`           | none                                               | written by the system | Version of the site stylesheet.                                                                                                                                                                                |

The image keys accept uploads through fields ending in `_BASE64`. These fields are not stored.

Keys that start with `HAS_` and `FEATURE_` are worked out when the settings are read. They are not stored. They tell pages which services are connected and which features are on (for example `HAS_AAI`, `HAS_LLM`, `HAS_BUNNY`, `FEATURE_STORE`). `HAS_AAI` says the AssemblyAI key is set, which transcription needs. `HAS_LLM` says designs and copy can be written: a Claude or an AssemblyAI key is set.

### Themes

`light`, `light-bw`, `light-bold`, `dark`, `dark-bw`, `dark-bold`.

### Colour presets

**Default**, **Monet**, **Dali**, **Hiphop**, **Grey**, **Custom**.

### `SCHEDULING` keys

| Key                 | Value                                                                |
| ------------------- | -------------------------------------------------------------------- |
| `timezone`          | Time zone for bookings. Required before Bookings can be switched on. |
| `bufferGapsMinutes` | Minutes kept free between bookings.                                  |
| `maxLengthMinutes`  | Longest booking in minutes. Default 180.                             |
| `allowRemote`       | Remote bookings allowed.                                             |
| `remoteOnly`        | Remote bookings only.                                                |
| `businessHours`     | Lower-case weekday to `start` and `end` in `HH:MM`.                  |
| `unavailableHours`  | List of `start` and `end` times in RFC 3339.                         |

### Site language

**New in 4.** StoryKeep > **Branding** > **Site Configuration** > **Site Language**.

|                       |                                                                                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Key                   | `SITE_LANG`                                                                                                                                                                                |
| Default               | `en`                                                                                                                                                                                       |
| Who may change it     | Editor or admin                                                                                                                                                                            |
| Format                | A language tag: a 2 or 3 letter language, then an optional 4 letter script, then an optional region of 2 letters or 3 digits. Examples: `en`, `fr`, `fr-CA`, `pt-BR`, `zh-Hant`, `es-419`. |
| Letter case           | Must be as shown. `en-us` and `EN` are refused.                                                                                                                                            |
| Refused               | Variants, extensions and private-use parts (`de-1996`, `en-u-...`, `x-...`).                                                                                                               |
| Error in StoryKeep    | "Enter a language tag such as en, fr or pt-BR"                                                                                                                                             |
| Error from the server | 400, "SITE_LANG must be a language tag, like en, fr or pt-BR"                                                                                                                              |
| Effect                | Written as `<html lang="...">` on every public page. On pages that use the site layout it also sets `og:locale` when a locale can be worked out from the tag.                              |

A site has one language. For what the setting changes and what it leaves in English, see [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/).

### Keys used in structured data

**New in 4.** Public pages carry `WebSite` and `WebPage` structured data, plus `Organization` when `OGAUTHOR` or `OGTITLE` gives a name. They are built from these keys: `SITE_URL`, `OGTITLE`, `OGAUTHOR`, `OGDESC`, `OGLOGO`, `LOGO`, `SOCIALS`. Nothing is written until `SITE_URL` is set. See [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/).

## `env.json` keys

This page lists key names only. Values are secret.

StoryKeep never shows a stored key back. `GET /api/v1/config/advanced` returns only whether each key is set, plus a few values that are not secret. Keys are stored as plain text in `env.json`, with file mode `0600`.

### Set at setup

| Key                   | Holds                                                                  |
| --------------------- | ---------------------------------------------------------------------- |
| `TURSO_ENABLED`       | Whether the site uses a Turso database instead of a local SQLite file. |
| `TURSO_DATABASE_URL`  | Turso database address. Must end in `.turso.io`.                       |
| `TURSO_AUTH_TOKEN`    | Turso token.                                                           |
| `JWT_SECRET`          | Secret that signs sign-in tokens. 64 hexadecimal characters.           |
| `AES_KEY`             | Encryption key. 64 hexadecimal characters.                             |
| `ADMIN_PASSWORD_HASH` | The main admin's password hash (bcrypt).                               |
| `HYDRATION_TOKEN`     | Token given by the setup call.                                         |

The database choice cannot be changed from StoryKeep after setup.

### Set in Advanced > API Integrations

| Key                          | Service                                                                                                                                                                                                                                                                                    | Who may change it |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `AAI_API_KEY`                | AssemblyAI                                                                                                                                                                                                                                                                                 | Main admin        |
| `CLAUDE_API_KEY`             | Claude. Checked with Claude before it is stored; removed with **Remove key** (`REMOVE_CLAUDE_API_KEY` in the request)                                                                                                                                                                      | Main admin        |
| `OPENAI_API_KEY`             | OpenAI. Checked before it is stored; removed with **Remove key** (`REMOVE_OPENAI_API_KEY`)                                                                                                                                                                                                 | Main admin        |
| `GEMINI_API_KEY`             | Google Gemini. Checked before it is stored; removed with **Remove key** (`REMOVE_GEMINI_API_KEY`)                                                                                                                                                                                          | Main admin        |
| `TEXT_SERVICE`               | Which one writes designs and copy: `claude`, `openai`, `gemini` or `aai`, which need a key, or `included`, on a site we host                                                                                                                                                               | Main admin        |
| `TRACTSTACK_SAAS_ENDPOINT`   | Where the site's [host](/guides/operate/multi-site-and-provisioning/#a-sites-host) answers it. Set by the provisioning call (`saasEndpoint`) and by nothing else; only in the file of a site a host set up. Since 2.22.0, in place of `HOSTED_PLAN`, `HOSTED_ENDS_ON` and `HOSTED_OFFLINE` | Nobody            |
| `YOUTUBE_API_KEY`            | YouTube Data API, for reading any public channel in a first draft. Checked with YouTube before it is stored; removed with **Remove key** (`REMOVE_YOUTUBE_API_KEY` in the request)                                                                                                         | Main admin        |
| `BUNNY_API_KEY`              | Bunny Stream                                                                                                                                                                                                                                                                               | Main admin        |
| `BUNNY_LIBRARY_ID`           | Bunny Stream                                                                                                                                                                                                                                                                               | Main admin        |
| `SHOPIFY_STOREFRONT_TOKEN`   | Shopify                                                                                                                                                                                                                                                                                    | Main admin        |
| `SHOPIFY_API_SECRET`         | Shopify                                                                                                                                                                                                                                                                                    | Main admin        |
| `SHOPIFY_STORE_DOMAIN`       | Shopify. Must end in `.myshopify.com`.                                                                                                                                                                                                                                                     | Main admin        |
| `RESEND_API_KEY`             | Resend                                                                                                                                                                                                                                                                                     | Main admin        |
| `GOOGLE_OAUTH_CLIENT_ID`     | Google                                                                                                                                                                                                                                                                                     | Main admin        |
| `GOOGLE_OAUTH_CLIENT_SECRET` | Google                                                                                                                                                                                                                                                                                     | Main admin        |
| `SHOPIFY_API_VERSION`        | Shopify. Format `YYYY-MM`.                                                                                                                                                                                                                                                                 | Admin             |
| `SHOPIFY_ADMIN_SLUG`         | Shopify                                                                                                                                                                                                                                                                                    | Admin             |
| `USER_SETUP_WEBHOOKS`        | Shopify                                                                                                                                                                                                                                                                                    | Admin             |
| `GOOGLE_CALENDAR_ID`         | Google Calendar                                                                                                                                                                                                                                                                            | Admin             |
| `YOUTUBE_PRIVACY_ACCEPTED`   | YouTube                                                                                                                                                                                                                                                                                    | Admin             |

Editors cannot open **Advanced**.

### Set in Advanced > Staging mode

| Key            | What it does                                                                                                                                                                                                                                                                                             | Who may change it |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `STAGING_MODE` | `true` asks search engines not to list the site: see [Keep a staging site out of search engines](/guides/site/site-url-language-and-structured-data/#5-keep-a-staging-site-out-of-search-engines). Not set, or `false`, is off. New in 2.21.0. Also set in "Make it yours", and turned off in the banner | Admin             |

The backend reads `env.json` when it starts. After a change by hand, restart it.

### Written by the system

| Key                                                                                                                                                                                                        | Written when                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `AAI_WEBHOOK_SECRET`                                                                                                                                                                                       | Created once Bunny Stream is connected.         |
| `BUNNY_LIBRARY_NAME`, `BUNNY_LIBRARY_API_KEY`, `BUNNY_READONLY_API_KEY`, `BUNNY_CDN_HOSTNAME`                                                                                                              | Read from the Bunny library when it is saved.   |
| `GOOGLE_ACCESS_TOKEN`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_TOKEN_EXPIRY`                                                                                                                                       | The Google sign-in flow.                        |
| `YOUTUBE_ACCESS_TOKEN`, `YOUTUBE_REFRESH_TOKEN`, `YOUTUBE_TOKEN_EXPIRY`, `YOUTUBE_CHANNEL_ID`, `YOUTUBE_UPLOADS_PLAYLIST_ID`, `YOUTUBE_CHANNEL_TITLE`, `YOUTUBE_CHANNEL_AVATAR`, `YOUTUBE_DISCONNECTED_AT` | **Connect YouTube** and **Disconnect YouTube**. |
| `YOUTUBE_HUB_SECRET`, `YOUTUBE_WEBHOOK_BASE`, `YOUTUBE_WEBSUB_EXPIRES_AT`, `YOUTUBE_WEBSUB_LAST_NOTIFICATION_AT`                                                                                           | YouTube push notifications.                     |

### Set in the YouTube Settings tab

| Key                         | Label                                         |
| --------------------------- | --------------------------------------------- |
| `YOUTUBE_AUTO_IMPORT`       | **Auto-import new uploads**                   |
| `YOUTUBE_AUTO_IMPORT_GROUP` | **Group for auto-imported videos (optional)** |
| `YOUTUBE_TRACK_BROADCASTS`  | **Track live broadcasts**                     |

### Feature switches

| Key               | Label in **Capabilities** | Who may change it |
| ----------------- | ------------------------- | ----------------- |
| `ENABLE_STORE`    | **Store**                 | Admin             |
| `ENABLE_BOOKINGS` | **Bookings**              | Admin             |
| `ENABLE_VIDEO`    | **Video**                 | Admin             |
| `ENABLE_YOUTUBE`  | **YouTube**               | Admin             |

`env.json` also holds `tenantId`, `status` and `databaseType`.

## Features and the services each needs

A feature is on only while its switch is on and every service it needs is connected. Switching a feature on is refused, with the missing services listed, until they are connected. Switching off is always allowed.

| Feature  | Needs                                            |
| -------- | ------------------------------------------------ |
| Store    | Shopify                                          |
| Bookings | Google Calendar, Resend, and a booking time zone |
| Video    | Bunny Stream                                     |
| YouTube  | YouTube                                          |

Services counted as "connected" (modules): `shopify`, `calendar`, `resend`, `bunny`, `aai`, `claude`, `youtube`, `openai`, `gemini`. AI writing needs one of `claude`, `openai`, `gemini` and `aai`, not a switch; `TEXT_SERVICE` says which. On a site that has a host (`TRACTSTACK_SAAS_ENDPOINT`) there is one more, `included`, which needs no key; it is listed there only.

A switch stays stored when a service is disconnected later. The feature then counts as off until the service is connected again. While a feature is off, its API routes and webhooks are refused.

## Related

- [Server settings](/reference/server-settings/)
- [Roles and permissions](/reference/roles/)
- [Files and folders](/reference/files-and-folders/)
- [Set brand, theme and logos](/guides/site/brand-and-theme/)
- [Turn features on and connect services](/guides/site/features-and-services/)
