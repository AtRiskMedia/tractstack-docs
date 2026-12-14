---
title: Commands and scripts
description: The exact commands that install, build, upgrade, remove and maintain Tract Stack.
type: reference
reader: operator, developer
sources:
  [
    C-TENANCY-01,
    C-OPS-01,
    C-OPS-03,
    C-OPS-06,
    C-OPS-08,
    C-OPS-09,
    C-OPS-10,
    C-OPS-17,
    C-OPS-18,
    C-OPS-19,
    C-OPS-20,
    C-QUALITY-06,
    OPS FTD "Commands and flags",
    OPS FTD "Versions",
    QUALITY FTD,
  ]
needs: a shell on the host
checked: 2026-12-13, branch four
---

This page lists every command and script that ships with Tract Stack, with its flags and the versions it needs.

## Installer

```sh
curl -fsSL https://get.tractstack.com | bash
```

When piped like this, the script downloads itself again and runs. You can also run the script file directly:

```sh
./t8k-install.sh --quick
./t8k-install.sh --prod --domain <domain> [--challenge <domain>] [--non-interactive]
./t8k-install.sh --multi --domain <domain> [--challenge <domain>] [--non-interactive]
./t8k-install.sh --dedicated <site-id> --domain <domain> [--challenge <domain>] [--non-interactive]
```

| Flag                    | Effect                                                                                                                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--quick`               | Developer copy in `~/t8k/`. No sudo. Refuses to run if `~/t8k` exists.                                                                                                              |
| `--prod`                | Production single site, site id `default`.                                                                                                                                          |
| `--multi`               | Multi-site server, site id `default`.                                                                                                                                               |
| `--dedicated <site-id>` | Dedicated site. The id is 3 to 12 lowercase letters, digits or `-`, and not `default`.                                                                                              |
| `--domain <domain>`     | The site's domain. Write it as two words: `--domain example.com`.                                                                                                                   |
| `--challenge <domain>`  | Domain used as the DNS challenge alias when the certificate is issued.                                                                                                              |
| `--non-interactive`     | Skips the password prompt for the `t8k` user, adds the code hook examples, and exits instead of falling back to a manual DNS challenge. Also lets a production install run as root. |
| `--help`, `-h`          | Prints the usage text.                                                                                                                                                              |

With no flags, the installer asks. The first menu offers "1) Quick Install (for local development)" and "2) Production Install (to set up a live server)". The second offers "1) Production single-tenant", "2) Production multi-tenant" and "3) Dedicated site".

Production modes need sudo. The installer refuses to run as the `t8k` user. With no flags it refuses to run as root. With flags, a production install refuses root unless `--non-interactive` is given.

The installer checks for: Go 1.25 or later, `node`, `git`, `npm`, `pnpm`, `python3`, the Python package `bs4`, and `socat`. Production also needs `nginx` at `/usr/sbin/nginx`, `pm2` and `systemctl`.

The installer does not check: the Node version, the Go version that `go.mod` asks for, or a C compiler. See [Required versions](#required-versions).

## After a developer copy install

```sh
cd ~/t8k/src/tractstack-go && ./tractstack-go
cd ~/t8k/src/my-tractstack && pnpm dev
```

The site is at `http://localhost:4321`.

## Upgrade

```sh
sudo -i -u t8k /home/t8k/scripts/t8k-upgrade.sh
```

For each site in the ports file, the script shows:

- the installed `astro-tractstack` version against the newest on npm;
- how many packages `pnpm outdated` reports;
- how many commits `tractstack-go` is behind.

Only sites with something behind are offered; the others are listed as "Up to date". You choose a site by number, or `*` for all offered sites. For each chosen site the script:

1. waits while a build is running (the build heartbeat is less than 30 seconds old);
2. saves `package.json`, `pnpm-lock.yaml` and `pnpm-workspace.yaml` to `/home/t8k/backups/upgrade-<time>/<site>/`;
3. runs `pnpm update --latest && pnpm install`, and puts the saved files back if that fails;
4. queues a build with the line `site=<site>,command=build`.

`pnpm update --latest` moves every dependency to its newest release, including past the package's own peer ranges.

## Remove a site

```sh
sudo /home/t8k/scripts/t8k-uninstall.sh site <id> [--non-interactive]
sudo /home/t8k/scripts/t8k-uninstall.sh main [--non-interactive]
sudo /home/t8k/scripts/t8k-uninstall.sh all [--non-interactive]
```

| Argument    | Removes                                                                                                                                            |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site <id>` | The site `<id>`.                                                                                                                                   |
| `main`      | The site `default`.                                                                                                                                |
| `all`       | Every site, then the build watcher units and the `tractstack-go@.service` template, and stops PM2. Refused while `tractstack-saas.service` exists. |
| none        | Shows a menu.                                                                                                                                      |

The uninstaller moves files aside. It does not delete them. A site's folder and its nginx files go to `/home/t8k/removed/<site>-<time>/`.

It leaves in place: `/etc/sudoers.d/t8k-services`, acme.sh with its certificates and secrets, the `t8k` user and `/home/t8k`.

## Rebuild the search tables

```sh
tractstack-go --rebuild-fts
```

Opens every active site without starting a server, refills its search tables from saved content, and prints counts per site. It continues past a site that fails. Run it with the same `.env` and working folder as the server.

## Turn an Astro project into a Tract Stack site

```sh
npx create-tractstack [--examples] [--multi-tenant] [--help]
```

Run it inside an Astro project. It asks only for values the `.env` does not already have: the Go backend address, multi-site yes or no, the site id (multi-site only), the Go backend path, and "Include CodeHook examples? (custom components)".

It writes `.env` with `PUBLIC_GO_BACKEND`, `PUBLIC_TENANTID`, `PRIVATE_GO_BACKEND_PATH` and `PUBLIC_ENABLE_MULTI_TENANT`. It then installs dependencies and runs a first `astro build`. If that build fails it prints "Setup is not finished" and exits with code 1.

It replaces `astro.config.mjs` (or `.ts`) whole. Earlier edits to that file are lost.

| Flag             | Effect                                                                      |
| ---------------- | --------------------------------------------------------------------------- |
| `--examples`     | Adds the example code hook `custom-hero` and `src/custom/CustomHero.astro`. |
| `--multi-tenant` | Sets the site up for a multi-site server.                                   |
| `--help`         | Prints the usage text.                                                      |

The installer runs this command in every mode.

## Build a site by hand (production layout)

A build starts when a file appears in `/home/t8k/state/`. Write a file named `build-<anything>.csv` that holds one line:

```text
site=<site>,command=build
```

| Command                              | What runs                                                                                                                                                                                                                                                        |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command=build`                      | `git pull` and `go build -tags sqlite_fts5` for the backend; `pnpm up astro-tractstack --latest`; `pnpm install`; a release build; then a restart of `tractstack-go@<site>` and `pm2 reload astro-<site>`.                                                       |
| `command=rebuild-frontend,job=<job>` | Written by Extend's **Rebuild site** button. `pnpm install --frozen-lockfile` only when `package.json` or the lock file is newer than the last install, then a release build and `pm2 reload astro-<site>`. No `git pull`, no backend build, no backend restart. |

A failed build leaves the live site in place. A `command=build` writes no job record; its result is in the journal of `t8k-build-watcher.service`. See [The build system](/how-it-works/build-system/).

## Backend: make targets and Go commands

Run these in the `tractstack-go` folder.

| Command                    | Runs                                                        |
| -------------------------- | ----------------------------------------------------------- |
| `make build`               | `go build -tags fts5 -o tractstack-go ./cmd/tractstack-go`  |
| `make run`                 | `make build`, then `./tractstack-go`                        |
| `make clean`               | `go clean` and removes the `tractstack-go` binary           |
| `make fmt`                 | `go fmt ./...`                                              |
| `make check`               | `go vet -tags fts5 ./...`                                   |
| `go test -tags fts5 ./...` | The test suite. The cross-repository test needs `-count=1`. |

### Build tags

| Tag           | Used by                             |
| ------------- | ----------------------------------- |
| `fts5`        | `make` and the tests                |
| `sqlite_fts5` | The installer and the build watcher |

Both turn on SQLite full-text search (FTS5) in the SQLite driver `github.com/mattn/go-sqlite3`.

## Package: `astro-tractstack` scripts

Run these in the `astro-tractstack` repository.

| Script           | Runs                                                 |
| ---------------- | ---------------------------------------------------- |
| `pnpm build`     | Builds the package.                                  |
| `pnpm dev`       | Builds the package and rebuilds on change.           |
| `pnpm format`    | `prettier --write .`                                 |
| `pnpm lint`      | `prettier --check .`                                 |
| `pnpm tsc`       | The type check (no script; the `typescript` binary). |
| `prepublishOnly` | `pnpm format && pnpm tsc && pnpm build`              |

## Required versions

| Tool               | Version                                                             | Where it is set                                                                                               |
| ------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Go                 | 1.26.10                                                             | `tractstack-go/go.mod`. The installer checks only for 1.25 or later.                                          |
| C compiler (cgo)   | any                                                                 | Needed by the SQLite driver and the WebP encoder. Without cgo the SQLite driver builds but fails at run time. |
| Node               | 22.23.4 or later                                                    | `astro-tractstack/package.json`, `engines`                                                                    |
| pnpm               | 9.15.4                                                              | `packageManager` in the `astro-tractstack` repository                                                         |
| `astro-tractstack` | 2.13.0 (Tract Stack 4)                                              | `package.json`                                                                                                |
| Peer packages      | `astro` ^7, `react` ^19, `react-dom` ^19, `@astrojs/react` ^6 or ^7 | `peerDependencies`                                                                                            |

## Known faults

| Fault                       | What happens                                                                                                                                                                                                                                                                                                       | Ledger   |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| Undefined `log` command     | Fixed in Tract Stack 4. A first production install stopped when it added `www-data` to the `t8k` group, at a `log` command the installer did not define (exit code 127). A first install on a clean host is still unverified: the next line runs `usermod` without `sudo` and may stop there when not run as root. | C-OPS-01 |
| Lock file left behind       | After any early exit, `/tmp/t8k-install.lock` stays. The next run refuses with "Another TractStack installation is already running".                                                                                                                                                                               | C-OPS-01 |
| `--domain=<domain>` refused | The usage text shows `--domain=tractstack.com`, but the parser accepts only `--domain <domain>` as two words.                                                                                                                                                                                                      | C-OPS-01 |
| No Cloudflare secrets file  | Without `/root/.secrets/acme/cloudflare.ini` holding a `dns_cloudflare_api_token=` line, the installer exited right after it printed "SSL issuance will use manual challenge". Fixed in Tract Stack 4: an interactive run goes on to the manual DNS TXT challenge; `--non-interactive` still exits there.          | C-OPS-03 |
| Docker image                | The image definition in `pkg/docker` pins Go 1.22.5 and Node 20, below what the code needs. It cannot build.                                                                                                                                                                                                       | C-OPS-17 |

## Related

- [Install modes](/reference/install-modes/)
- [Files and folders](/reference/files-and-folders/)
- [Server settings](/reference/server-settings/)
- [Upgrade](/guides/operate/upgrade/)
- [Remove a site](/guides/operate/uninstall/)
- [The build system](/how-it-works/build-system/)
