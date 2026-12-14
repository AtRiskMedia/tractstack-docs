---
title: Upgrade
description: How do I move a production site to a new release?
type: how-to
reader: operator
sources: [C-OPS-18, C-OPS-06, C-OPS-07, C-OPS-10, C-OPS-13, OPS FTD]
needs: [shell with sudo, production install]
checked: 2026-12-13, branch four
sidebar:
  badge: Production only
---

**For:** the person with a server and sudo.
**Needs:** a production install. On a development copy, update the packages yourself.

An upgrade has two parts. The upgrade script updates the site's packages and queues a build. The build then updates the Go server and the Astro site, and swaps the new site in.

## Steps

1. **Run the upgrade script as `t8k`:**

   ```bash
   sudo -i -u t8k /home/t8k/scripts/t8k-upgrade.sh
   ```

2. **Read the list.** For each site in `/home/t8k/etc/t8k-ports.conf` the script shows:
   - the installed `astro-tractstack` version and the newest one,
   - how many packages `pnpm outdated` reports,
   - how many commits `tractstack-go` is behind.

   Sites with nothing to do are listed apart.

3. **At "Upgrade which site?", enter a site's number, or `*` for every site.**

4. **Wait.** If a build is running, the script waits for it to finish. Then, for each chosen site, it:
   - saves `package.json`, `pnpm-lock.yaml` and `pnpm-workspace.yaml` to `/home/t8k/backups/upgrade-<time>/<site>/`,
   - runs `pnpm update --latest` and `pnpm install`. If this fails, it puts the saved files back and installs again.
   - queues a build: a trigger file in `/home/t8k/state/` with the line `site=<site>,command=build`.

5. **The build runs by itself.** For each site it:
   - pulls `tractstack-go` (on the branch the checkout is on) and builds the Go server,
   - pulls the site's own Git checkout, if it has one and it has no local changes,
   - runs `pnpm up astro-tractstack --latest` and `pnpm install`,
   - builds the site into a new release folder and swaps it in,
   - restarts `tractstack-go@<site>` and reloads `astro-<site>`.

   Builds for all sites run one at a time.

## What the database does at the next start

When the new Go server starts, it creates any table or index that is missing. It does not change existing tables. A new column in an existing table does not reach an existing database. Such a change needs hand-written SQL for each site.

## What the site's code does

The `astro-tractstack` package writes the site's `src/` folder at every build. A package upgrade therefore replaces almost every file there. Your own code in `src/custom/` and in Extend is kept. Edits to any other file under `src/` are lost.

## Check it worked

- A build started this way writes no job record. Read its result in the build watcher's journal:

  ```bash
  journalctl -u t8k-build-watcher.service
  ```

- In StoryKeep, the **Site Build** card on the dashboard shows the time and id of the build that is live.
- `GET https://<domain>:<goPort>/health` answers `{"status":"alive"}`.

If the build failed, the old site stays live. The new release is not swapped in.

## Go back to an earlier release

There is no rollback command. The three newest releases and the live one are kept in `/home/t8k/sites/<site>/src/my-tractstack/releases/`. `dist` is a link to the live one. To switch back by hand, as `t8k`, in `/home/t8k/sites/<site>/src/my-tractstack`:

```bash
ln -sfn releases/<name> dist.tmp && mv -Tf dist.tmp dist
pm2 reload astro-<site>
```

This switches only the Astro site. The Go server and the packages stay at the new version.

:::note[Not yet]

- `pnpm update --latest` moves every package to its newest release, past the version ranges `astro-tractstack` declares. Read the release notes before you upgrade.
- The upgrade script and the build script in `/home/t8k/scripts/` are not updated by an upgrade. They are refreshed only when the installer runs again.
- The database is not backed up by an upgrade. Back it up first: see [Back up and restore](/guides/operate/back-up-and-restore/).
  :::

## Related

- [Commands and scripts](/reference/commands/)
- [What changed in Tract Stack 4](/reference/release-notes/)
- [The build system](/how-it-works/build-system/)
- [Watch a running site](/guides/operate/monitor/)
