---
title: Files and folders
description: Where Tract Stack keeps its code, settings, data, logs and builds on disk.
type: reference
reader: operator
sources:
  [
    C-OPS-01,
    C-OPS-02,
    C-OPS-03,
    C-OPS-05,
    C-OPS-06,
    C-OPS-08,
    C-OPS-10,
    C-OPS-18,
    C-OPS-19,
    C-TENANCY-03,
    C-EXTEND-18,
    C-EXTEND-19,
    OPS FTD "Paths",
    OPS FTD "Units",
    OPS FTD "Ports",
    TENANCY FTD "Tenant files",
    EXTEND FTD "File locations",
    WEBPRESS FTD "Files",
    RENDER FTD,
    MODEL FTD,
    fix real-404 as built,
  ]
needs: a shell on the host
checked: 2026-12-13, branch four
---

This page lists where each part of Tract Stack lives on disk, for a production install and for a developer copy.

## Production tree under `/home/t8k`

Every production install mode uses this layout. The files belong to the `t8k` user.

| Path                                                    | Holds                                                                                                                                                                                                                                        |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/home/t8k/sites/<site>/`                               | One folder per site. The site is `default` for `--prod` and `--multi`.                                                                                                                                                                       |
| `/home/t8k/etc/t8k-ports.conf`                          | Port registry. One line per site.                                                                                                                                                                                                            |
| `/home/t8k/etc/pm2/ecosystem.config.js`                 | PM2 process list.                                                                                                                                                                                                                            |
| `/home/t8k/etc/letsencrypt/live/<domain>/fullchain.pem` | Certificate.                                                                                                                                                                                                                                 |
| `/home/t8k/etc/letsencrypt/live/<domain>/privkey.pem`   | Certificate key.                                                                                                                                                                                                                             |
| `/home/t8k/log/letsencrypt/`                            | Let's Encrypt logs.                                                                                                                                                                                                                          |
| `/home/t8k/log/concierge.heartbeat`                     | Touched every 10 seconds while the build script (`t8k-concierge.sh`) runs. Older than 30 seconds means it is not running.                                                                                                                    |
| `/home/t8k/state/`                                      | Build trigger folder. A file `build-<name>.csv` here starts a build.                                                                                                                                                                         |
| `/home/t8k/scripts/`                                    | A copy of `tractstack-go/pkg/scripts/`: `t8k-install.sh`, `t8k-upgrade.sh`, `t8k-uninstall.sh`, `t8k-concierge.sh`, `extractTailwindWhitelist.py`. Owned by root. Refreshed only when the installer runs again; a build does not refresh it. |
| `/home/t8k/.acme.sh/`                                   | acme.sh.                                                                                                                                                                                                                                     |
| `/home/t8k/.secrets/acme/cloudflare.ini`                | Cloudflare token, copied from `/root/.secrets/acme/cloudflare.ini`. Mode 600.                                                                                                                                                                |
| `/home/t8k/backups/upgrade-<time>/<site>/`              | Package files saved by the upgrade script.                                                                                                                                                                                                   |
| `/home/t8k/removed/<site>-<time>/`                      | A site moved aside by the uninstaller.                                                                                                                                                                                                       |
| `/home/t8k/removed/shared-<time>/`                      | Shared files moved aside when the last site is removed.                                                                                                                                                                                      |

### Ports file format

`/home/t8k/etc/t8k-ports.conf` has one line per site:

```text
<site>=<goPort>,<astroPort>
```

| Mode                               | First Go port | First Astro port |
| ---------------------------------- | ------------- | ---------------- |
| Production single site, multi-site | 10000         | 20000            |
| Dedicated site                     | 10001         | 20001            |

The installer takes the first port not already in the file. It does not check whether a port is free on the host. PM2, the upgrade script and the uninstaller read this file as the list of installed sites.

## Per-site tree

| Path under `/home/t8k/sites/<site>/`    | Holds                                                                |
| --------------------------------------- | -------------------------------------------------------------------- |
| `src/tractstack-go/`                    | Backend source (a git checkout), with its `.env`.                    |
| `src/my-tractstack/`                    | The Astro site, with its `.env`.                                     |
| `bin/tractstack-go`                     | The built backend.                                                   |
| `t8k-go-server/`                        | The backend's data folder (`GO_BACKEND_PATH`). See below.            |
| `jobs/<jobId>.json`, `jobs/<jobId>.log` | One record and log per **Rebuild site** run. The newest 20 are kept. |
| `jobs/latest.json`                      | The most recent rebuild.                                             |

### Inside `src/my-tractstack/`

| Path                               | Holds                                                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `releases/<name>/`                 | Built releases. The live one and the 3 before it are kept.                                                   |
| `dist`                             | Symlink to the live release. A build swaps it in one move.                                                   |
| `releases/.last-install`           | Marks when `pnpm install` last ran.                                                                          |
| `src/generated/buildStamp.ts`      | Which build is live. Written before each build.                                                              |
| `src/custom/`                      | Your own code: `HeaderWidget.astro`, `customHelpers.ts`, `pages/<Name>.astro`. Never overwritten by a build. |
| `src/pages/codehooks/<id>.astro`   | Code hooks.                                                                                                  |
| `src/pages/<route>/[param1].astro` | Collection routes made in Extend.                                                                            |
| `src/pages/404.astro`              | The not-found page.                                                                                          |

At every `astro dev` and `astro build`, the package rewrites the site's code under `src/`, `public/client/` and `tailwind.config.cjs`. Edits to those files are lost, apart from five protected files: `src/generated/buildStamp.ts`, `src/custom/HeaderWidget.astro`, `src/custom/customHelpers.ts`, and the two example files (`src/custom/CustomHero.astro`, `src/pages/codehooks/custom-hero.astro`). `src/pages/404.astro` is not protected.

## Backend data folder (`GO_BACKEND_PATH`)

| Path                                                             | Holds                                                                                                    |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `config/t8k/tenants.json`                                        | Registry of sites: `tenantId`, `domains`, `status` (`inactive`, `reserved` or `active`), `databaseType`. |
| `config/<site>/env.json`                                         | Secrets, service keys and feature switches. See [Site settings](/reference/site-settings/).              |
| `config/<site>/brand.json`                                       | Brand and site-wide settings.                                                                            |
| `config/<site>/knownResources.json`                              | Your content types.                                                                                      |
| `config/<site>/designLibrary.json`                               | Saved pane designs.                                                                                      |
| `config/<site>/tailwindWhitelist.json`                           | Style classes kept in the stylesheet.                                                                    |
| `config/<site>/media/css/frontend.css`                           | The site stylesheet, served at `/media/css/frontend.css`.                                                |
| `config/<site>/media/css/custom.css`                             | Your own CSS, served at `/media/css/custom.css`.                                                         |
| `config/<site>/media/fonts/`                                     | `Inter-Regular.woff2`, `Inter-Bold.woff2`, `Inter-Black.woff2`.                                          |
| `config/<site>/media/images/YYYY-MM/<id>_{1920,1080,600}px.webp` | Uploaded images, in three widths.                                                                        |
| `config/<site>/media/` brand files                               | `logo.<ext>`, `wordmark.<ext>`, `favicon.<ext>`, `og-v<N>.<ext>`, `oglogo-v<N>.<ext>`.                   |
| `config/<site>/custom/`                                          | Files uploaded in Extend, served at `/custom/`.                                                          |
| `config/<site>/extend.json`                                      | Registry of hooks and routes made in Extend.                                                             |
| `config/<site>/extend-history/`                                  | Earlier versions of Extend files.                                                                        |
| `config/<site>/emails/<category>/<name>.json`                    | Your edited email templates.                                                                             |
| `config/<site>/emails/manifest.json`                             | Your email template list.                                                                                |
| `config/<site>/recipes/<category>/<name>.json`                   | Your page recipes, with a manifest.                                                                      |
| `db/<site>/tractstack.db`                                        | The site's SQLite database, when the site does not use Turso.                                            |
| `log/<channel>.log`                                              | Logs, one file per channel. Not rotated.                                                                 |

Social images are stored under `images/og/`, with thumbnails in `images/thumbs/<name>_{1200,600,300}px.webp`.

The Tailwind whitelist is extracted into `config/default/` only.

## Files written outside `/home/t8k`

| Path                                            | Holds                                                            |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| `/etc/systemd/system/tractstack-go@.service`    | Unit template for the backend.                                   |
| `/etc/systemd/system/t8k-build-watcher.path`    | Watches `/home/t8k/state/`.                                      |
| `/etc/systemd/system/t8k-build-watcher.service` | Runs `t8k-concierge.sh` as `t8k`.                                |
| `/etc/nginx/sites-available/t8k-<site>.conf`    | nginx site, linked from `sites-enabled`.                         |
| `/etc/sudoers.d/t8k-services`                   | sudo rules for the `t8k` user. Left in place by the uninstaller. |
| `/tmp/t8k-install.lock`                         | Present while the installer runs.                                |

## Services and processes

| Name                                                     | Kind          | Runs                                               |
| -------------------------------------------------------- | ------------- | -------------------------------------------------- |
| `tractstack-go@<site>`                                   | systemd unit  | The backend for `<site>`.                          |
| `astro-<site>`                                           | PM2 app       | The Astro site for `<site>`.                       |
| `t8k-build-watcher.path` and `t8k-build-watcher.service` | systemd units | Builds, one at a time, for every site on the host. |

Both the unit and the PM2 app start again after a reboot.

## Developer copy layout

`t8k-install.sh --quick` creates:

| Path                       | Holds                                                     |
| -------------------------- | --------------------------------------------------------- |
| `~/t8k/src/tractstack-go/` | Backend source and the built `tractstack-go`.             |
| `~/t8k/src/my-tractstack/` | The Astro site.                                           |
| `~/t8k/t8k-go-server/`     | The backend's data folder, with the same layout as above. |

There are no services, no nginx and no ports file.

## Related

- [Install modes](/reference/install-modes/)
- [Commands and scripts](/reference/commands/)
- [Server settings](/reference/server-settings/)
- [Site settings](/reference/site-settings/)
- [Watch a running site](/guides/operate/monitor/)
- [Back up and restore](/guides/operate/back-up-and-restore/)
