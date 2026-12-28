---
title: Server settings
description: Which environment keys the Go backend and the Astro site read, with their defaults and effects.
type: reference
reader: operator
sources:
  [
    C-OPS-03,
    C-OPS-08,
    C-OPS-09,
    C-OPS-10,
    C-OPS-11,
    C-QUALITY-06,
    C-TENANCY-02,
    C-TENANCY-06,
    C-TENANCY-13,
    C-ANALYTICS-14,
    C-EXTEND-20,
    C-EXTEND-25,
    TENANCY FTD "Env",
    OPS FTD "Env keys",
    ANALYTICS FTD,
    COMMERCE FTD "Server env",
    VIDEO FTD "Server env",
    EXTEND FTD,
    SESSION FTD,
  ]
needs: a shell on the host
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the environment keys that the Go backend (`tractstack-go`) and the Astro site read. Per-site settings such as brand and service keys are on [Site settings](/reference/site-settings/).

## How the Go backend reads its settings

- The backend reads `.env` from its working folder. Real environment variables win over the file.
- Every key has a built-in default. A line can be deleted to keep the default.
- A value that does not parse (a whole number, `true`/`false`, or a duration such as `30s`, `5m`, `1h`) stops the server at start-up. The error names the key. Secret values are hidden in the message.
- The server checks its whole configuration and binds its port before it does any other work.
- `tractstack-go/env.example` lists every key with its default. A test (`TestEnvExampleMatchesCode`) fails when that file and the code disagree.

## Go backend `.env`

### Server

| Key                    | Default           | Effect                                                                                                                         |
| ---------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `GO_BACKEND_PATH`      | `~/t8k-go-server` | Data folder: site config, databases and logs.                                                                                  |
| `PORT`                 | `8080`            | Port the server listens on.                                                                                                    |
| `BIND_ADDRESS`         | `127.0.0.1`       | Address the server binds to. `0.0.0.0` accepts outside connections.                                                            |
| `SERVER_READ_TIMEOUT`  | `30s`             | Read timeout.                                                                                                                  |
| `SERVER_WRITE_TIMEOUT` | `120s`            | Write timeout.                                                                                                                 |
| `SERVER_IDLE_TIMEOUT`  | `120s`            | Idle timeout.                                                                                                                  |
| `GIN_MODE`             | not set           | Read at start-up by the web framework (Gin).                                                                                   |
| `LOG_VERBOSITY`        | `WARN`            | Log level: `TRACE`, `DEBUG`, `INFO`, `WARN` or `ERROR`. Queries slower than `SLOW_QUERY_THRESHOLD` go to the `slow-query` log. |

### HTTPS

| Key             | Default | Effect                                          |
| --------------- | ------- | ----------------------------------------------- |
| `SSL_ENABLED`   | `false` | Serve HTTPS with the certificate and key below. |
| `SSL_CERT_PATH` | not set | Path to the certificate file (`fullchain.pem`). |
| `SSL_KEY_PATH`  | not set | Path to the private key file (`privkey.pem`).   |

A production install sets `SSL_ENABLED=true`, the two paths in the site's own folder (`/home/t8k/sites/<site>/certs/`), and `BIND_ADDRESS=0.0.0.0`. The backend looks at the two files at most every 10 seconds, when a connection arrives, and loads them again when they have changed: a renewed certificate is served without a restart.

### Many sites on one server

| Key                       | Default | Effect                                                                                                                                                                                                                                                                                           |
| ------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ENABLE_MULTI_TENANT`     | `false` | Serve several sites. The site comes from the `X-Tenant-ID` header or `?tenantId=`. Extend is refused when this is `true`.                                                                                                                                                                        |
| `MAX_TENANTS`             | `0`     | Most sites allowed. `0` means no limit. A multi-site install sets `100`.                                                                                                                                                                                                                         |
| `PROVISIONING_SECRET`     | empty   | When set, `POST /api/v1/setup/initialize` requires it in the `X-Provisioning-Secret` header. When empty on a multi-site server, only the site `default` can be set up. A site that has a [host](/guides/operate/multi-site-and-provisioning/#a-sites-host) sends it to that host with each call. |
| `SETUP_CODE`              | empty   | The one-time code a production installer writes and prints. When it is set and `PROVISIONING_SECRET` is empty, the first-run setup of `default` must present it (`setupCode` in the request), and it works once. Empty: no code is asked for.                                                    |
| `MAX_SESSIONS_PER_TENANT` | `1000`  | Most open live-update streams per site. Above it the stream request answers 429.                                                                                                                                                                                                                 |

### Database pool (per site database)

| Key                            | Default | Effect                                                                                                          |
| ------------------------------ | ------- | --------------------------------------------------------------------------------------------------------------- |
| `DB_MAX_OPEN_CONNS`            | `40`    | Most open connections per site database. `0` means no limit. Past the cap, requests wait for a free connection. |
| `DB_MAX_IDLE_CONNS`            | `10`    | Most idle connections kept.                                                                                     |
| `DB_CONN_MAX_LIFETIME_MINUTES` | `15`    | Minutes a connection may be reused before it is closed.                                                         |
| `DB_CONN_MAX_IDLE_MINUTES`     | `5`     | Minutes a connection may stay idle before it is closed.                                                         |
| `SLOW_QUERY_THRESHOLD`         | `500ms` | Queries slower than this are logged.                                                                            |

### Live updates (server-sent events)

| Key                              | Default | Effect                                                                              |
| -------------------------------- | ------- | ----------------------------------------------------------------------------------- |
| `SSE_CONNECTION_TIMEOUT_MINUTES` | `30`    | Minutes a stream stays open before it is cycled. Must be greater than 0.            |
| `SSE_HEARTBEAT_INTERVAL_SECONDS` | `30`    | Seconds between heartbeats. Must be greater than 0. A multi-site install sets `60`. |

### Caches

| Key                           | Default | Effect                                                                  |
| ----------------------------- | ------- | ----------------------------------------------------------------------- |
| `CONTENT_CACHE_TTL_HOURS`     | `24`    | Hours content stays cached.                                             |
| `USER_STATE_TTL_HOURS`        | `168`   | Hours a visitor's state stays in server memory without activity.        |
| `HTML_CHUNK_TTL_HOURS`        | `1`     | Hours rendered pane HTML stays cached.                                  |
| `ANALYTICS_BIN_TTL_DAYS`      | `28`    | Days analytics bins stay cached.                                        |
| `CURRENT_HOUR_TTL_MINUTES`    | `5`     | Minutes the current hour's analytics stay fresh.                        |
| `REPOSITORY_CLEANUP_INTERVAL` | `30`    | Minutes between cache cleanup passes. Must be greater than 0.           |
| `REPOSITORY_CLEANUP_VERBOSE`  | `false` | Print a cache report per site to standard output on every cleanup pass. |

### Analytics, search and sandbox

| Key                 | Default | Effect                                                                                                                                                                                        |
| ------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `EXPOSE_ANALYTICS`  | `false` | When `true`, every `/api/v1/analytics/*` route answers without sign-in. This lets the `epinet` code hook show data to visitors. It also makes the dashboard totals and the lead count public. |
| `COLLECTION_ROUTES` | empty   | Resource category slugs, comma-separated. Resources in these categories appear in site search. Applies to every site the process serves.                                                      |
| `SANDBOX_SECRET`    | empty   | Secret that lets the Astro site's `/sandbox` call the backend for its visitors. Must match `PRIVATE_SANDBOX_SECRET`. Accepted only when `ENABLE_MULTI_TENANT` is `false`.                     |

### Extend history

| Key                         | Default | Effect                                             |
| --------------------------- | ------- | -------------------------------------------------- |
| `EXTEND_FILE_HISTORY_SLOTS` | `3`     | Earlier versions kept per Extend file. At least 1. |
| `EXTEND_SITE_HISTORY_SLOTS` | `3`     | Whole-design restore points kept. At least 1.      |

### Shopify

| Key                                       | Default | Effect                                             |
| ----------------------------------------- | ------- | -------------------------------------------------- |
| `SHOPIFY_RECONCILE_INTERVAL_HOURS`        | `48`    | Hours between full product checks against Shopify. |
| `SHOPIFY_RECONCILE_STARTUP_DELAY_MINUTES` | `48`    | Minutes after start-up before the first check.     |
| `SHOPIFY_DATA_TTL`                        | `5`     | Minutes Shopify data stays cached.                 |
| `SHOPIFY_REQUEST_TIMEOUT`                 | `30s`   | Shopify request timeout.                           |

### Bookings and Google

| Key                                 | Default | Effect                                                  |
| ----------------------------------- | ------- | ------------------------------------------------------- |
| `BOOKING_HOLD_TIMEOUT_MINUTES`      | `50`    | Minutes a pending booking is held.                      |
| `GOOGLE_OAUTH_REFRESH_LEAD_MINUTES` | `10`    | Minutes before expiry that Google tokens are refreshed. |
| `GOOGLE_OAUTH_REFRESH_RETRIES`      | `3`     | Token refresh attempts.                                 |
| `GOOGLE_OAUTH_REFRESH_BACKOFF_BASE` | `2s`    | First wait between refresh attempts.                    |
| `GOOGLE_OAUTH_REFRESH_BACKOFF_MAX`  | `30s`   | Longest wait between refresh attempts.                  |
| `GOOGLE_OAUTH_HTTP_TIMEOUT`         | `15s`   | Google token request timeout.                           |
| `GOOGLE_CALENDAR_HTTP_TIMEOUT`      | `20s`   | Google Calendar request timeout.                        |
| `GOOGLE_OAUTH_STATE_TTL_MINUTES`    | `10`    | Minutes a Google sign-in state token stays valid.       |

### Video (Bunny Stream and AssemblyAI transcripts)

| Key                                     | Default | Effect                                                                   |
| --------------------------------------- | ------- | ------------------------------------------------------------------------ |
| `BUNNY_REQUEST_TIMEOUT`                 | `30s`   | Bunny request timeout.                                                   |
| `BUNNY_PROBE_TIMEOUT`                   | `15s`   | Time to first byte allowed when probing a media address.                 |
| `BUNNY_UPLOAD_SIGNATURE_LIFETIME_HOURS` | `24`    | Hours an upload signature stays valid.                                   |
| `BUNNY_WEBHOOK_EVENT_RETENTION_DAYS`    | `7`     | Days recorded Bunny webhook event ids are kept.                          |
| `AAI_TRANSCRIPT_REQUEST_TIMEOUT`        | `60s`   | AssemblyAI transcript request timeout. Transcription only.               |
| `VIDEO_PIPELINE_TICK`                   | `60s`   | How often the video pipeline looks for due jobs. Must be greater than 0. |
| `VIDEO_PIPELINE_STARTUP_DELAY`          | `30s`   | Delay after start-up before the first pass.                              |
| `VIDEO_PIPELINE_BACKOFF_BASE`           | `60s`   | Wait after a job's first temporary failure. Doubles each time.           |
| `VIDEO_PIPELINE_BACKOFF_CAP`            | `30m`   | Longest wait between two tries of a failing job.                         |
| `VIDEO_PIPELINE_MAX_ATTEMPTS`           | `8`     | Temporary failures after which a job is marked as an error.              |
| `VIDEO_PIPELINE_BATCH_SIZE`             | `25`    | Most due jobs handled in one pass per site.                              |

### YouTube

| Key                                       | Default  | Effect                                                                                 |
| ----------------------------------------- | -------- | -------------------------------------------------------------------------------------- |
| `YOUTUBE_REQUEST_TIMEOUT`                 | `30s`    | YouTube request timeout.                                                               |
| `YOUTUBE_RECONCILE_INTERVAL_HOURS`        | `6`      | Hours between refreshes of every imported video.                                       |
| `YOUTUBE_RECONCILE_STARTUP_DELAY_MINUTES` | `10`     | Minutes after start-up before the first refresh.                                       |
| `YOUTUBE_UPLOADS_INDEX_TTL_MINUTES`       | `10`     | Minutes a channel's cached upload list is used.                                        |
| `YOUTUBE_REVOKED_PURGE_DAYS`              | `30`     | Days after access is removed at Google before imported videos are deleted.             |
| `YOUTUBE_BROADCAST_POLL_INTERVAL`         | `60s`    | How often live broadcasts are read, for sites that track them. Must be greater than 0. |
| `YOUTUBE_BROADCAST_FRESH_FOR`             | `3m`     | How long stored live statuses are trusted after a complete pass.                       |
| `YOUTUBE_WEBSUB_LEASE_SECONDS`            | `432000` | Lease asked of YouTube for push notifications, in seconds.                             |
| `YOUTUBE_WEBSUB_RENEW_LEAD_HOURS`         | `48`     | Hours before a push subscription expires that it is renewed.                           |
| `YOUTUBE_NEW_UPLOAD_DAYS`                 | `7`      | Days after publishing that an upload not yet imported is marked new.                   |

## What each install writes to the Go `.env`

| Install                                                | Keys written                                                                                                                                                                               |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Developer copy (`--quick`)                             | `GO_BACKEND_PATH` only. The server listens on `127.0.0.1:8080`. With `--non-interactive` (the Docker image) the file also sets `PORT=8080`, `BIND_ADDRESS=0.0.0.0` and `GIN_MODE=release`. |
| Production (`--prod`, `--multi`, `--dedicated`)        | `GO_BACKEND_PATH` (the site's `t8k-go-server/` folder), `PORT` (the site's Go port), `GIN_MODE=release`, `SSL_ENABLED=true`, `SSL_CERT_PATH`, `SSL_KEY_PATH`, `BIND_ADDRESS=0.0.0.0`.      |
| Production single site and dedicated                   | Also `ENABLE_MULTI_TENANT=false`.                                                                                                                                                          |
| Multi-site (`--multi`)                                 | Also `ENABLE_MULTI_TENANT=true`, `MAX_TENANTS=100`, `MAX_SESSIONS_PER_TENANT=1000`, `SSE_HEARTBEAT_INTERVAL_SECONDS=60`.                                                                   |
| Multi-site and dedicated                               | Also `PROVISIONING_SECRET`, copied from `/home/t8k/src/tractstack-saas/.env` when that file exists.                                                                                        |
| Any production install that got no provisioning secret | Also `SETUP_CODE`, a new one-time code, printed at the end of the install.                                                                                                                 |

## Astro site `.env`

| Key                              | Default         | Effect                                                                                                                                                                                                                                                 |
| -------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PUBLIC_GO_BACKEND`              | none (required) | Address of the Go backend, for example `http://localhost:8080`. Must be `http` or `https` and must not end in `/`. If it is unset or invalid, `astro dev` and `astro build` stop. Visitors' browsers call this address directly.                       |
| `PUBLIC_TENANTID`                | `default`       | Site id this front end serves.                                                                                                                                                                                                                         |
| `PUBLIC_ENABLE_MULTI_TENANT`     | `false`         | `true` on a multi-site server. The site is then worked out from the request's hostname.                                                                                                                                                                |
| `PRIVATE_GO_BACKEND_PATH`        | none            | Path to the Go data folder. Used to serve `/media/` and `/custom/` files under `astro dev`.                                                                                                                                                            |
| `PRIVATE_SANDBOX_SECRET`         | not set         | Turns on `/sandbox` on a single-site install. Must match the backend's `SANDBOX_SECRET`. The values `true` and `false` do not count.                                                                                                                   |
| `PRIVATE_SANDBOX_DAILY_AI_CALLS` | `300`           | Calls the sandbox editor's other tools may make in 24 hours. Drafts and their changes have [limits of their own](/guides/operate/sandbox/#limits). `0` means no limit. The count lives in the memory of one Astro process and resets when it restarts. |
| `PRIVATE_SANDBOX_ADDRESS_HEADER` | `x-real-ip`     | The request header that holds a visitor's network address, for the sandbox's limit by address. Set it behind a CDN. New in 2.19.0.                                                                                                                     |

`npx create-tractstack` writes the first four keys. The developer copy sets `PUBLIC_GO_BACKEND=http://localhost:8080`, `PUBLIC_TENANTID=default`, `PUBLIC_ENABLE_MULTI_TENANT=false` and `PRIVATE_GO_BACKEND_PATH=~/t8k/t8k-go-server/`.

## Process environment (production)

| Key                                    | Set by                                        | Effect                                                                                                                  |
| -------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `NODE_ENV`, `HOST`                     | installer (the `tractstack-astro@` unit)      | Node mode for the Astro server, and the address it listens on (`127.0.0.1`).                                            |
| `PORT`                                 | installer (`/home/t8k/sites/<site>/site.env`) | The port the Astro server listens on. Code hooks are fetched from this address.                                         |
| `PATH`                                 | installer (`/home/t8k/etc/t8k-build.env`)     | Where the build watcher, a site's build and the Astro servers find `node`, `pnpm` and `go`. Written on every install.   |
| `CF_Token`, `CF_Account_ID`            | installer, for acme.sh, as root               | Read from `dns_cloudflare_api_token` and, when it is there, `dns_cloudflare_account_id` in the Cloudflare secrets file. |
| `T8K_HOME`, `SYSTEMD_DIR`, `NGINX_DIR` | tests only                                    | Let the scripts' tests point at a scratch folder.                                                                       |

## Integration options

In `astro.config.mjs`:

```js
tractstack({ includeExamples, enableMultiTenant });
```

| Option              | Effect                                                            |
| ------------------- | ----------------------------------------------------------------- |
| `includeExamples`   | Adds the example code hook `custom-hero`.                         |
| `enableMultiTenant` | Adds `src/middleware.ts`, which picks the site from the hostname. |

The integration requires `output: 'server'` and an adapter. `npx create-tractstack` sets `@astrojs/node` in standalone mode.

## Names that no code reads

Older docs named these keys. No code in Tract Stack 4 reads them. Setting them has no effect.

`DB_TYPE`, `DB_PATH`, `ENABLE_WAL_MODE`, `SQLITE_*`, `ENABLE_TURSO`, `TURSO_SYNC_INTERVAL`, `PUBLIC_ENABLE_BUNNY`, `AAI_API_ENDPOINT`, `AAI_DEBUG`.

The database choice and the Turso keys are per site, in `env.json`. See [Site settings](/reference/site-settings/).

## Related

- [Site settings](/reference/site-settings/)
- [Install modes](/reference/install-modes/)
- [Files and folders](/reference/files-and-folders/)
- [Limits](/reference/limits/)
- [The caches, and why they cannot go stale](/how-it-works/caches/)
