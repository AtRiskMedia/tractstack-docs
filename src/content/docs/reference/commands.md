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
checked: 2026-12-20, branch installer
---

This page lists every command and script that ships with Tract Stack, with its flags and the versions it needs.

## Installer

```sh
curl -fsSL https://get.tractstack.com | bash
```

When piped like this, the script downloads itself again and runs; the downloaded copy deletes itself when it ends. You can also run the script file directly:

```sh
./t8k-install.sh --quick [--examples] [--non-interactive]
./t8k-install.sh --prod --domain <domain> [--challenge <domain>] [--examples] [--standby] [--non-interactive]
./t8k-install.sh --multi --domain <domain> [--challenge <domain>] [--examples] [--standby] [--non-interactive]
./t8k-install.sh --dedicated <site-id> --domain <domain> [--challenge <domain>] [--examples] [--standby] [--non-interactive]
```

| Flag                    | Effect                                                                                                                                                                                       |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--quick`               | Developer copy in `~/t8k/`. No sudo, except to install missing tools on Debian 13 when you say yes. Refuses to run if `~/t8k` exists. Works on any system, and needs no terminal.            |
| `--prod`                | Production single site, site id `default`. Debian only.                                                                                                                                      |
| `--multi`               | Multi-site server, site id `default`. Debian only.                                                                                                                                           |
| `--dedicated <site-id>` | Dedicated site. Debian only. The id is 3 to 12 characters: lowercase letters and digits, with `-` only between the first and the last, and not `default`.                                    |
| `--domain <domain>`     | The site's domain: lowercase letters, digits, `-` and `.`.                                                                                                                                   |
| `--challenge <domain>`  | Domain used as the DNS challenge alias when the certificate is issued.                                                                                                                       |
| `--examples`            | Includes the example components (CodeHooks). Without it they are left out.                                                                                                                   |
| `--standby`             | For a copy of a live site on another server. Skips the check that the domain reaches this server; the end-of-install check asks this server itself.                                          |
| `--non-interactive`     | Skips the password prompt for the `t8k` user. Also lets a production install run as root. With `--quick` (the Docker image uses it) the Go server listens on `0.0.0.0:8080` in release mode. |
| `--help`, `-h`          | Prints the usage text.                                                                                                                                                                       |

`--dedicated`, `--domain` and `--challenge` take their value as the next word or as `--flag=value`.

With no flags, the installer asks. The first menu offers "1) Quick Install (for local development)" and "2) Production Install (to set up a live server)". The second offers "1) Production single-tenant", "2) Production multi-tenant" and "3) Dedicated site". An answer that is not on a menu is asked for again. It also asks whether to include the example components.

Production modes need sudo. The installer refuses to run as the `t8k` user. With no flags it refuses to run as root. With flags, a production install refuses root unless `--non-interactive` is given.

On Debian 13 an install, quick or production, first offers to install the tools the server lacks (Debian packages, Go from go.dev, Node.js 26 from NodeSource, pnpm with npm), and installs them only after a typed yes; with `--non-interactive` it installs none of them. It then checks the server before it creates anything for a site, and reports everything it finds at once: Debian (Ubuntu and Debian-like systems go on with a note), systemd 257 or later, Go 1.26.10 or later, a C compiler, Node 22.23.4 or later, `git`, `npm`, `pnpm`, `curl`, `tar`, `openssl`, `crontab`, `python3` with the Python package `bs4`, `nginx` at `/usr/sbin/nginx`, `systemctl`; that `node`, `pnpm` and `python3` are not inside a home folder; that the Cloudflare secrets file holds a token, or root's store already holds the domain's certificate; that the domain is a hostname; that the site does not exist; and that the domain reaches the server on the Go port. See [Install a production site](/guides/operate/install-production/).

A quick install checks for: Go 1.26.10 or later, `node`, `git`, `npm`, `pnpm`, `python3` and the Python package `bs4`. It does not check the Node version or for a C compiler. See [Required versions](#required-versions).

A production install ends by printing a one-time setup code. The site's first-run form asks for it.

## After a developer copy install

```sh
cd ~/t8k/src/tractstack-go && ./tractstack-go
cd ~/t8k/src/my-tractstack && pnpm dev
```

The site is at `http://localhost:4321`.

## Upgrade

```sh
sudo -i -u t8k /usr/local/lib/t8k/t8k-upgrade.sh
```

The script first says whether the scripts in `/usr/local/lib/t8k/` differ from those of the newest site checkout. If they do, it names the files and prints the command that refreshes them:

```sh
sudo cp /home/t8k/sites/<site>/src/tractstack-go/pkg/scripts/* /usr/local/lib/t8k/
```

Then, for each site in the ports file, it shows:

- the installed `astro-tractstack` version against the newest on npm;
- how many commits `tractstack-go` is behind.

Only sites with something behind are offered; the others are listed as "Up to date". You choose a site by number, or `*` for all offered sites. For each chosen site the script queues a build with the line `site=<site>,command=build`.

The script runs no `pnpm` and changes nothing in a site's frontend folder. The build that follows moves the site to the newest `astro-tractstack`.

## Remove a site

```sh
sudo /usr/local/lib/t8k/t8k-uninstall.sh site <id> [--non-interactive]
sudo /usr/local/lib/t8k/t8k-uninstall.sh main [--non-interactive]
sudo /usr/local/lib/t8k/t8k-uninstall.sh all [--non-interactive]
```

| Argument    | Removes                                                                                                                                                                                         |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site <id>` | The site `<id>`. Also a site whose install stopped part-way.                                                                                                                                    |
| `main`      | The site `default`.                                                                                                                                                                             |
| `all`       | Every site, then the build watcher units and the three service templates. Then asks whether to remove the `t8k` sudo rights and root's acme.sh. Refused while `tractstack-saas.service` exists. |
| none        | Shows a menu.                                                                                                                                                                                   |

The uninstaller moves files aside. It does not delete them. A site's folder and its nginx files go to `/home/t8k/removed/<site>-<time>/`. It takes the site's domain off acme.sh's renewal list and moves root's copy of the certificate aside too.

It leaves in place: the `t8k` user and `/home/t8k`, your Cloudflare secrets file, and the scripts. `/etc/sudoers.d/t8k-services` and root's acme.sh stay unless you run `all` and answer yes; `/root/.acme.sh` is then deleted, because it holds the Cloudflare token.

## Rebuild the search tables

```sh
tractstack-go --rebuild-fts
```

Opens every active site without starting a server, refills its search tables from saved content, and prints counts per site. It continues past a site that fails. Run it with the same `.env` and working folder as the server.

## Create a Tract Stack site, or turn an Astro project into one

```sh
npx create-tractstack [--examples] [--multi-tenant] [--yes] [--no-build] [--package <spec>] [--help]
```

Run it inside an Astro project, or in an empty folder to create the project there. In an empty folder it writes the starting `package.json`, installs `astro-tractstack` at the release the command came from, and installs Astro and the other packages at the versions that release names. A folder that holds something else and no Astro project is refused.

It asks only for values the `.env` does not already have: the Go backend address, multi-site yes or no, the site id (multi-site only), the Go backend path, and "Include CodeHook examples? (custom components)".

It writes `.env` with `PUBLIC_GO_BACKEND`, `PUBLIC_TENANTID`, `PRIVATE_GO_BACKEND_PATH` and `PUBLIC_ENABLE_MULTI_TENANT`. It then installs dependencies and runs a first `astro build`. If that build fails it prints "Setup is not finished" and exits with code 1.

It replaces `astro.config.mjs` (or `.ts`) whole. Earlier edits to that file are lost.

| Flag               | Effect                                                                                                                                                                                                                                                                            |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--examples`       | Adds the example code hook `custom-hero` and `src/custom/CustomHero.astro`.                                                                                                                                                                                                       |
| `--multi-tenant`   | Sets the site up for a multi-site server.                                                                                                                                                                                                                                         |
| `--yes`, `-y`      | Asks nothing. Every value comes from `.env` and the flags. Exits with code 1, naming the key, when `.env` lacks `PUBLIC_GO_BACKEND` or `PRIVATE_GO_BACKEND_PATH`, lacks `PUBLIC_ENABLE_MULTI_TENANT` without `--multi-tenant`, or lacks `PUBLIC_TENANTID` on a multi-tenant site. |
| `--no-build`       | Leaves the first build to the caller.                                                                                                                                                                                                                                             |
| `--package <spec>` | In a new project, installs `astro-tractstack` from this place and not from the command's own release.                                                                                                                                                                             |
| `--help`           | Prints the usage text.                                                                                                                                                                                                                                                            |

The installer runs this command in every mode, as `pnpm dlx astro-tractstack@latest --yes --no-build` in the site's empty frontend folder, after it has written the `.env`. It then runs the one build itself.

## Build a site by hand (production layout)

A build starts when a file appears in `/home/t8k/state/`. Write a file named `build-<anything>.csv` that holds one line:

```text
site=<site>,command=build
```

| Command                              | What runs                                                                                                                                                                                                                                                                                                           |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command=build`                      | Outside the site's box: `git pull` and `go build -tags sqlite_fts5` for the backend. Inside it (`tractstack-build@<site>`): `pnpm up astro-tractstack --latest`, `pnpm install`, a release build, the swap of `dist`. Then a restart of `tractstack-go@<site>` and `tractstack-astro@<site>`.                       |
| `command=rebuild-frontend,job=<job>` | Written by Extend's **Rebuild site** button. Inside the site's box: `pnpm install --frozen-lockfile` only when `package.json` or the lock file is newer than the last install, then a release build and the swap. Then a restart of `tractstack-astro@<site>`. No `git pull`, no backend build, no backend restart. |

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

| Tool               | Version                                                             | Where it is set                                                                                        |
| ------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Go                 | 1.26.10                                                             | `tractstack-go/go.mod`. The installer checks for it.                                                   |
| C compiler (cgo)   | any                                                                 | Needed by the SQLite driver and the WebP encoder. A production install checks for one.                 |
| Node               | 22.23.4 or later                                                    | `astro-tractstack/package.json`, `engines`. A production install checks for it.                        |
| systemd            | 257 or later (production)                                           | Each site's box needs `PrivatePIDs=`. A production install checks for it.                              |
| pnpm               | 12.30.1                                                             | `packageManager` in the `astro-tractstack` repository. A site is installed with the server's own pnpm. |
| acme.sh            | 3.1.8                                                               | Named in the installer, which installs exactly that release for root.                                  |
| `astro-tractstack` | 2.13.0 (Tract Stack 4)                                              | `package.json`                                                                                         |
| Peer packages      | `astro` ^7, `react` ^19, `react-dom` ^19, `@astrojs/react` ^6 or ^7 | `peerDependencies`                                                                                     |

## Known faults

| Fault                        | What happens                                                                                                                                             |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No complete install verified | The installer's steps are tested one by one with the system's commands replaced. A whole production install on a clean server has not been verified yet. |
| Docker image                 | The image definition in `pkg/docker` (Debian 13, Go 1.26.10, Node 26) has not been built since it was brought up to date.                                |

## Related

- [Install modes](/reference/install-modes/)
- [Files and folders](/reference/files-and-folders/)
- [Server settings](/reference/server-settings/)
- [Upgrade](/guides/operate/upgrade/)
- [Remove a site](/guides/operate/uninstall/)
- [The build system](/how-it-works/build-system/)
