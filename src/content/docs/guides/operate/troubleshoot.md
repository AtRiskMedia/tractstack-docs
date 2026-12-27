---
title: Troubleshoot
description: Something is wrong with a running site or an install; where do I look?
type: how-to
reader: operator
sources:
  [
    C-RENDER-16,
    C-RENDER-02,
    C-TENANCY-08,
    C-OPS-01,
    C-OPS-03,
    C-OPS-05,
    C-OPS-06,
    C-OPS-07,
    C-OPS-11,
    C-OPS-14,
    C-OPS-20,
    C-SESSION-14,
    SESSION FTD,
    fix real-404 (as built),
  ]
needs: [shell with sudo]
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** the person who runs the server.
**Needs:** shell access. Most checks need sudo.

Find the symptom, then follow its steps. `<site>` is `default` on a single-site or multi-site install, or the site id of a dedicated site. Log paths are in [Watch a running site](/guides/operate/monitor/).

## Visitors see "Service Temporarily Unavailable"

This is the maintenance page (`/maint`). The site could not reach the Go server.

1. Check the service: `systemctl status tractstack-go@<site>`.
2. Read why it stopped: `journalctl -u tractstack-go@<site>`.
   - A bad value in the Go `.env` stops start-up. The journal lists every bad key. Secret values are hidden.
   - The service restarts by itself, 5 seconds after it stops. After 10 starts in 5 minutes systemd gives up and the service stays down; `systemctl status` then shows it as failed.
3. Fix the cause, then run `sudo systemctl restart tractstack-go@<site>`. After systemd has given up, use `sudo systemctl reset-failed tractstack-go@<site>` first.
4. If the service is running, check the certificate: `openssl s_client -connect <domain>:<goPort> </dev/null 2>/dev/null | openssl x509 -noout -dates`. The Go server loads a renewed certificate by itself, so an expired one means the renewal did not happen. See [Set up DNS and certificates](/guides/operate/certificates-and-dns/).

Visitors return by themselves: the maintenance page checks every 30 seconds.

## One site answers 503, the others work

On a server with several sites, a site whose start-up steps failed, or took over 15 seconds, is set aside. Its requests get 503 with a `Retry-After` header. It is retried after 30 seconds, then after double the wait, up to 10 minutes.

1. Find the cause in `/home/t8k/sites/<site>/t8k-go-server/log/startup.log` and `tenant.log`, or in the journal. The sites set aside are printed at start.
2. One known cause: a site set to use Turso whose Turso URL or token is missing. It fails to open instead of falling back to an empty local database.
3. After the fix, wait for the next retry, or restart the Go server.

## A build did not go live

A failed build leaves the old site live. Find out why it failed:

- **After Rebuild site (Extend):** the **Site Build** card shows "Last rebuild:" and the result. The job record and log are in `/home/t8k/sites/<site>/jobs/`: `<jobId>.json`, `<jobId>.log` and `latest.json`.
- **After an upgrade, or a trigger you wrote:** such a build writes no job record. Read `journalctl -u t8k-build-watcher.service`.

A trigger that fails is deleted, so a failed build is not tried again by itself. After the fix, queue the build again: press **Rebuild site**, run the upgrade script, or write the trigger again.

Common causes:

- **`node` or `pnpm` not found.** Builds and the Astro servers take their path from `/home/t8k/etc/t8k-build.env`, which the installer writes on every install. They also see nothing under `/home`, `/root` or `/run/user`: a tool installed only for one user is invisible to them. Install it system-wide.
- **The build ran out of memory or time.** A site's build may use 4 GB of memory, 256 processes and two cores, and is stopped after an hour. Read `journalctl -u tractstack-build@<site>`.
- **A wrong trigger file.** Only files named `build-*.csv` in `/home/t8k/state/` are read. The line must be `site=<site>,command=build`. A line with no `site=` fails with "The trigger names no site".
- **Another build is running.** Builds run one at a time. **Rebuild site** refuses a second job while one runs.
- **A development copy.** **Rebuild site** works only on a production single-site or dedicated install.

## The installer stopped

The installer checks the server before it creates anything for a site, and lists everything it finds wrong at once. Then no site was created, and you can fix the list and run it again. (On Debian 13 it first offers to install missing tools; what it installed stays.) The list names each thing; these need a word more:

| Message                                                                                 | Cause                                                                                        | What to do                                                                                                                                                                                      |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "This system is not Debian"                                                             | Production installs run on Debian, Ubuntu and systems that declare themselves Debian-like    | Use a Debian server, or a quick install (`--quick`) for a development copy.                                                                                                                     |
| "systemd … found, but 257 or newer is needed"                                           | Each site runs in a box that needs systemd 257                                               | Use Debian 13 or newer.                                                                                                                                                                         |
| "… is at …, inside a home folder"                                                       | `node`, `pnpm` or `python3` is installed for one user only                                   | Install it system-wide, under `/usr` or `/usr/local`.                                                                                                                                           |
| "No certificate is held for … and … holds no Cloudflare API token"                      | `/root/.secrets/acme/cloudflare.ini` is missing or has no token                              | Create the file with the token line. See [Set up DNS and certificates](/guides/operate/certificates-and-dns/).                                                                                  |
| "… does not reach this host on port …"                                                  | The domain does not point at this server, or the Go port is closed                           | Point the domain (and, for `--multi`, its subdomains) at the server, and open the Go port.                                                                                                      |
| "… resolves to the loopback address"                                                    | An `/etc/hosts` entry for the domain                                                         | Remove it; the check must leave the server.                                                                                                                                                     |
| "Port …, the Go port for site …, is in use"                                             | Something else listens on the port the site would get                                        | Stop it, or free the port.                                                                                                                                                                      |
| "Site '<site>' already exists", or "An older prod or multi install exists in /home/t8k" | The folder `/home/t8k/sites/<site>/` exists, or (for site `default`) the older layout exists | For an existing site, run the uninstall command the message prints, then install again. See [Remove a site](/guides/operate/uninstall/). The older layout has no command: move it away by hand. |
| "The t8k user builds and runs every site and cannot use these"                          | A tool is where only the installing user can reach it                                        | Install it system-wide and run the installer again. So far only the `t8k` user, its `.profile`, its build environment file and its sudo rights exist; none blocks the next run.                 |
| "acme.sh could not issue the certificate", with acme.sh's own last lines                | Let's Encrypt or Cloudflare refused: read the lines                                          | Fix the cause and run the installer again. The installer has already removed the empty site folder it made.                                                                                     |
| "The install finished its steps, but the site does not answer"                          | The Go server or the Astro server is not answering through the domain                        | Read the two journals the message names. The site is installed: fix the cause and restart the service.                                                                                          |
| "This is a testing build of the installer"                                              | A testing copy of the installer, which installs the frontend from a file it does not find    | Use the released installer.                                                                                                                                                                     |

## A lock file blocks a re-run

The installer says "Another TractStack installation is already running". The installer removes its lock file, `/tmp/t8k-install.lock`, however it ends. The file is left only when a run was killed outright (`kill -9`, a power cut). Check that no installer is running, then:

```bash
sudo rm /tmp/t8k-install.lock
```

## Search returns nothing

The search tables can be refilled from the saved content. Run this as `t8k`, from the Go source folder, so the server's `.env` is read:

```bash
sudo -u t8k bash -c 'cd /home/t8k/sites/<site>/src/tractstack-go && ../../bin/tractstack-go --rebuild-fts'
```

It opens every active site, refills its search tables, and prints counts per site. It does not start a server, and it is safe to run while the server runs. A site that fails is skipped; the others go on.

## A page answers 500 after adding a widget

A **Belief Widget**, **Identify As Widget** or **Toggle Belief Widget** with its first or second setting missing or empty stops the page from rendering. The whole page then answers 500. The journal shows the error.

Give the widget both settings, or remove it. This is a known fault; see [Widgets](/reference/widgets/).

## A page address answers 404

**New in Tract Stack 4.** An address with no page behind it answers with status 404 and the "404 - Page Not Found" page, at the address asked for. It no longer redirects to the home page.

- A renamed page's old address answers 301 to the new one, as long as no other page has taken that address. With a `tractstack-go` older than the matching release, a moved page shows the not-found page. To see or change redirects, open StoryKeep > **Content**, sub-tab **Redirects** (admins and editors). Scripts can also use the [HTTP API](/reference/http-api/#redirects).
- A missing file under `/media/` or `/custom/` gets nginx's own 404.

## Sign-in says "Too many attempts"

After 10 failed sign-ins in 15 minutes, for the same site, address and account, sign-in answers 429 "Too many attempts" with a `Retry-After` header. A successful sign-in clears the count.

- Wait 15 minutes, or
- restart the Go server. The counts are kept in memory and are lost on restart.

## Related

- [Watch a running site](/guides/operate/monitor/)
- [Limits](/reference/limits/)
- [Commands and scripts](/reference/commands/)
- [The build system](/how-it-works/build-system/)
