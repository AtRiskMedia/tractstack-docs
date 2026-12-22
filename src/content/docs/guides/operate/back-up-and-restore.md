---
title: Back up and restore
description: How do I protect a site's data when Tract Stack makes no backups?
type: how-to
reader: operator
sources:
  [
    OPS Defaults (Database backups),
    C-OPS-13,
    C-OPS-18,
    C-OPS-19,
    C-TENANCY-03,
    C-TENANCY-04,
    C-TENANCY-09,
    C-TENANCY-11,
    C-EXTEND-22,
    OPS FTD,
    TENANCY FTD,
  ]
needs: [shell with sudo]
checked: 2026-12-20, branch installer
---

**For:** the person with a server and sudo.
**Needs:** shell access to the server. Works for every install mode; the paths below are for a production install.

:::caution[Tract Stack does not back up your data]
Tract Stack has no backup and no scheduled copy of the database. The content export (below) is a record of your content, not a backup you can restore from. If you do not copy the files on this page, a lost disk loses the site.
:::

## What to copy

`<data>` is the site's data folder: `/home/t8k/sites/<site>/t8k-go-server` on a production install, `~/t8k/t8k-go-server` on a development copy. `<id>` is the site id (`default` on a single-site install).

| What            | Path                                                                                                | Why                                                                                                                                |
| --------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Database        | `<data>/db/<id>/tractstack.db`                                                                      | Content (pages, panes, menus, resources) and the site's other records, such as visitor data. Not present when the site uses Turso. |
| Site config     | `<data>/config/<id>/`                                                                               | Settings (`brand.json`), keys and secrets (`env.json`), media, custom files, emails, page recipes, Extend history                  |
| Site registry   | `<data>/config/t8k/tenants.json`                                                                    | The list of sites on this server. Without it the server will not start.                                                            |
| Server settings | `/home/t8k/sites/<site>/src/tractstack-go/.env` and `/home/t8k/sites/<site>/src/my-tractstack/.env` | Ports, certificate paths, secrets                                                                                                  |
| Site unit file  | `/home/t8k/sites/<site>/site.env`                                                                   | The Astro server's port and the site's domain                                                                                      |
| Ports file      | `/home/t8k/etc/t8k-ports.conf`                                                                      | Which site uses which ports                                                                                                        |

`env.json` holds API keys and secrets in plain text. Keep the copy where only you can read it.

## When to copy

- Before every upgrade. The upgrade script saves no data.
- On a schedule of your own. Tract Stack sets no schedule.

## Copy the database

The SQLite database runs in WAL mode: recent writes can sit in a second file, `tractstack.db-wal`, beside the database. A plain file copy taken while the server is running can miss them. Use one of these two ways.

**With the server stopped.** This stops every site that the Go server serves.

```bash
sudo systemctl stop tractstack-go@<site>
sudo cp -a /home/t8k/sites/<site>/t8k-go-server/db /backup/<date>/db
sudo cp -a /home/t8k/sites/<site>/t8k-go-server/config /backup/<date>/config
sudo systemctl start tractstack-go@<site>
```

**With the server running**, using SQLite's own backup command (the `sqlite3` program must be installed):

```bash
sudo -u t8k sqlite3 /home/t8k/sites/<site>/t8k-go-server/db/<id>/tractstack.db ".backup '/backup/<date>/tractstack.db'"
```

**On Turso**, the database is not on your server. Tract Stack does not copy it. Use Turso's own backup tools.

## Restore

1. Stop the Go server: `sudo systemctl stop tractstack-go@<site>`.
2. Put the files back at the same paths. Remove any `tractstack.db-wal` and `tractstack.db-shm` files left beside the old database.
3. Make `t8k` the owner again: `sudo chown -R t8k:t8k /home/t8k/sites/<site>/t8k-go-server`.
4. Start the Go server: `sudo systemctl start tractstack-go@<site>`.

The server reads the files at start. Changes made by hand to config files are not picked up until the server restarts.

## Check it worked

- `GET https://<domain>:<goPort>/health` answers `{"status":"alive"}`.
- Open the site and StoryKeep. The pages and settings from the copy are there.

## What else keeps old versions

These are not backups of the site's content, but they keep some old files:

- **Extend restore points.** Each successful **Rebuild site** keeps a site point: your custom code, assets and `custom.css`. Three are kept by default (`EXTEND_SITE_HISTORY_SLOTS`). **Restore site to this point** brings them back. Pages, resources, settings and the database are not in a site point. Not available on multi-site installs.
- **Old releases.** The three newest builds of the Astro site, plus the live one, are kept in `releases/`. They hold the built site only, not data. See [Upgrade](/guides/operate/upgrade/).
- **Removed sites.** The uninstaller moves a site to `/home/t8k/removed/` instead of deleting it. See [Remove a site](/guides/operate/uninstall/).

:::note[New in Tract Stack 4: content export]
An admin can download a site's content from StoryKeep > Advanced > **Content Export** > **Download** as `content-export.zip` (route `GET /api/v1/config/export`, admins only). It holds the pages, panes and their text, menus, resources, beliefs, epinets, file records, redirects and the brand, known-resources and design-library settings, as JSON. It does not hold media files, `env.json` or any key, staff accounts, leads, visitors, sessions, analytics, sales, bookings or transcripts. There is no import: it is a record, not a restore. Keep copying the files on this page.
:::

:::note[Not yet]

- No database backup, no backup schedule, no restore command.
- No content import: the content export cannot be loaded back into a site.
- No way to move a site's data between SQLite and Turso.
  :::

## Related

- [Files and folders](/reference/files-and-folders/)
- [Database tables](/reference/database-tables/)
- [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/)
