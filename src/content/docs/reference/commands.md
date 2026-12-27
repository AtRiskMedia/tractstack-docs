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
./t8k-install.sh --prod --domain <domain> [--challenge <domain>] [--redirect-domain <domain> ...] [--examples] [--standby] [--non-interactive]
./t8k-install.sh --multi --domain <domain> [--challenge <domain>] [--redirect-domain <domain> ...] [--examples] [--standby] [--non-interactive]
./t8k-install.sh --dedicated <site-id> --domain <domain> [--challenge <domain>] [--redirect-domain <domain> ...] [--examples] [--standby] [--non-interactive]
```

| Flag                         | Effect                                                                                                                                                                                       |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--quick`                    | Developer copy in `~/t8k/`. No sudo, except to install missing tools on Debian 13 when you say yes. Refuses to run if `~/t8k` exists. Works on any system, and needs no terminal.            |
| `--prod`                     | Production single site, site id `default`. Debian only.                                                                                                                                      |
| `--multi`                    | Multi-site server, site id `default`. Debian only.                                                                                                                                           |
| `--dedicated <site-id>`      | Dedicated site. Debian only. The id is 3 to 12 characters: lowercase letters and digits, with `-` only between the first and the last, and not `default`.                                    |
| `--domain <domain>`          | The site's domain: lowercase letters, digits, `-` and `.`.                                                                                                                                   |
| `--challenge <domain>`       | This server's challenge domain: where the certificate of a name whose DNS is elsewhere is validated. Sets it on a server that has none; refused when the server has another.                 |
| `--redirect-domain <domain>` | A redirect domain of the site: a name that only sends the visitor to the site's domain. May be given more than once. Production modes only.                                                  |
| `--examples`                 | Includes the example components (CodeHooks). Without it they are left out.                                                                                                                   |
| `--standby`                  | For a copy of a live site on another server. Skips the check that the domain reaches this server; the end-of-install check asks this server itself.                                          |
| `--non-interactive`          | Skips the password prompt for the `t8k` user. Also lets a production install run as root. With `--quick` (the Docker image uses it) the Go server listens on `0.0.0.0:8080` in release mode. |
| `--help`, `-h`               | Prints the usage text.                                                                                                                                                                       |

`--dedicated`, `--domain`, `--challenge` and `--redirect-domain` take their value as the next word or as `--flag=value`.

With no flags, the installer asks. The first menu offers "1) Quick Install (for local development)" and "2) Production Install (to set up a live server)". The second offers "1) Production single-tenant", "2) Production multi-tenant" and "3) Dedicated site". An answer that is not on a menu is asked for again. It also asks whether to include the example components.

Production modes need sudo. The installer refuses to run as the `t8k` user. With no flags it refuses to run as root. With flags, a production install refuses root unless `--non-interactive` is given.

On Debian 13 an install, quick or production, first offers to install the tools the server lacks (Debian packages, Go from go.dev, Node.js 26 from NodeSource, pnpm with npm), and installs them only after a typed yes; with `--non-interactive` it installs none of them. It then checks the server before it creates anything for a site, and reports everything it finds at once: Debian (Ubuntu and Debian-like systems go on with a note), systemd 257 or later, Go 1.26.10 or later, a C compiler, Node 22.23.4 or later, `git`, `npm`, `pnpm`, `curl`, `tar`, `openssl`, `crontab`, `python3` with the Python package `bs4`, `nginx` at `/usr/sbin/nginx`, `systemctl`; that `node`, `pnpm` and `python3` are not inside a home folder; that the Cloudflare secrets file holds a token, or root's store already holds the domain's certificate; that the domain is a hostname; that the site does not exist; and that the domain reaches the server on the Go port. See [Install a production site](/guides/operate/install-production/).

A quick install checks for: Go 1.26.10 or later, `node`, `git`, `npm`, `pnpm`, `python3` and the Python package `bs4`. It does not check the Node version or for a C compiler. See [Required versions](#required-versions).

A production install ends by printing a one-time setup code. The site's first-run form asks for it.

## Domains of a site

`t8k-domains.sh` shows and changes the names of one installed site. It is in `/usr/local/lib/t8k/` with the other scripts and runs as root.

```sh
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id>
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --redirect-domain <domain> [--redirect-domain <domain> ...]
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --no-redirect-domains
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --rewrite-nginx
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --verify
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --check <domain> [--check <domain> ...]
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --promote <domain>
```

| Form                         | Effect                                                                                                                                                                                                                                                                              |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site <site-id>` alone       | Shows the site's domain, its redirect domains, whether each points at this server and answers, and the names and last day of its certificate. Changes nothing. `main` stands for `site default`.                                                                                    |
| `--redirect-domain <domain>` | Sets the site's redirect domains. The names given are the whole new list: one command adds, removes and replaces.                                                                                                                                                                   |
| `--no-redirect-domains`      | The site has no redirect domain.                                                                                                                                                                                                                                                    |
| `--rewrite-nginx`            | Writes the site's own nginx file again from the installer, after showing the difference and asking. May be given with a change of the redirect domains.                                                                                                                             |
| `--check <domain>`           | Says what a name needs to be a name of the site (its certificate record, where it points) and whether it has it. May be given more than once. Ends with an error when a name is not ready. Changes nothing.                                                                         |
| `--verify`                   | Checks everything about the site's names (nginx files, `site.env`, the certificate and its renewal, whether the site and its redirect domains answer) and ends with an error when a check fails. Changes nothing.                                                                   |
| `--promote <domain>`         | Makes a redirect domain the site's domain; the old domain becomes a redirect domain. Says what that changes and asks, then queues the work for the build concierge and follows it to its end. See [Change a site's domain](/guides/site/redirect-domains/#change-the-sites-domain). |
| `--standby`                  | The site's names point at another server: where they point is not asked.                                                                                                                                                                                                            |
| `--non-interactive`          | Asks nothing.                                                                                                                                                                                                                                                                       |

```sh
sudo /usr/local/lib/t8k/t8k-domains.sh server
sudo /usr/local/lib/t8k/t8k-domains.sh server --challenge-domain <domain>
```

`server` alone shows this server's challenge domain; `--challenge-domain` sets it. `sudo /usr/local/lib/t8k/t8k-domains.sh server --sudo-rights` writes the sudo rights the installer gives the `t8k` user today, for a server installed before one of them existed: the wizard in StoryKeep ([Add a redirect domain](/guides/site/redirect-domains/)) needs the one that lets the build concierge run a domains job. See [A name whose DNS is elsewhere](/guides/operate/certificates-and-dns/#a-name-whose-dns-is-elsewhere).

A change runs in this order: the names are checked, the certificate is ordered for the domain and every redirect domain, the redirects file is written and nginx tested and reloaded, `site.env` is written, and each redirect domain is asked for its redirect. If nginx refuses, the old file is put back and nothing else changes. What a run replaces is kept in `/home/t8k/removed/domains-<site>-<time>/`. See [Redirect domains](/guides/operate/certificates-and-dns/#redirect-domains).

One tenant of a multi-tenant site has the same verbs for its own names, after `tenant <tenant>`:

```sh
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> tenant <tenant>
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> tenant <tenant> --redirect-domain <domain> [--redirect-domain <domain> ...]
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> tenant <tenant> --no-redirect-domains
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> tenant <tenant> --check <domain> [--check <domain> ...]
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> tenant <tenant> --promote <domain>
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> tenant <tenant> --forget
```

They are refused on a site that is not multi-tenant and for a tenant the site does not hold as active. A tenant's names are recorded in `/home/t8k/sites/<site-id>/tenant-domains/<tenant>.env`; they have an nginx file of their own, `t8k-<site-id>-tenant-<tenant>.conf`, and a certificate of their own, handed to `/home/t8k/sites/<site-id>/certs/tenants/<tenant>/`. The site's own nginx files, certificate and `site.env` are never touched by a tenant's change. `--promote` for a tenant builds nothing and runs at once: it stops the site's Go server, registers the tenant under its new domain (`tractstack-go --set-tenant-domain <tenant>=<domain>`), writes the tenant's record and nginx file, starts the Go server and asks the tenant's site under its new domain; a failure puts back what was replaced. The tenant's first address, `<tenant>.<the site's domain>`, then redirects and stays in the list. `--forget` takes everything of a tenant's own names off the server (its nginx file, its certificate, its record), moving each to `/home/t8k/removed/`; it asks first, because a tenant on a domain of its own stops answering there. `--rewrite-nginx`, `--verify` and `--standby` are about a whole site and are not taken with `tenant`.

A promote runs in three turns. The script checks the name, orders the certificate under its new name and writes the frontend's address of the Go server. The build concierge builds the frontend. The script then stops the Go server, moves its registered domains and `SITE_URL` (`tractstack-go --set-domain <old>=<new>`), writes `site.env` and both nginx files, starts the servers and asks the site under its new domain. A failure before the last turn leaves the site as it was; a failure in it puts back everything that was replaced, and the concierge puts the previous build back. Between the turns the script keeps what it needs in `/etc/t8k/domains/<site>/`; a folder left there means a promote stopped half-way, and no other is started until it is looked at.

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
sudo sh -c 'cp /home/t8k/sites/<site>/src/tractstack-go/pkg/scripts/* /usr/local/lib/t8k/'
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
sudo /usr/local/lib/t8k/t8k-uninstall.sh tenant <id> [<id> ...] [--non-interactive]
sudo /usr/local/lib/t8k/t8k-uninstall.sh all [--non-interactive]
```

| Argument          | Removes                                                                                                                                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site <id>`       | The site `<id>`. Also a site whose install stopped part-way.                                                                                                                                                                                                                 |
| `main`            | The site `default`.                                                                                                                                                                                                                                                          |
| `tenant <id> ...` | Sites of the multi-site install: their own names and certificates, their entry in the registry, and their folders, which go to `/home/t8k/removed/tenant-<id>-<time>/`. The Go server is stopped once for all of them (`tractstack-go --remove-tenant <id>`). New in 2.20.0. |
| `all`             | Every site, then the build watcher units and the three service templates. Then asks whether to remove the `t8k` sudo rights and root's acme.sh. Refused while `tractstack-saas.service` exists.                                                                              |
| none              | Shows a menu.                                                                                                                                                                                                                                                                |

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
