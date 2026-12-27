---
title: One server, many sites
description: How does Tract Stack keep sites apart when many of them share one server?
type: explanation
reader: operator
sources:
  [
    C-TENANCY-01,
    C-TENANCY-02,
    C-TENANCY-03,
    C-TENANCY-04,
    C-TENANCY-06,
    C-TENANCY-07,
    C-TENANCY-08,
    C-TENANCY-09,
    C-TENANCY-11,
    C-SESSION-02,
    C-SESSION-15,
    C-MODEL-18,
    C-ANALYTICS-20,
    C-EXTEND-27,
    C-OPS-02,
    C-OPS-06,
    C-QUALITY-03,
    C-QUALITY-08,
    "01 What is unusual items 12 and 13",
    "TENANCY Summary",
    "SESSION For the docs",
  ]
needs: a multi-site install (the installer's --multi mode) for the parts about many sites
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** operators. **Needs:** a multi-site install for the parts about many sites. The parts about each site's folder and database apply to every install.

## The idea

In Tract Stack, each site (a "tenant" in the code) has its own folder of settings and its own database. On a multi-site server, one backend process serves many sites. Each request is matched to one site by its address before any work is done. Settings change without a restart. A site that fails to start is taken out of service on its own while the others keep serving.

## What belongs to one site

- **A config folder:** `config/<site id>/`. It holds `env.json` (keys and secrets), `brand.json` (brand settings), the site's media, email templates, page recipes, design library and record type definitions.
- **A database:** a SQLite file at `db/<site id>/tractstack.db`, or a Turso database chosen when the site was set up.
- **Its own signing key.** The visitor id cookie is signed with it. A visitor cookie from one site is ignored by another.
- **Its own share of memory.** The caches are split per site inside the one process.

A list of every site on the server is kept in `config/t8k/tenants.json`.

## How it works: one request finds its site

1. A visitor's browser asks for `https://studio.example.com/workshop`.
2. The site server reads the host name. It ignores any site id the browser itself sent.
3. It first tries a fixed pattern: `<site id>.agenticwebpress.org`.
4. Otherwise it asks the backend which site owns that domain. The answer is remembered for 5 minutes, and a miss for 30 seconds.
5. An unknown host falls back to the site `default`.
6. The backend accepts the site id only if it is in the list of sites.
7. From here on, the request reads and writes only that site's folder, database and memory.

On a single-site install, every request belongs to `default`.

## Settings change without a restart

Every settings save, from **Branding**, **Advanced** or a feature switch, runs the same way:

1. Lock that site's settings.
2. Copy the current settings.
3. Apply the change to the copy.
4. Save the copy to disk.
5. Make the copy the live settings.

Requests in flight keep the settings they started with. Two saves at the same moment cannot overwrite each other.

## One broken site is taken out alone

When the backend starts, each site runs its start-up steps in the background: load settings, create missing tables, repair broken links between content rows, set up the main admin. The backend waits up to 15 seconds for each site.

A site whose start-up fails is marked unavailable. Its visitors get a 503 answer with a `Retry-After` header. The backend tries that site again when it is asked for, waiting 30 seconds after the first failure, then twice as long each time, up to 10 minutes. Every other site keeps serving.

## Origin checks between sites

A browser sends an `Origin` header with requests from a page. The backend checks it against the site's own registered addresses. A page on one site cannot use another site's API from a visitor's browser. Requests with no `Origin` header are not checked. That is by design.

## SQLite or Turso

Each site picks its database once, at setup: a SQLite file on the server, or a Turso database. Turso addresses must end in `.turso.io`. The same code runs on both, with locking, time limits and retries written for each. A site set to Turso whose address or token is missing fails to open. It never falls back to an empty local file.

## Limits on a shared server

- `MAX_TENANTS` caps the number of sites. The default `0` means no cap. A multi-site install sets it to 100.
- `MAX_SESSIONS_PER_TENANT` caps the open live connections per site. The default is 1000.
- Builds for every site on the host run one at a time.
- Each production site has its own pair of ports, recorded in `/home/t8k/etc/t8k-ports.conf`.

## What follows from this

- Each site's content and visitor records are in its own database, never mixed with another site's.
- A bad setting or a broken database on one site does not stop the others.
- A brand or feature change is live at once, for that site only.

## Limits of this design

- A site's database type cannot be changed after setup. There is no move between SQLite and Turso.
- Foreign-key checks in the database are switched on for local SQLite only. On Turso, only the checks in the code and the start-up repair apply.
- The fixed host pattern knows only `agenticwebpress.org`. Any other domain must have been registered for the site when it was created.
- On a multi-site server, nginx serves media and custom files from the folder named by the first part of the host name. That assumes the subdomain equals the site id.
- **Extend** is switched off on multi-site installs. Every Extend route answers 403.
- No API removes a site. `t8k-uninstall.sh tenant <id>` does, as root, and restarts the Go server for it ([Remove a site](/guides/operate/uninstall/)).
- On a multi-site server, new sites are created through a secret-protected setup call. The hub service that makes that call is outside the two Tract Stack repositories. The call checks its inputs (site id, domain, existing folders, password hash) before it writes, and undoes its work if a later step fails.
- The site-capacity route (`GET /api/v1/tenant/capacity`) needs no sign-in and shows how many sites the server holds.
- The list of unavailable sites lives in memory. It is logged, and not shown in StoryKeep.
- Settings files edited by hand on disk are not seen until a reload or restart.
- The multi-site checks in the release checklist for 2.9.0 were not run, because production had no multi-site install.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Switches: Go `ENABLE_MULTI_TENANT`, Astro `PUBLIC_ENABLE_MULTI_TENANT`.
- Site lookup: Astro middleware (`tenantResolver.ts`), backend `GET /api/v1/resolve-domain?host=`; up to 1000 remembered answers. Header `X-Tenant-ID` is replaced by the middleware.
- Settings update: `tenant/config_update.go` (`UpdateConfig`). Start-up isolation: `tenant/tenant.go`.
- Database: `TURSO_ENABLED`, `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` in the site's `env.json`. Pool per site: `DB_MAX_OPEN_CONNS` (40), `DB_MAX_IDLE_CONNS` (10).
- Origin check: `middleware/origin.go`, on the `/api/v1` group. Staff cookies: `admin_auth_<tenantId>`, `editor_auth_<tenantId>`.
- Site creation: `POST /api/v1/setup/initialize` with `X-Provisioning-Secret`.
  :::

## Related

- [Run many sites on one server](/guides/operate/multi-site-and-provisioning/)
- [Install modes](/reference/install-modes/)
- [Server settings](/reference/server-settings/)
- [Files and folders](/reference/files-and-folders/)
