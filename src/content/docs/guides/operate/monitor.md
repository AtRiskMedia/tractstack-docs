---
title: Watch a running site
description: How do I know a Tract Stack site is healthy?
type: how-to
reader: operator
sources:
  [
    C-OPS-05,
    C-OPS-07,
    C-OPS-11,
    C-OPS-12,
    C-OPS-14,
    C-OPS-15,
    C-OPS-16,
    C-TENANCY-15,
    OPS FTD,
    TENANCY FTD,
  ]
needs: [shell with sudo, or an admin account for the SysOp console]
checked: 2026-12-20, branch installer
---

**For:** the person who runs the server, and site admins.
**Needs:** shell access for the services and log files. An admin account for the SysOp console.

## The two health routes

| Route                | Answer                                                                                                                    | Use it for                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `GET /health`        | `{"status":"alive"}`                                                                                                      | Is the Go process up? It checks no site.                                            |
| `GET /api/v1/health` | `{"status":"ok","healthy":true,...}` for a working site. `{"needsSetup":true}` for a site not yet claimed. 503 otherwise. | Is this site working? The site comes from the `X-Tenant-ID` header or the hostname. |

Call them on the Go port, over HTTPS on a production install:

```bash
curl https://example.com:10000/health
```

Only GET is answered. A HEAD request (`curl -I`) is not routed. On a development copy, use `http://localhost:8080/health`.

The site's own pages check `/api/v1/health` before they render. If the Go server cannot be reached, visitors see the maintenance page (`/maint`). It shows "Service Temporarily Unavailable" and checks again every 30 seconds. Once the server answers, it sends the visitor to the home page (not always the page they asked for). After 240 checks (2 hours) it stops and shows "Extended outage detected. Please contact support."

## Services and processes

`<site>` is `default` for a single-site or multi-site install, or the site id of a dedicated site.

| Part           | Name                                                                    | Check it                                   |
| -------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| Go server      | systemd service `tractstack-go@<site>`                                  | `systemctl status tractstack-go@<site>`    |
| Astro server   | systemd service `tractstack-astro@<site>`                               | `systemctl status tractstack-astro@<site>` |
| A site's build | systemd service `tractstack-build@<site>`, started by the build watcher | `journalctl -u tractstack-build@<site>`    |
| Build watcher  | `t8k-build-watcher.path`, `t8k-build-watcher.service`                   | `systemctl status t8k-build-watcher.path`  |
| nginx          | site file `t8k-<site>.conf`                                             | `sudo nginx -t`                            |

The Go and Astro services start again after a reboot. Each restarts 5 seconds after it stops, and gives up after 10 starts in 5 minutes; `systemctl status` then shows it as failed.

## Log files

| Log                                                        | Where                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------- |
| Go server, one file per channel                            | `/home/t8k/sites/<site>/t8k-go-server/log/<channel>.log`                  |
| Go server, everything it prints, including the request log | `journalctl -u tractstack-go@<site>`                                      |
| Builds started by the upgrade script                       | `journalctl -u t8k-build-watcher.service`                                 |
| Builds started by **Rebuild site**                         | `/home/t8k/sites/<site>/jobs/<jobId>.json` and `.log`, plus `latest.json` |
| Astro server                                               | `journalctl -u tractstack-astro@<site>`                                   |

The Go server writes JSON lines, one file per channel. There are 16 channels: `system`, `startup`, `shutdown`, `auth`, `content`, `analytics`, `cache`, `database`, `tenant`, `sse`, `performance`, `slow-query`, `memory`, `alert`, `debug`, `trace`.

Queries slower than `SLOW_QUERY_THRESHOLD` (500 ms by default) go to `slow-query.log`.

## Change the log level

The default level is set by `LOG_VERBOSITY` in the Go `.env`: `TRACE`, `DEBUG`, `INFO`, `WARN` (the default) or `ERROR`. A change to `.env` needs a restart.

To change a channel's level without a restart, use the **Logs** tab of the SysOp console (below). The routes are `GET` and `POST /api/v1/sysop/logs/levels`.

- On a single-site install, any admin may change levels.
- On a multi-site server, levels apply to the whole server. Only the main admin of the site `default` may read or change them.

## The SysOp console

1. Sign in to StoryKeep as an admin.
2. Click the terminal icon in the StoryKeep header (its tooltip is **Admin Terminal**). The **Admin System Operations Panel** opens.

It has six tabs: **Dashboard**, **Graph**, **Cache**, **Status**, **Analytics** and **Logs**. It shows live counts of sessions, visits and cached content, an activity graph, a map of live sessions, and a live log stream you can filter by channel and level.

You can also open it on the Go port: `https://<domain>:<goPort>/sysop`.

On a multi-site server, each site's admins see only their own site's log lines. The console only shows data. It cannot create, pause or delete sites.

## The Site Build card

The StoryKeep dashboard has a **Site Build** card. It shows:

- the time and id (**Build** `<id>`) of the build that is live,
- on a production single-site or dedicated install, where **Rebuild site** exists: **Last rebuild:** and the result of the last rebuild (for example `succeeded` or `failed`).

On a development copy it shows **Live (dev)**.

## Check it worked

- `/health` answers `{"status":"alive"}`.
- `systemctl status tractstack-go@<site>` shows `active (running)`.

:::note[Not yet]

- **No log rotation.** The log files grow without limit. Rotate them with your system's own tools.
- **No metrics endpoint.**
- The SysOp page files on the Go port load without a login. Its data needs an admin sign-in.
  :::

## Related

- [Routes](/reference/routes/)
- [Server settings](/reference/server-settings/)
- [Files and folders](/reference/files-and-folders/)
- [Troubleshoot](/guides/operate/troubleshoot/)
