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
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists where each part of Tract Stack lives on disk, for a production install and for a developer copy.

## Production tree under `/home/t8k`

Every production install mode uses this layout. The files belong to the `t8k` user.

| Path                                | Holds                                                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `/home/t8k/sites/<site>/`           | One folder per site. The site is `default` for `--prod` and `--multi`.                                                    |
| `/home/t8k/etc/t8k-ports.conf`      | Port registry. One line per site.                                                                                         |
| `/home/t8k/etc/t8k-build.env`       | Where builds and the Astro servers find their tools: the `PATH` the installer writes on every install.                    |
| `/home/t8k/log/concierge.heartbeat` | Touched every 10 seconds while the build script (`t8k-concierge.sh`) runs. Older than 30 seconds means it is not running. |
| `/home/t8k/state/`                  | Build trigger folder. A file `build-<name>.csv` here starts a build.                                                      |
| `/home/t8k/backups/upgrade-<time>/` | Where the upgrade script writes a build trigger before it moves it into the state folder.                                 |
| `/home/t8k/removed/<site>-<time>/`  | A site moved aside by the uninstaller.                                                                                    |
| `/home/t8k/removed/shared-<time>/`  | Shared files moved aside when the last site is removed.                                                                   |

### Ports file format

`/home/t8k/etc/t8k-ports.conf` has one line per site:

```text
<site>=<goPort>,<astroPort>
```

| Mode                               | First Go port | First Astro port |
| ---------------------------------- | ------------- | ---------------- |
| Production single site, multi-site | 10000         | 20000            |
| Dedicated site                     | 10001         | 20001            |

The installer takes the first port that is not in the file and that nothing on the host listens on. The upgrade script and the uninstaller read this file as the list of installed sites.

## Per-site tree

| Path under `/home/t8k/sites/<site>/`       | Holds                                                                                                                |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `src/tractstack-go/`                       | Backend source (a git checkout), with its `.env`.                                                                    |
| `src/my-tractstack/`                       | The Astro site, with its `.env`.                                                                                     |
| `bin/tractstack-go`                        | The built backend.                                                                                                   |
| `t8k-go-server/`                           | The backend's data folder (`GO_BACKEND_PATH`). See below.                                                            |
| `jobs/<jobId>.json`, `jobs/<jobId>.log`    | One record and log per **Rebuild site** run. The newest 20 are kept.                                                 |
| `jobs/latest.json`                         | The most recent rebuild.                                                                                             |
| `src/pnpm-store/`                          | The site's own package store. No file in the site's `node_modules` is shared with another site.                      |
| `certs/fullchain.pem`, `certs/privkey.pem` | The site's certificate and key, copied here by the renewal hook. Mode 700 folder; the Go server and nginx read them. |
| `site.env`                                 | The Astro server's `PORT` and the site's domain (`T8K_DOMAIN`). The Astro unit loads it.                             |
| `build-request.env`                        | Written by the build watcher's script for one build, and removed after it: what the boxed build step is to build.    |

### Inside `src/my-tractstack/`

| Path                                            | Holds                                                                                                                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `releases/<name>/`                              | Built releases. The three newest are kept, and the live one.                                                                                                        |
| `dist`                                          | Symlink to the live release. A build swaps it in one move.                                                                                                          |
| `releases/.last-install`                        | Marks when `pnpm install` last ran.                                                                                                                                 |
| `.t8k/build.log`, `.t8k/tailwindWhitelist.json` | Left by a build for the build watcher's script: the build's output, and the Tailwind whitelist it then installs into the data folder.                               |
| `pnpm-workspace.yaml`                           | Holds `storeDir: ../pnpm-store`, which gives the site its own package store, and allows esbuild's build script (pnpm 12 fails an install that leaves it undecided). |
| `src/generated/buildStamp.ts`                   | Which build is live. Written before each build.                                                                                                                     |
| `src/custom/`                                   | Your own code: `HeaderWidget.astro`, `customHelpers.ts`, `pages/<Name>.astro`. Never overwritten by a build.                                                        |
| `src/pages/codehooks/<id>.astro`                | Code hooks.                                                                                                                                                         |
| `src/pages/<route>/[param1].astro`              | Collection routes made in Extend.                                                                                                                                   |
| `src/pages/404.astro`                           | The not-found page.                                                                                                                                                 |

At every `astro dev` and `astro build`, the package rewrites the site's code under `src/`, `public/client/` and `tailwind.config.cjs`. Edits to those files are lost, apart from six protected files: `src/generated/buildStamp.ts`, `src/custom/sandbox.ts` (new in 2.19.0), `src/custom/HeaderWidget.astro`, `src/custom/customHelpers.ts`, and the two example files (`src/custom/CustomHero.astro`, `src/pages/codehooks/custom-hero.astro`). `src/pages/404.astro` is not protected.

## Backend data folder (`GO_BACKEND_PATH`)

| Path                                                             | Holds                                                                                                                                        |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `config/t8k/tenants.json`                                        | Registry of sites: `tenantId`, `domains`, `status` (`inactive`, `reserved` or `active`), `databaseType`.                                     |
| `config/<site>/env.json`                                         | Secrets, service keys and feature switches. See [Site settings](/reference/site-settings/).                                                  |
| `config/<site>/brand.json`                                       | Brand and site-wide settings.                                                                                                                |
| `config/<site>/knownResources.json`                              | Your content types.                                                                                                                          |
| `config/<site>/designLibrary.json`                               | Saved pane designs.                                                                                                                          |
| `config/<site>/tailwindWhitelist.json`                           | Style classes kept in the stylesheet.                                                                                                        |
| `config/<site>/media/css/frontend.css`                           | The site stylesheet, served at `/media/css/frontend.css`.                                                                                    |
| `config/<site>/media/css/custom.css`                             | Your own CSS, served at `/media/css/custom.css`.                                                                                             |
| `config/<site>/media/css/fonts.css`                              | The fonts chosen in Branding. Absent until a choice is made. Rewritten at each choice. New in 2.19.0.                                        |
| `config/<site>/media/fonts/`                                     | `Inter-Regular.woff2`, `Inter-Bold.woff2`, `Inter-Black.woff2`, and the files of chosen and added fonts.                                     |
| `config/<site>/fonts.json`                                       | The fonts this site added. New in 2.19.0.                                                                                                    |
| `config/<site>/builds/<id>/`                                     | A draft that is being made: small copies of the pictures that were read. Readable by the server only. Deleted with the draft. New in 2.19.0. |
| `config/<site>/media/images/YYYY-MM/<id>_{1920,1080,600}px.webp` | Uploaded images, in three widths.                                                                                                            |
| `config/<site>/media/` brand files                               | `logo.<ext>`, `wordmark.<ext>`, `favicon.<ext>`, `og-v<N>.<ext>`, `oglogo-v<N>.<ext>`.                                                       |
| `config/<site>/custom/`                                          | Files uploaded in Extend, served at `/custom/`.                                                                                              |
| `config/<site>/extend.json`                                      | Registry of hooks and routes made in Extend.                                                                                                 |
| `config/<site>/extend-history/`                                  | Earlier versions of Extend files.                                                                                                            |
| `config/<site>/emails/<category>/<name>.json`                    | Your edited email templates.                                                                                                                 |
| `config/<site>/emails/manifest.json`                             | Your email template list.                                                                                                                    |
| `config/<site>/recipes/<category>/<name>.json`                   | Your page recipes, with a manifest.                                                                                                          |
| `db/<site>/tractstack.db`                                        | The site's SQLite database, when the site does not use Turso.                                                                                |
| `log/<channel>.log`                                              | Logs, one file per channel. Not rotated.                                                                                                     |

Social images are stored under `images/og/`, with thumbnails in `images/thumbs/<name>_{1200,600,300}px.webp`.

The Tailwind whitelist is extracted into `config/default/` only.

## Files written outside `/home/t8k`

| Path                                            | Holds                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/etc/systemd/system/tractstack-go@.service`    | Unit template for the backend.                                                                                                                                                                                                                                                         |
| `/etc/systemd/system/tractstack-astro@.service` | Unit template for a site's Astro server.                                                                                                                                                                                                                                               |
| `/etc/systemd/system/tractstack-build@.service` | Unit template for a site's build step.                                                                                                                                                                                                                                                 |
| `/etc/systemd/system/t8k-build-watcher.path`    | Watches `/home/t8k/state/`.                                                                                                                                                                                                                                                            |
| `/etc/systemd/system/t8k-build-watcher.service` | Runs `t8k-concierge.sh` as `t8k`.                                                                                                                                                                                                                                                      |
| `/etc/nginx/sites-available/t8k-<site>.conf`    | nginx site, linked from `sites-enabled`.                                                                                                                                                                                                                                               |
| `/etc/sudoers.d/t8k-services`                   | sudo rules for the `t8k` user: restart a site's two servers, start a site's build, reload nginx. Left in place by the uninstaller unless you ask.                                                                                                                                      |
| `/usr/local/lib/t8k/`                           | A copy of `tractstack-go/pkg/scripts/`: `t8k-install.sh`, `t8k-upgrade.sh`, `t8k-uninstall.sh`, `t8k-concierge.sh`, `t8k-site-build.sh`, `extractTailwindWhitelist.py`. Every part of the path is root's. A build does not refresh it; the upgrade script says when it is out of date. |
| `/etc/t8k/certs/<domain>/`                      | The key and certificate as acme.sh keeps and renews them. Root only.                                                                                                                                                                                                                   |
| `/etc/t8k/cert-hook.sh`                         | Run by acme.sh after each renewal: copies the two files into the site's `certs` folder as the `t8k` user and reloads nginx.                                                                                                                                                            |
| `/root/.acme.sh/`                               | acme.sh, installed for root. It holds the saved Cloudflare token.                                                                                                                                                                                                                      |
| `/root/.secrets/acme/cloudflare.ini`            | Your Cloudflare token file. The installer reads it and makes no copy.                                                                                                                                                                                                                  |
| `/tmp/t8k-install.lock`                         | Present while the installer runs. Removed however the installer ends.                                                                                                                                                                                                                  |

## Services and processes

| Name                                                     | Kind          | Runs                                                 |
| -------------------------------------------------------- | ------------- | ---------------------------------------------------- |
| `tractstack-go@<site>`                                   | systemd unit  | The backend for `<site>`.                            |
| `tractstack-astro@<site>`                                | systemd unit  | The Astro site for `<site>`.                         |
| `tractstack-build@<site>`                                | systemd unit  | One build of `<site>`, started by the build watcher. |
| `t8k-build-watcher.path` and `t8k-build-watcher.service` | systemd units | Builds, one at a time, for every site on the host.   |

The Go and Astro units start again after a reboot. They restart 5 seconds after they stop, and give up after 10 starts in 5 minutes.

Each of the three site units runs in a box: of everything under `/home`, `/root` and `/run/user` it sees only what is listed here, it sees no other site's processes, and it cannot use `sudo`.

| Unit                      | Sees                                                                                               | Limits                                   |
| ------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `tractstack-go@<site>`    | `/home/t8k/sites/<site>/` and `/home/t8k/state/`, read and write; `/home/t8k/log/`, read-only      | 512 MB, 256 processes, one core          |
| `tractstack-astro@<site>` | `/home/t8k/sites/<site>/src/my-tractstack/`, read-only                                             | 512 MB, 128 processes, one core          |
| `tractstack-build@<site>` | the site's `src/my-tractstack/` and `src/pnpm-store/`, read and write; the Go templates, read-only | 4 GB, 256 processes, two cores, one hour |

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
