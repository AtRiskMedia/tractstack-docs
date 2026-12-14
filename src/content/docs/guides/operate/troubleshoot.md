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
checked: 2026-12-13, branch four
---

**For:** the person who runs the server.
**Needs:** shell access. Most checks need sudo.

Find the symptom, then follow its steps. `<site>` is `default` on a single-site or multi-site install, or the site id of a dedicated site. Log paths are in [Watch a running site](/guides/operate/monitor/).

## Visitors see "Service Temporarily Unavailable"

This is the maintenance page (`/maint`). The site could not reach the Go server.

1. Check the service: `systemctl status tractstack-go@<site>`.
2. Read why it stopped: `journalctl -u tractstack-go@<site>`.
   - A bad value in the Go `.env` stops start-up. The journal lists every bad key. Secret values are hidden.
   - The service restarts by itself (`Restart=always`). The unit sets no `RestartSec`, so systemd retries at its default pace. A failure that repeats ends in systemd's start limit, and the service stays down.
3. Fix the cause, then run `sudo systemctl restart tractstack-go@<site>`.
4. If the service is running, check the certificate. The Go server keeps its old certificate until it restarts. If that certificate has expired, browsers refuse every request to the Go server. Restart the service. See [Set up DNS and certificates](/guides/operate/certificates-and-dns/).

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

Common causes:

- **`node`, `pnpm` or `pm2` not found.** The build runs with the path `/usr/local/go/bin:/usr/bin:/usr/local/bin:/bin`. Install them where that path finds them.
- **A wrong trigger file.** Only files named `build-*.csv` in `/home/t8k/state/` are read. The line must be `site=<site>,command=build`. A line with no `site=` fails with "The trigger names no site".
- **Another build is running.** Builds run one at a time. **Rebuild site** refuses a second job while one runs.
- **A development copy.** **Rebuild site** works only on a production single-site or dedicated install.

## The installer stopped

| Message                                                                                 | Cause                                                                                                                                                                                                                          | What to do                                                                                                                                                         |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `log: command not found`                                                                | A fault in the installer's user step, fixed in Tract Stack 4.                                                                                                                                                                  | Use the Tract Stack 4 installer. A first production install on a clean server is still unverified: the next step runs `usermod` without `sudo` and may stop there. |
| "SSL issuance will use manual challenge", then the script ends                          | `/root/.secrets/acme/cloudflare.ini` is missing or has no `dns_cloudflare_api_token` line. Fixed in Tract Stack 4 for interactive runs, which go on to the manual DNS TXT challenge; a `--non-interactive` run still ends here | Create the file with both lines. See [Set up DNS and certificates](/guides/operate/certificates-and-dns/).                                                         |
| "Unknown option"                                                                        | `--domain=example.com` was used                                                                                                                                                                                                | Write `--domain example.com`.                                                                                                                                      |
| A Go version message                                                                    | Go older than 1.25                                                                                                                                                                                                             | Install Go 1.26.10 or newer.                                                                                                                                       |
| "Site '<site>' already exists", or "An older prod or multi install exists in /home/t8k" | The folder `/home/t8k/sites/<site>/` exists, or (for site `default`) the older `/home/t8k/t8k-go-server` layout exists                                                                                                         | Remove the site first ([Remove a site](/guides/operate/uninstall/)), or choose another site id.                                                                    |

The first two stops leave the installer's lock file behind. See the next section.

## A lock file blocks a re-run

The installer says "Another TractStack installation is already running". A stopped run left `/tmp/t8k-install.lock`. Check that no installer is running, then:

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

- A renamed page's old address answers 301 to the new one, as long as no other page has taken that address. With a `tractstack-go` older than the matching release, a moved page shows the not-found page. To see or change redirects, open StoryKeep > **Manage Content**, sub-tab **Redirects** (admins and editors). Scripts can also use the [HTTP API](/reference/http-api/#redirects).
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
