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
checked: 2026-12-13, branch four
---

This page lists the four ways one installer (`t8k-install.sh`) can set up Tract Stack, and what each mode includes.

The four modes are:

- **Developer copy**: a local copy for development, with no sudo and no TLS.
- **Production single site**: one site on a server.
- **Multi-site server**: many sites on one server, each picked by its hostname (multi-tenant).
- **Dedicated site**: one more site on a server, on its own ports, as its own single-site stack.

"Single-site" on these pages covers the production single site and the dedicated site.

## What each mode gives you

|                                                                                                  | Developer copy                                                    | Production single site                                                    | Multi-site server                                         | Dedicated site                                                       |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------- |
| Installer flag                                                                                   | `--quick`                                                         | `--prod`                                                                  | `--multi`                                                 | `--dedicated <site-id>`                                              |
| Other flags                                                                                      | none                                                              | `--domain <domain>`, optional `--challenge <domain>`, `--non-interactive` | same as production single site                            | same as production single site                                       |
| Needs sudo                                                                                       | No                                                                | Yes                                                                       | Yes                                                       | Yes                                                                  |
| Install folder                                                                                   | `~/t8k/`                                                          | `/home/t8k/sites/default/`                                                | `/home/t8k/sites/default/`                                | `/home/t8k/sites/<site-id>/`                                         |
| Site id                                                                                          | `default`                                                         | `default`                                                                 | `default`, plus one id per site created by the setup call | `<site-id>`: 3 to 12 lowercase letters, digits or `-`, not `default` |
| Tenant id the site uses                                                                          | `default`                                                         | `default`                                                                 | the id resolved from the hostname                         | `default` (the Astro `.env` always sets `PUBLIC_TENANTID=default`)   |
| Go port                                                                                          | 8080                                                              | first free from 10000                                                     | first free from 10000                                     | first free from 10001                                                |
| Astro port                                                                                       | 4321                                                              | first free from 20000                                                     | first free from 20000                                     | first free from 20001                                                |
| `ENABLE_MULTI_TENANT` and `PUBLIC_ENABLE_MULTI_TENANT`                                           | `false`                                                           | `false`                                                                   | `true`                                                    | `false`                                                              |
| HTTPS, nginx, systemd, PM2, build watcher                                                        | No                                                                | Yes                                                                       | Yes                                                       | Yes                                                                  |
| Install form in the browser (**Install Tract Stack**, `/storykeep/init`)                         | Yes                                                               | Yes                                                                       | No (the page shows only a logo)                           | Yes                                                                  |
| Site setup by secret-protected call (`POST /api/v1/setup/initialize` with `PROVISIONING_SECRET`) | No                                                                | No                                                                        | Yes, when `PROVISIONING_SECRET` is set                    | Yes, when `PROVISIONING_SECRET` is set                               |
| Extend (StoryKeep **Extend**, `/storykeep/extend`)                                               | Yes                                                               | Yes                                                                       | No (every Extend route answers 403)                       | Yes                                                                  |
| **Rebuild site** button in Extend                                                                | No (rebuilds run only in the production layout under `/home/t8k`) | Yes                                                                       | No                                                        | Yes                                                                  |
| Public sandbox (`/sandbox`)                                                                      | Yes, when its secrets are set                                     | Yes, when its secrets are set                                             | No                                                        | Yes, when its secrets are set                                        |
| Database                                                                                         | SQLite file or Turso, chosen at setup                             | same                                                                      | same, per site                                            | same                                                                 |

Ports are recorded in `/home/t8k/etc/t8k-ports.conf`. See [Files and folders](/reference/files-and-folders/).

## Notes on the rows

- **Install form.** Until the form is filled in, anyone who can reach the site can claim it. The form creates the main admin account, the site's secrets, the database tables and starter content.
- **Database.** The choice between a local SQLite file and a Turso database is made once, at setup. Turso addresses must end in `.turso.io`. StoryKeep cannot change the choice later, and there is no tool to move data between the two.
- **Multi-site server.** Hostnames under the platform domains fixed in the code, such as `<id>.tractstack.com`, are matched by pattern. Any other hostname works only if it was registered when the site was set up. An unknown hostname falls back to the site `default`.
- **Dedicated site.** The installer configures nginx only for `<domain>` and `*.<domain>`. A separate branded domain needs nginx and certificate work by hand.
- **Sandbox.** It needs `PRIVATE_SANDBOX_SECRET` in the Astro `.env` and a matching `SANDBOX_SECRET` in the Go `.env`. AI in the sandbox needs the site's AssemblyAI key. The **Save** button in the sandbox does nothing: no save notice opens and no content is kept. See [Server settings](/reference/server-settings/).
- **Version installed.** Every mode installs the latest `tractstack-go` from GitHub and the latest `astro-tractstack` from npm. The installer does not pin a version.

:::caution[Known problem]
Tract Stack 4 fixed the stop at an undefined `log` command in the installer. A first production install on a clean host is still unverified: the next step runs `usermod` without `sudo` and may stop there. See the "Known faults" table in [Commands and scripts](/reference/commands/).
:::

## Related

- [Commands and scripts](/reference/commands/)
- [Files and folders](/reference/files-and-folders/)
- [Install a development copy](/tutorials/install-dev-copy/)
- [Install a production site](/guides/operate/install-production/)
- [One server, many sites](/how-it-works/tenancy/)
