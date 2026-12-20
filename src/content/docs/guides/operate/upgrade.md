---
title: Upgrade
description: How do I move a production site to a new release?
type: how-to
reader: operator
sources: [C-OPS-18, C-OPS-06, C-OPS-07, C-OPS-10, C-OPS-13, OPS FTD]
needs: [shell with sudo, production install]
checked: 2026-12-20, branch installer
sidebar:
  badge: Production only
---

**For:** the person with a server and sudo.
**Needs:** a production install. On a development copy, update the packages yourself.

An upgrade has two parts. The upgrade script updates the site's packages and queues a build. The build then updates the Go server and the Astro site, and swaps the new site in.

## Steps

1. **Run the upgrade script as `t8k`:**

   ```bash
   sudo -i -u t8k /usr/local/lib/t8k/t8k-upgrade.sh
   ```

2. **Read the list.** First the script says whether the scripts in `/usr/local/lib/t8k/` are the same as those of the newest site checkout. If they differ, it names the files and prints the one command that refreshes them (see "Keep the scripts current" below).

   Then, for each site in `/home/t8k/etc/t8k-ports.conf`, it shows:
   - the installed `astro-tractstack` version and the newest one,
   - how many commits `tractstack-go` is behind.

   Sites with nothing to do are listed apart.

3. **At "Upgrade which site?", enter a site's number, or `*` for every site.**

4. **The script queues a build** for each chosen site: a trigger file in `/home/t8k/state/` with the line `site=<site>,command=build`. It runs no `pnpm` itself and changes nothing in a site's folder.

5. **The build runs by itself.** For each site:
   - the build watcher pulls `tractstack-go` (on the branch the checkout is on) and builds the Go server,
   - the site's build step, `tractstack-build@<site>`, runs in the site's own box. It runs `pnpm up astro-tractstack --latest` and `pnpm install` into the site's own package store, builds the site into a new release folder, and swaps it in,
   - `tractstack-go@<site>` and `tractstack-astro@<site>` are restarted.

   Builds for all sites run one at a time. A build may use up to 4 GB of memory and two cores, and is stopped after an hour.

## Keep the scripts current

The scripts in `/usr/local/lib/t8k/` (the build watcher's script, the site build script, the installer, the uninstaller and this upgrade script) belong to root, and no build changes them. A build pulls new Go code and still runs the scripts that are installed. When the upgrade script says they differ, run the command it prints, as a user with sudo:

```bash
sudo cp /home/t8k/sites/<site>/src/tractstack-go/pkg/scripts/* /usr/local/lib/t8k/
```

Running the installer for a new site refreshes them too.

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
sudo systemctl restart tractstack-astro@<site>
```

This switches only the Astro site. The Go server and the packages stay at the new version.

:::note[Not yet]

- A build moves `astro-tractstack` to its newest release. The site's other packages stay at the versions its lockfile holds, within the ranges that release of `astro-tractstack` asked for.
- The database is not backed up by an upgrade. Back it up first: see [Back up and restore](/guides/operate/back-up-and-restore/).
  :::

## Related

- [Commands and scripts](/reference/commands/)
- [What changed in Tract Stack 4](/reference/release-notes/)
- [The build system](/how-it-works/build-system/)
- [Watch a running site](/guides/operate/monitor/)
