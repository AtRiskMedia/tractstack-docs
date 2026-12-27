---
title: Install modes
description: Which install mode gives you what.
type: reference
reader: operator, developer
sources:
  [
    C-TENANCY-01,
    C-TENANCY-02,
    C-TENANCY-04,
    C-TENANCY-05,
    C-TENANCY-06,
    C-TENANCY-13,
    C-EXTEND-27,
    C-OPS-02,
    C-OPS-06,
    C-OPS-07,
    C-OPS-08,
    C-OPS-01,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists the four ways one installer (`t8k-install.sh`) can set up Tract Stack, and what each mode includes.

The four modes are:

- **Developer copy**: a local copy for development, with no sudo and no TLS.
- **Production single site**: one site on a server.
- **Multi-site server**: many sites on one server, each picked by its hostname (multi-tenant).
- **Dedicated site**: one more site on a server, on its own ports, as its own single-site stack.

"Single-site" on these pages covers the production single site and the dedicated site.

## What each mode gives you

|                                                                                                  | Developer copy                                                    | Production single site                                                                                                             | Multi-site server                                         | Dedicated site                                                                                                        |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Installer flag                                                                                   | `--quick`                                                         | `--prod`                                                                                                                           | `--multi`                                                 | `--dedicated <site-id>`                                                                                               |
| Other flags                                                                                      | optional `--examples`, `--non-interactive`                        | `--domain <domain>`, optional `--challenge <domain>`, `--redirect-domain <domain>`, `--examples`, `--standby`, `--non-interactive` | same as production single site                            | same as production single site (`--standby` is for a copy of a live site)                                             |
| Needs sudo                                                                                       | No                                                                | Yes                                                                                                                                | Yes                                                       | Yes                                                                                                                   |
| Install folder                                                                                   | `~/t8k/`                                                          | `/home/t8k/sites/default/`                                                                                                         | `/home/t8k/sites/default/`                                | `/home/t8k/sites/<site-id>/`                                                                                          |
| Site id                                                                                          | `default`                                                         | `default`                                                                                                                          | `default`, plus one id per site created by the setup call | `<site-id>`: 3 to 12 characters, lowercase letters and digits, `-` only between the first and the last; not `default` |
| Tenant id the site uses                                                                          | `default`                                                         | `default`                                                                                                                          | the id resolved from the hostname                         | `default` (the Astro `.env` always sets `PUBLIC_TENANTID=default`)                                                    |
| Go port                                                                                          | 8080                                                              | first free from 10000                                                                                                              | first free from 10000                                     | first free from 10001                                                                                                 |
| Astro port                                                                                       | 4321                                                              | first free from 20000                                                                                                              | first free from 20000                                     | first free from 20001                                                                                                 |
| `ENABLE_MULTI_TENANT` and `PUBLIC_ENABLE_MULTI_TENANT`                                           | `false`                                                           | `false`                                                                                                                            | `true`                                                    | `false`                                                                                                               |
| HTTPS, nginx, systemd units in a box per site, build watcher                                     | No                                                                | Yes                                                                                                                                | Yes                                                       | Yes                                                                                                                   |
| System                                                                                           | Any                                                               | Debian (Ubuntu and Debian-like systems with a note), systemd 257 or newer                                                          | same                                                      | same                                                                                                                  |
| Install form in the browser (**Install Tract Stack**, `/storykeep/init`)                         | Yes                                                               | Yes, with the setup code the installer prints                                                                                      | No (the page shows only a logo)                           | Yes, with the setup code                                                                                              |
| Site setup by secret-protected call (`POST /api/v1/setup/initialize` with `PROVISIONING_SECRET`) | No                                                                | No                                                                                                                                 | Yes, when `PROVISIONING_SECRET` is set                    | Yes, when `PROVISIONING_SECRET` is set                                                                                |
| Extend (StoryKeep **Extend**, `/storykeep/extend`)                                               | Yes                                                               | Yes                                                                                                                                | No (every Extend route answers 403)                       | Yes                                                                                                                   |
| **Rebuild site** button in Extend                                                                | No (rebuilds run only in the production layout under `/home/t8k`) | Yes                                                                                                                                | No                                                        | Yes                                                                                                                   |
| Public sandbox (`/sandbox`)                                                                      | Yes, when its secrets are set                                     | Yes, when its secrets are set                                                                                                      | No                                                        | Yes, when its secrets are set                                                                                         |
| Database                                                                                         | SQLite file or Turso, chosen at setup                             | same                                                                                                                               | same, per site                                            | same                                                                                                                  |

Ports are recorded in `/home/t8k/etc/t8k-ports.conf`. See [Files and folders](/reference/files-and-folders/).

## Notes on the rows

- **Install form.** The form creates the main admin account, the site's secrets, the database tables and starter content. A production install prints a one-time setup code at its end, and the server refuses the form without it, so nobody who finds a new site first can claim it. A developer copy has no code: until its form is filled in, anyone who can reach it can claim it.
- **Database.** The choice between a local SQLite file and a Turso database is made once, at setup. Turso addresses must end in `.turso.io`. StoryKeep cannot change the choice later, and there is no tool to move data between the two.
- **Multi-site server.** Hostnames under the platform domains fixed in the code, such as `<id>.tractstack.com`, are matched by pattern. Any other hostname works only if it was registered when the site was set up. An unknown hostname falls back to the site `default`.
- **Dedicated site.** The installer configures nginx only for `<domain>` and `*.<domain>`. A separate branded domain needs nginx and certificate work by hand.
- **Sandbox.** It needs `PRIVATE_SANDBOX_SECRET` in the Astro `.env` and a matching `SANDBOX_SECRET` in the Go `.env`. AI in the sandbox needs the site's key for a text service. A visitor's draft is kept for 7 days, and they can download it. See [Server settings](/reference/server-settings/).
- **Version installed.** Every mode installs the latest `tractstack-go` from GitHub and the latest `astro-tractstack` from npm. The installer does not pin either. Astro and the site's other packages are installed at the versions that release of `astro-tractstack` names.

:::caution[Known problem]
A complete production install on a clean host has not been verified yet. See the "Known faults" table in [Commands and scripts](/reference/commands/).
:::

## Related

- [Commands and scripts](/reference/commands/)
- [Files and folders](/reference/files-and-folders/)
- [Install a development copy](/tutorials/install-dev-copy/)
- [Install a production site](/guides/operate/install-production/)
- [One server, many sites](/how-it-works/tenancy/)
