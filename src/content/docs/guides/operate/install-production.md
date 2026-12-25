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
  [
    shell with sudo,
    Debian with systemd 257 or newer,
    a domain,
    Cloudflare API token file,
  ]
checked: 2026-12-20, branch installer
sidebar:
  badge: Production only
---

**For:** the person with a server and sudo.
**Needs:** a Debian 13 server (a clean one will do: the installer installs the tools it needs), a user with sudo, a domain whose DNS is at Cloudflare, and a Cloudflare API token file. Production install modes only.

:::caution[Known problems in this release]
Read these before you start.

- **A complete production install on a clean server has not been verified yet.** Each step of the installer is tested with the system's commands replaced; the installer as a whole has not been run end to end.
- **The installer installs the newest code, not a fixed version.** It clones the latest `tractstack-go` and installs the latest `astro-tractstack`. The Astro version is the one that release of `astro-tractstack` names.
  :::

## Before you start

### On a clean Debian 13

A clean Debian 13 has none of the tools a site needs, and its own Go (1.24) and Node.js (20) packages are too old. On Debian 13 the installer therefore starts by listing what is missing and asking "Install these now? [y/N]". It installs nothing without a yes typed at the terminal: with `--non-interactive` it lists what is missing, installs none of it, and the check below stops the run. It installs only what is missing or too old, and leaves alone every tool the server already has in a new enough version:

- **Debian packages**, with `apt-get`: `git`, `curl`, `ca-certificates`, `tar`, `openssl`, `cron`, `bind9-dnsutils`, `build-essential`, `python3`, `python3-bs4`, `nginx`.
- **Go**, the version the installer requires, from `https://go.dev/dl/`, unpacked into `/usr/local/go`. A Go already in that folder is replaced. `go` and `gofmt` are linked in `/usr/local/bin`. Only on amd64 and arm64.
- **Node.js 26**, from NodeSource's packages. Their set-up script adds `deb.nodesource.com` to the server's package sources.
- **pnpm**, the latest release, with `npm install -g`.

If you answer no, nothing is installed, and the check below reports what is missing. If a step fails, the installer stops and names it; what it had installed stays, and you can run it again. On any other system, Ubuntu included, the installer installs no tools: install them yourself. A quick install on Debian 13 is offered the same, without `openssl`, `cron`, `bind9-dnsutils` and `nginx`.

The installer needs `sudo` itself, and a user who may use it. As root on a server that has neither:

```bash
apt-get update && apt-get install -y sudo
adduser <name>
usermod -aG sudo <name>
```

### What the installer checks

Then the installer checks the server before it creates anything for a site. It reports everything it finds wrong in one list, and stops with no site created. It checks:

- **The system is Debian.** Ubuntu, and any system that declares itself Debian-like, goes on with the line "Note: This installer has been tested and designed for Debian." Any other system is refused for a production install; a quick install works anywhere.
- **systemd 257 or newer.** Each site runs in a box that needs it. Debian 13 has it.
- **Go 1.26.10 or newer**, and a C compiler (`cc` or `gcc`). The SQLite driver and the image library are built with cgo.
- **Node 22.23.4 or newer**, with `npm`, `pnpm` and `git`.
- **`node`, `pnpm` and `python3` outside any home folder.** A site's servers and builds see nothing under `/home`, `/root` or `/run/user`. A Node installed only for one user (for example with nvm) is refused; install it system-wide.
- **`python3` with the `bs4` (Beautiful Soup) module**, `curl`, `tar`, `openssl` and `crontab` (the `cron` package).
- **`nginx` at `/usr/sbin/nginx`**, and `systemctl`.
- **A certificate can be had:** the Cloudflare secrets file holds an API token (step 2), or root's store already holds a certificate for the domain.
- **The domain is a hostname:** lowercase letters, digits, `-` and `.`.
- **The site does not exist yet.** The installer never installs over an existing site.
- **The domain reaches this server on the Go port** (step 3).

After it has created the `t8k` user, the installer checks once more that `t8k` can run `go`, `node`, `pnpm`, `npm`, `git` and `python3`, and import `bs4`. If not, it stops there; only the user, its `.profile`, its build environment file (`/home/t8k/etc/t8k-build.env`) and its sudo rights exist then, and none of them blocks the next run.

## Steps

1. **Choose a mode.** See [Install modes](/reference/install-modes/) for the full comparison.
   - `--prod`: one site on this server. The site id is `default`.
   - `--multi`: many sites from one Go server. The first site id is `default`. See [Run many sites on one server](/guides/operate/multi-site-and-provisioning/).
   - `--dedicated <site-id>`: a separate single-site stack with its own ports. The site id is 3 to 12 characters: lowercase letters and digits, with `-` only between the first and the last. It cannot be `default`.

2. **Create the Cloudflare secrets file** as root at `/root/.secrets/acme/cloudflare.ini`. The token line is enough:

   ```ini
   dns_cloudflare_api_token = <your token>
   ```

   A `dns_cloudflare_account_id = <your account id>` line is used when it is there. Without a token in this file the installer stops before it changes anything, unless root's store already holds a certificate for the domain: there is no manual way round it. See [Set up DNS and certificates](/guides/operate/certificates-and-dns/).

3. **Point the domain at the server, and open its ports.** Visitors' browsers talk to the Go server directly, over HTTPS, on its own port (10000 for the first site). Open that port and ports 80 and 443; the installer opens no firewall ports. On a multi-site server, the subdomains must point at the server too.

   The installer proves this before it creates anything. It listens for a moment on the Go port, and fetches a random string from itself through your domain: over IPv4, and over IPv6 when the domain has an IPv6 record. A `--multi` install also fetches it through one made-up subdomain, which proves the wildcard record. `www.<domain>` is not checked. A domain that resolves to a loopback address is refused.

4. **Run the installer as a user with sudo.** Do not run it as `t8k`; the installer refuses. It also refuses to run as root, unless you add `--non-interactive`.

   To use the interactive menu:

   ```bash
   curl -fsSL https://get.tractstack.com | bash
   ```

   Choose **2) Production Install**, then **1) Production single-tenant**, **2) Production multi-tenant** or **3) Dedicated site**. Then enter your domain (and the site id, for a dedicated site), and say whether you want the example components.

   Or give the mode as flags. The script is `pkg/scripts/t8k-install.sh` in `tractstack-go`:

   ```bash
   ./t8k-install.sh --prod --domain example.com
   ./t8k-install.sh --multi --domain example.com
   ./t8k-install.sh --dedicated shop --domain example.com
   ```

   `--domain example.com` and `--domain=example.com` are both accepted; so are `--dedicated`, `--challenge` and `--redirect-domain` in either form.

   Other flags: `--examples` includes the example components (CodeHooks); without it they are left out. `--challenge <domain>` names the server's challenge domain, where the certificate of a name whose DNS is elsewhere is validated (see [A name whose DNS is elsewhere](/guides/operate/certificates-and-dns/#a-name-whose-dns-is-elsewhere)). `--redirect-domain <domain>` gives the site a redirect domain, a name that only sends the visitor to the site's domain; give it once for each (see [Redirect domains](/guides/operate/certificates-and-dns/#redirect-domains)). `--non-interactive` asks no questions. `--standby` is for a copy of a live site on another server: it skips the check that the domain reaches this server.

5. **Answer the prompt.** On a new server an interactive install asks you to set a password for the `t8k` user ("Please set a password for the 't8k' user"). On a Debian 13 that lacks tools it first asks "Install these now? [y/N]". Nothing else is asked while it works.

   The installer ends by asking the new site for an answer: the Go server's `/health` on its own port, and the site itself through nginx, each for up to a minute. If either does not answer, the install fails and says where to look. It also fails when the site answers only by sending the visitor to `/maint`: that is the frontend unable to reach the Go server (`PUBLIC_GO_BACKEND` in the site's frontend `.env`). A `--standby` install does not judge that redirect, because its frontend asks the live server.

6. **Claim the site with the setup code.** The last thing the installer prints is a setup code, four groups of six characters. Open `https://<your domain>/`. A new site sends you to `/storykeep/init`, the **Install Tract Stack** form. Fill in:
   - **Setup Code**: the code the installer printed. It is also `SETUP_CODE` in the Go server's `.env`.
   - **Email Address**
   - **Admin Password** (at least 8 characters)
   - **Confirm Password**
   - **Enable Turso Database**, only if you want the site's database on Turso. Then fill in **Turso Database URL** and **Turso Auth Token**. The URL must be a `libsql://` or `https://` address on a host ending in `.turso.io`.

   Submit the form. You are taken to StoryKeep at `/storykeep`. You are now the main admin.

   Without the code the server refuses the form, so nobody who finds the site first can claim it. The code works once.

   On a multi-site server the form shows only a logo. Sites there are created with the provisioning call; see [Run many sites on one server](/guides/operate/multi-site-and-provisioning/).

:::note[Not yet]
The database choice is made once, in step 6. StoryKeep cannot change it later. **Advanced** shows the current database and says it "is managed at the infrastructure level". Tract Stack has no tool to move data between SQLite and Turso.
:::

## If the install stops

- **Before anything was created** (the checks above): fix what the list names and run the installer again.
- **With the site half made:** the next run stops at "already exists" and prints the command that takes the half-made site out of the way:

  ```bash
  sudo /usr/local/lib/t8k/t8k-uninstall.sh site <site>
  ```

  Nothing is deleted; the files go to `/home/t8k/removed/`. Then run the installer again. A run that stops with nothing yet in the site's folder removes the empty folders itself.

- **The lock file** `/tmp/t8k-install.lock` is removed however the installer ends. If a run was killed outright (`kill -9`, a power cut) and the file is still there, delete it when you are sure no installer is running.

## Check it worked

The installer has already asked the site for an answer (step 5). To ask again yourself:

- Ask the Go server whether it is up. Use the domain and the Go port, over HTTPS:

  ```bash
  curl https://example.com:10000/health
  ```

  The answer is `{"status":"alive"}`. Use a plain GET: `curl -I` (HEAD) is not routed. `http://localhost:10000/health` does not work, because the production Go server speaks only HTTPS.

- Open `https://example.com/`. You see the site's home page. `http://` and `www.` addresses redirect to it.
- See [Watch a running site](/guides/operate/monitor/) for the service names.

## What was written where

`<site>` is `default` for `--prod` and `--multi`, or your site id for `--dedicated`.

| What                                                              | Where                                                                                |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Site folder                                                       | `/home/t8k/sites/<site>/`                                                            |
| Go source and its `.env`                                          | `/home/t8k/sites/<site>/src/tractstack-go/`                                          |
| Astro site and its `.env`                                         | `/home/t8k/sites/<site>/src/my-tractstack/`                                          |
| The site's own package store                                      | `/home/t8k/sites/<site>/src/pnpm-store/`                                             |
| Go server binary                                                  | `/home/t8k/sites/<site>/bin/tractstack-go`                                           |
| Site data: config, database, logs                                 | `/home/t8k/sites/<site>/t8k-go-server/`                                              |
| The site's certificate and key                                    | `/home/t8k/sites/<site>/certs/`                                                      |
| The Astro server's port, and the site's domain                    | `/home/t8k/sites/<site>/site.env`                                                    |
| Build job records                                                 | `/home/t8k/sites/<site>/jobs/`                                                       |
| Ports of every site, one line each: `<site>=<goPort>,<astroPort>` | `/home/t8k/etc/t8k-ports.conf`                                                       |
| Where builds and the Astro servers find their tools               | `/home/t8k/etc/t8k-build.env`                                                        |
| Build trigger folder                                              | `/home/t8k/state/`                                                                   |
| Scripts (every part of the path owned by root)                    | `/usr/local/lib/t8k/`                                                                |
| Certificates as acme.sh keeps and renews them (root only)         | `/etc/t8k/certs/<domain>/`, with the renewal hook `/etc/t8k/cert-hook.sh`            |
| acme.sh, installed for root                                       | `/root/.acme.sh/`                                                                    |
| nginx site                                                        | `/etc/nginx/sites-available/t8k-<site>.conf`, linked into `sites-enabled`            |
| Go service                                                        | `tractstack-go@<site>` (template `/etc/systemd/system/tractstack-go@.service`)       |
| Astro service                                                     | `tractstack-astro@<site>` (template `/etc/systemd/system/tractstack-astro@.service`) |
| Build step, started by the build watcher for one site at a time   | `tractstack-build@<site>` (template `/etc/systemd/system/tractstack-build@.service`) |
| Build watcher                                                     | `t8k-build-watcher.path` and `t8k-build-watcher.service`                             |
| Service permissions for `t8k`                                     | `/etc/sudoers.d/t8k-services`                                                        |

Ports: the first site's Go server takes port 10000 and its Astro server port 20000. Dedicated sites start at 10001 and 20001. A port that something on the server already listens on is passed over. The Astro server listens only on 127.0.0.1, behind nginx. The Go server listens on all addresses.

Each site's Go server, Astro server and build run in a box of their own: of everything under `/home` they see only their own site's folders (the Go server also the shared `/home/t8k/state` and, read-only, `/home/t8k/log`), they cannot see another site's processes, and they cannot use `sudo`. The Astro server sees only the site's frontend folder, read-only. See [The build system](/how-it-works/build-system/).

The nginx site file is the installer's own: it is written whole, at install and again by `t8k-domains.sh` whenever it has to be, so do not edit it by hand. It redirects HTTP to HTTPS, and `www.<domain>` to `<domain>`. A site's redirect domains are in a second file beside it, `t8k-<site>-redirects.conf`. It serves `/media/` with a 30-day cache. Uploaded SVG files, and HTML or SVG under `/custom/`, are sent with `Content-Security-Policy: sandbox`.

The Go and Astro services restart 5 seconds after they stop, and give up after 10 starts in 5 minutes.

:::note[Not yet]

- The nginx site adds no HSTS header, no compression and no security headers on pages. Anything else comes from your system's own `nginx.conf`.
- The installer does not repair a half-made site. It is taken out of the way and installed again (see "If the install stops").
  :::

## Related

- [Install modes](/reference/install-modes/)
- [Commands and scripts](/reference/commands/)
- [Files and folders](/reference/files-and-folders/)
- [Server settings](/reference/server-settings/)
- [Set up DNS and certificates](/guides/operate/certificates-and-dns/)
- [The build system](/how-it-works/build-system/)
