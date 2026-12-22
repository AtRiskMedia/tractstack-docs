---
title: The build system
description: How does a code change or an upgrade reach visitors without breaking the running Tract Stack site?
type: explanation
reader: operator, developer
sources:
  [
    C-OPS-06,
    C-OPS-07,
    C-OPS-10,
    C-OPS-18,
    C-OPS-21,
    C-EXTEND-20,
    C-EXTEND-21,
    C-EXTEND-22,
    C-EXTEND-27,
    C-RENDER-01,
    C-RENDER-10,
    C-TENANCY-09,
    "01 What is unusual items 14 and 15",
    "OPS For the docs",
    "fix real-404 (Built, not smoke-tested)",
  ]
needs: a production install made by the installer. The Rebuild site button is on single-site and dedicated installs only.
checked: 2026-12-20, branch installer
---

**For:** operators and developers. **Needs:** a production install made by the installer.

**Production only.** The **Rebuild site** button: single-site and dedicated installs only.

## The idea

A Tract Stack site has two parts: the Go backend (`tractstack-go`) and the Astro site that visitors reach, built with the `astro-tractstack` package. Content never needs a build. Code does.

A build is started by dropping a one-line trigger file into a folder on the server. A watcher sees it and builds the new site in a new folder, beside the live one. Only when the build succeeds does one switch make it live. A failed build leaves the live site exactly as it was. The three newest releases, plus the live one, stay on disk.

```text
  trigger file          build beside the live site       one switch
  ------------          --------------------------       ----------
  /home/t8k/state/  ->  releases/<new>/  (pnpm build)  ->  dist -> releases/<new>
  build-*.csv                |                                 |
                             | fails?                          | reload the site
                             v                                 v
                        live site untouched              kept: 3 newest releases
                                                               + the live one
```

## Content saves need no build

Pages, panes, menus, settings and the rest of your content live in the site's database and config files. Every page is built from them on each request. So a save in StoryKeep is live on the next page load. A save that stores a pane also rebuilds the stylesheet itself (see [How the stylesheet is built](/how-it-works/styles/)). None of this uses the build system.

## The package writes the site's own code

At every development start and every build, the `astro-tractstack` package writes its templates into the site folder. On a plain site that is more than 600 files. Every file it owns under `src/` is overwritten each time. That is how an upgrade of the package updates the whole site.

Five files are never overwritten:

- `src/generated/buildStamp.ts`
- `src/custom/HeaderWidget.astro`
- `src/custom/customHelpers.ts`
- `src/custom/CustomHero.astro` (example)
- `src/pages/codehooks/custom-hero.astro` (example)

Your own code belongs in `src/custom/` and in **Extend**. An edit to any other file under `src/` is lost at the next build. For example, the not-found page `src/pages/404.astro` is copied in at every build, so your own edits to it do not last.

## How it works: one rebuild

1. In **Extend**, an editor clicks **Rebuild site**.
2. The backend records a job and writes a trigger file to `/home/t8k/state/`. Only one rebuild per site can wait or run at a time.
3. A system watcher sees the new file and starts the build script (the concierge).
4. The concierge starts the site's build step, a separate unit that runs in the site's own box (see "Each site in its own box" below). Everything that touches the site's code happens there:
   - it writes a build stamp, then builds the site into a new folder under `releases/`,
   - it checks that the new release has its server entry file,
   - it points the `dist` link at the new release, in one step. Visitors are served from `dist`,
   - it makes the class whitelist for the stylesheet again.
5. The concierge checks what the build left: the release folder, its entry file, and where `dist` points. It trusts nothing else in the site's folder. It copies the build's log into the job's log and the new whitelist into the site's data folder.
6. It restarts the site's Astro server.
7. The job moves through **queued**, **building**, **swapping**, **reloading**, then **succeeded** or **failed**. The rebuild window shows the last 200 lines of the build log while building or after a failure.

If any step before the switch fails, the old build stamp is put back and `dist` is not touched. Visitors keep the old release.

The concierge touches a heartbeat file every 10 seconds while it runs. If a job hears no heartbeat for 30 seconds, the backend marks it failed and gives the reason.

## Each site in its own box

A site's own code, written in **Extend**, runs on the server: inside the site's Astro server, and during the site's build. So each site's Go server, Astro server and build run as systemd units with a private view of the machine:

- Of everything under `/home`, a unit sees only its own site's folders; the Go server also sees the shared `/home/t8k/state` and, read-only, `/home/t8k/log`. The Astro server sees the site's frontend folder, read-only, and nothing else: not the site's settings, not its database, not its certificate.
- It cannot see or signal another site's processes, and it cannot use `sudo`.
- It has its own `/tmp`, and limits on memory, processes and processor time.
- Each site has its own package store, so no file in its `node_modules` is shared with another site.

The concierge and the upgrade script run outside any box, and can read every site. For that reason they run nothing inside a site's frontend folder: no `pnpm`, no `git`, no script of the site's. The build is the box's work.

What a box does not limit: disk space; and inside one site, an editor's code can act as that site's admin, which is what Extend is for.

## Upgrades use the same path

An upgrade writes a trigger with the command `build`. The concierge then updates and compiles the Go backend; the site's boxed build step moves the package to its newest release and builds the site the same way; then the backend and the Astro server are restarted. A `build` job writes no job record; its outcome is in the system journal of the build watcher. A trigger that fails is deleted, whichever command it holds; to try again, queue the build again.

## What the editor sees

The StoryKeep dashboard has a **Site Build** card. It shows when the live release was built and its id, and **Last rebuild:** with the last job's status. On a development copy it shows **Live (dev)**.

## Rolling back

Each successful rebuild saves a restore point of your site's design: your code in `src/custom/`, your hooks and routes, uploaded assets and `custom.css`. In **Extend** > **History**, **Restore site to this point** puts those files back and starts a rebuild. Three restore points are kept by default. Each Extend file also keeps its own last versions.

A restore point holds no pages, resources, settings or database content.

## What follows from this

- A build that fails never replaces the live site.
- A content edit never waits for a build.
- An upgrade updates every file the package owns.
- Several sites on one host build one at a time, in turn.

## Limits of this design

- There is no rollback command outside **Extend**. Older releases stay on disk; switching back means changing the `dist` link by hand.
- The **Rebuild site** button exists only on single-site and dedicated installs. On a multi-site server, Extend answers 403. A development copy has no rebuild.
- The only check before the switch is that the release has its server entry file. Code that builds but fails when it runs does go live. The way back is a restore point.
- A failed restart of the Astro server is logged as a warning, and the job still moves on.
- Builds and the Astro servers find `node` and `pnpm` through `/home/t8k/etc/t8k-build.env`, which the installer writes. A tool inside a home folder, for example under nvm, is invisible to them; the installer refuses such a host.
- The build scripts in `/usr/local/lib/t8k` are not refreshed by a build. The upgrade script says when they differ from the newest checkout and prints the command that refreshes them.
- A build is stopped after an hour, or when it passes 4 GB of memory.
- `git pull` uses whatever branch each checkout is on.
- The class whitelist is written only to `config/default/`, not per site.

Full list: [Limits](/reference/limits/).

:::note[In the code]

- Watcher: `t8k-build-watcher.path` watches `/home/t8k/state` and starts `t8k-build-watcher.service`, which runs `/usr/local/lib/t8k/t8k-concierge.sh` as `t8k`. It starts the concierge when the folder changes, and again when the concierge ends while a `build-*.csv` file is still waiting.
- Boxed build: the concierge writes `sites/<site>/build-request.env` and runs `sudo systemctl start tractstack-build@<site>`, which runs `/usr/local/lib/t8k/t8k-site-build.sh`.
- The box: `ProtectHome=tmpfs` with `BindPaths=`/`BindReadOnlyPaths=`, `PrivateUsers=yes`, `PrivatePIDs=yes`, `NoNewPrivileges=yes`, `PrivateTmp=yes`, `PrivateIPC=yes`, `ProtectSystem=strict`; units `tractstack-go@`, `tractstack-astro@`, `tractstack-build@`.
- Trigger lines: `site=<site>,command=build` or `site=<site>,command=rebuild-frontend,job=<ULID>`, in a file `build-<anything>.csv`.
- Release build: `pnpm build --outDir releases/<name>`, check `server/entry.mjs`, then `ln -sfn ... dist.tmp && mv -Tf dist.tmp dist`.
- Jobs: `sites/<site>/jobs/<jobId>.json`, `.log`, `latest.json`; 20 newest kept. Heartbeat: `/home/t8k/log/concierge.heartbeat`.
- Routes: `POST /api/v1/extend/rebuild`, `GET /api/v1/extend/rebuild/latest`, `GET /api/v1/extend/rebuild/:jobId`; Astro `/api/extend/stamp`.
- Restore points: `EXTEND_SITE_HISTORY_SLOTS` (3). File history: `EXTEND_FILE_HISTORY_SLOTS`.
  :::

## Related

- [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/)
- [Upgrade](/guides/operate/upgrade/)
- [Commands and scripts](/reference/commands/)
- [Files and folders](/reference/files-and-folders/)
