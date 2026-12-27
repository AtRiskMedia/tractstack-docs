---
title: Remove a site
description: How do I take a site off the server, and put it back or delete it for good?
type: how-to
reader: operator
sources: [C-OPS-19, C-OPS-02, C-TENANCY-06, OPS FTD]
needs: [shell with root access, production install]
checked: 2026-12-20, branch installer
sidebar:
  badge: Production only
---

**For:** the person with a server and root access.
**Needs:** a production install.

The uninstaller does not delete a site. It stops the site and moves its files into `/home/t8k/removed/`.

## Steps

1. **Run the uninstaller as root** with one of these choices:

   ```bash
   sudo /usr/local/lib/t8k/t8k-uninstall.sh site <site-id>
   sudo /usr/local/lib/t8k/t8k-uninstall.sh main
   sudo /usr/local/lib/t8k/t8k-uninstall.sh tenant <id> [<id> ...]
   sudo /usr/local/lib/t8k/t8k-uninstall.sh all
   ```

   - `site <site-id>`: the site with this id, for example a dedicated site.
   - `main`: the site `default` (a single-site or multi-site install).
   - `tenant <id> [<id> ...]`: sites of a multi-site install, and not the install itself. New in 2.20.0. The Go server is stopped while they are taken out, so every site of that install is away for some seconds, once for all the ids you give.
   - `all`: every site on the server. Refused while a `tractstack-saas.service` exists on the server.

   With no choice, it shows a menu, "Choose what to uninstall:". Pick a site from the list, or `*` for all. Add `--non-interactive` to skip the questions.

2. **Confirm** at "Are you sure? [y/N]".

3. **With `all`, answer two more questions** at the end. Each is no unless you answer `y`, and neither is asked with `--non-interactive`:
   - "Remove the t8k user's sudo rights (`/etc/sudoers.d/t8k-services`)?"
   - "Remove root's acme.sh (`/root/.acme.sh`: its cron job, its certificates and its saved Cloudflare token)?"

## What it does

For each site it:

- takes the site's domain off acme.sh's renewal list (`acme.sh --remove`), so its certificate is not renewed for a site that is gone, and moves root's copy of the certificate (`/etc/t8k/certs/<domain>/`) and acme.sh's own folder for the domain (`/root/.acme.sh/<domain>_ecc/`, which holds its key) aside with the site,
- removes the site's line from `/home/t8k/etc/t8k-ports.conf` (the old file is kept),
- stops and disables `tractstack-astro@<site>` and `tractstack-go@<site>`, and stops a build of the site that is running,
- moves the site's nginx files and `/home/t8k/sites/<site>` into `/home/t8k/removed/<site>-<time>/`. The site's own copy of its certificate is in its folder and moves with it,
- checks the nginx config with `nginx -t` and reloads nginx.

It also takes a site whose install stopped part-way: one that has a folder in `/home/t8k/sites/` and no line in the ports file yet.

When no site is left, it also moves the build watcher units and the three service templates (Go, Astro, build) into `/home/t8k/removed/shared-<time>/`.

On a multi-site install, `main` removes every site the Go server serves, because they all live in the site `default`.

Nothing is deleted, with one exception. If you answer yes to removing root's acme.sh, `/root/.acme.sh` is deleted, not moved: it holds the Cloudflare token, and `/home/t8k/removed/` is not the place for it. The renewal hook and `/etc/t8k/certs` are moved aside then, and the sudoers file is moved aside when you answer yes to that.

## What it leaves

It leaves:

- the `t8k` user and `/home/t8k`,
- your Cloudflare secrets file, `/root/.secrets/acme/cloudflare.ini`,
- the scripts in `/usr/local/lib/t8k/`,
- `/etc/sudoers.d/t8k-services` and root's acme.sh, unless you ran `all` and answered yes.

Restoring a removed site means issuing its certificate again.

## Check it worked

- `systemctl status tractstack-go@<site>` shows the service as inactive.
- `systemctl status tractstack-astro@<site>` shows the service as inactive.
- `/home/t8k/removed/` has a folder named `<site>-<time>`.

## Delete it for good

When you are sure you do not need the site:

```bash
sudo rm -rf /home/t8k/removed/<site>-<time>
```

The site's data, database and settings are in that folder. Back it up first if you might want them later. See [Back up and restore](/guides/operate/back-up-and-restore/).

## Put it back

There is no command that puts a site back. The moved folder holds the whole site folder and its nginx files. Putting it back is manual work: return the files to their old places, restore the site's line in the ports file, issue the certificate again, and start the Go and Astro services.

:::note[Not yet]

- No API removes one site from a multi-site server.
- The uninstaller does not remove the `t8k` user.
  :::

## Related

- [Commands and scripts](/reference/commands/)
- [Files and folders](/reference/files-and-folders/)
- [Install a production site](/guides/operate/install-production/)
