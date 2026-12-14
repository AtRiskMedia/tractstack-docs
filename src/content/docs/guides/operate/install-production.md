---
title: Install a production site
description: How do I put a Tract Stack site on my own server?
type: how-to
reader: operator
sources:
  [
    C-OPS-01,
    C-OPS-02,
    C-OPS-03,
    C-OPS-04,
    C-OPS-05,
    C-OPS-09,
    C-OPS-14,
    C-OPS-22,
    C-TENANCY-01,
    C-TENANCY-04,
    C-TENANCY-05,
    C-WEBPRESS-16,
    OPS FTD,
    TENANCY FTD,
  ]
needs:
  [shell with sudo, Linux with systemd, a domain, Cloudflare API token file]
checked: 2026-12-13, branch four
sidebar:
  badge: Production only
---

**For:** the person with a server and sudo.
**Needs:** a Linux server with systemd, a domain whose DNS is at Cloudflare, and a Cloudflare API token file. Production install modes only.

:::caution[Known problems in this release]
Read these before you start. Each one was found by reading the Tract Stack 4 code: the installer (`t8k-install.sh`) and, for the last one, the setup route.

- **A first production install on a clean server is still unverified.** Tract Stack 4 fixed the stop at `log: command not found` in the step that creates the `t8k` user. But the next step runs `usermod -aG t8k www-data` without `sudo`, so when the installer runs as a sudo user rather than root it may stop there. The installer has not been run end to end on a clean server.
- **A stopped install leaves its lock file.** The file is `/tmp/t8k-install.lock`. The next run refuses with "Another TractStack installation is already running". When you are sure no installer is running, delete the file by hand.
- **Without the Cloudflare secrets file, the certificate is manual.** Fixed in Tract Stack 4: if `/root/.secrets/acme/cloudflare.ini` is missing or has no `dns_cloudflare_api_token` line, the installer prints "SSL issuance will use manual challenge" and goes on to the manual DNS TXT challenge. This works only in an interactive run; with `--non-interactive` it still exits there. Create the file first (step 2) to avoid it.
- **The installer installs the newest code, not a fixed version.** It clones the latest `tractstack-go` and adds `astro-tractstack@latest`.
- **Until you claim the site, anyone who can reach it can claim it.** Do step 6 as soon as the installer finishes.
  :::

## Before you start

The installer checks for these and stops if one is missing:

- Go 1.25 or newer
- `node`, `npm`, `pnpm` and `git`
- `python3` with the `bs4` (Beautiful Soup) module
- `socat`

For a production install it also needs `nginx` at `/usr/sbin/nginx`, `pm2` and `systemctl`.

The installer does **not** check these, and the site needs them:

- **Node 22.23.4 or newer.** The `astro-tractstack` package needs it.
- **Go 1.26.10 or newer.** This is the version `tractstack-go`'s `go.mod` names. The installer's own check accepts 1.25.
- **A C compiler.** The SQLite driver and the image library are built with cgo. Without a C compiler the server builds, but the database fails when the server runs.
- **Node, pnpm and pm2 in a system path.** Builds run with the path `/usr/local/go/bin:/usr/bin:/usr/local/bin:/bin`. A Node installed only for one user (for example with nvm) is not found, and builds fail.
- **An open port for the Go server.** Visitors' browsers talk to the Go server directly, over HTTPS, on its own port (10000 for the first site). The installer opens no firewall ports. Open the Go port and ports 80 and 443 yourself.

macOS and Alpine cannot complete a production install, because they have no systemd.

## Steps

1. **Choose a mode.** See [Install modes](/reference/install-modes/) for the full comparison.
   - `--prod`: one site on this server. The site id is `default`.
   - `--multi`: many sites from one Go server. The first site id is `default`. See [Run many sites on one server](/guides/operate/multi-site-and-provisioning/).
   - `--dedicated <site-id>`: a separate single-site stack with its own ports. The site id is 3 to 12 lowercase letters, digits or `-`, and cannot be `default`.

2. **Create the Cloudflare secrets file** as root at `/root/.secrets/acme/cloudflare.ini`. It needs two lines:

   ```ini
   dns_cloudflare_api_token = <your token>
   dns_cloudflare_account_id = <your account id>
   ```

   Both lines are needed. With only the token line, the scripted certificate step is skipped. See [Set up DNS and certificates](/guides/operate/certificates-and-dns/).

3. **Point the domain at the server.** On a multi-site server, the subdomains must point there too.

4. **Run the installer as a user with sudo.** Do not run it as `t8k`; the installer refuses. It also refuses to run as root, unless you add `--non-interactive`.

   To use the interactive menu:

   ```bash
   curl -fsSL https://get.tractstack.com | bash
   ```

   Choose **2) Production Install**, then **1) Production single-tenant**, **2) Production multi-tenant** or **3) Dedicated site**. Then enter your domain (and the site id, for a dedicated site).

   Or give the mode as flags. The script is `pkg/scripts/t8k-install.sh` in `tractstack-go`:

   ```bash
   ./t8k-install.sh --prod --domain example.com
   ./t8k-install.sh --multi --domain example.com
   ./t8k-install.sh --dedicated shop --domain example.com
   ```

   Write `--domain example.com` as two words. The form `--domain=example.com` fails with "Unknown option", although the help text shows it.

   Other flags: `--challenge <domain>` passes a DNS challenge alias to acme.sh. `--non-interactive` asks no questions.

5. **Answer the prompts.** On a new server the installer asks you to set a password for the `t8k` user ("Please set a password for the 't8k' user"). Then Astro's own `create astro` prompts appear, then the `create-tractstack` prompts.

6. **Claim the site at once.** Open `https://<your domain>/`. A new site sends you to `/storykeep/init`, the **Install Tract Stack** form. Fill in:
   - **Email Address**
   - **Admin Password** (at least 8 characters)
   - **Confirm Password**
   - **Enable Turso Database**, only if you want the site's database on Turso. Then fill in **Turso Database URL** and **Turso Auth Token**. The URL must be a `libsql://` or `https://` address on a host ending in `.turso.io`.

   Submit the form. You are taken to StoryKeep at `/storykeep`. You are now the main admin.

   On a multi-site server the form shows only a logo. Sites there are created with the provisioning call; see [Run many sites on one server](/guides/operate/multi-site-and-provisioning/).

:::note[Not yet]
The database choice is made once, in step 6. StoryKeep cannot change it later. **Advanced** shows the current database and says it "is managed at the infrastructure level". Tract Stack has no tool to move data between SQLite and Turso.
:::

## Check it worked

- Ask the Go server whether it is up. Use the domain and the Go port, over HTTPS:

  ```bash
  curl https://example.com:10000/health
  ```

  The answer is `{"status":"alive"}`. Use a plain GET: `curl -I` (HEAD) is not routed. `http://localhost:10000/health` does not work, because the production Go server speaks only HTTPS.

- Open `https://example.com/`. You see the site's home page. `http://` and `www.` addresses redirect to it.
- See [Watch a running site](/guides/operate/monitor/) for the service names.

## What was written where

`<site>` is `default` for `--prod` and `--multi`, or your site id for `--dedicated`.

| What                                                              | Where                                                                          |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Site folder                                                       | `/home/t8k/sites/<site>/`                                                      |
| Go source and its `.env`                                          | `/home/t8k/sites/<site>/src/tractstack-go/`                                    |
| Astro site and its `.env`                                         | `/home/t8k/sites/<site>/src/my-tractstack/`                                    |
| Go server binary                                                  | `/home/t8k/sites/<site>/bin/tractstack-go`                                     |
| Site data: config, database, logs                                 | `/home/t8k/sites/<site>/t8k-go-server/`                                        |
| Build job records                                                 | `/home/t8k/sites/<site>/jobs/`                                                 |
| Ports of every site, one line each: `<site>=<goPort>,<astroPort>` | `/home/t8k/etc/t8k-ports.conf`                                                 |
| pm2 process list                                                  | `/home/t8k/etc/pm2/ecosystem.config.js`                                        |
| Certificates                                                      | `/home/t8k/etc/letsencrypt/live/<domain>/`                                     |
| Build trigger folder                                              | `/home/t8k/state/`                                                             |
| Scripts (owned by root)                                           | `/home/t8k/scripts/`                                                           |
| nginx site                                                        | `/etc/nginx/sites-available/t8k-<site>.conf`, linked into `sites-enabled`      |
| Go service                                                        | `tractstack-go@<site>` (template `/etc/systemd/system/tractstack-go@.service`) |
| Astro process                                                     | pm2 app `astro-<site>`                                                         |
| Build watcher                                                     | `t8k-build-watcher.path` and `t8k-build-watcher.service`                       |
| Service permissions for `t8k`                                     | `/etc/sudoers.d/t8k-services`                                                  |

Ports: the first site's Go server takes port 10000 and its Astro server port 20000. Dedicated sites start at 10001 and 20001. The Astro server listens only on 127.0.0.1, behind nginx. The Go server listens on all addresses.

The nginx site redirects HTTP to HTTPS, and `www.<domain>` to `<domain>`. It serves `/media/` with a 30-day cache. Uploaded SVG files, and HTML or SVG under `/custom/`, are sent with `Content-Security-Policy: sandbox`.

:::note[Not yet]

- The nginx site adds no HSTS header, no compression and no security headers on pages. Anything else comes from your system's own `nginx.conf`.
- The installer refuses to run again for a site that already exists. It cannot repair a half-finished install.
- The Go service has `Restart=always` but no `RestartSec`. A failure that repeats ends in systemd's start limit.
  :::

## Related

- [Install modes](/reference/install-modes/)
- [Commands and scripts](/reference/commands/)
- [Files and folders](/reference/files-and-folders/)
- [Server settings](/reference/server-settings/)
- [Set up DNS and certificates](/guides/operate/certificates-and-dns/)
- [The build system](/how-it-works/build-system/)
