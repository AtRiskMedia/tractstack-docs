---
title: Remove a site
description: How do I take a site off the server, and put it back or delete it for good?
type: how-to
reader: operator
sources: [C-OPS-19, C-OPS-02, C-TENANCY-06, OPS FTD]
needs: [shell with root access, production install]
checked: 2026-12-13, branch four
sidebar:
  badge: Production only
---

**For:** the person with a server and root access.
**Needs:** a production install.

The uninstaller does not delete a site. It stops the site and moves its files into `/home/t8k/removed/`.

## Steps

1. **Run the uninstaller as root** with one of these choices:

   ```bash
   sudo /home/t8k/scripts/t8k-uninstall.sh site <site-id>
   sudo /home/t8k/scripts/t8k-uninstall.sh main
   sudo /home/t8k/scripts/t8k-uninstall.sh all
   ```

   - `site <site-id>`: the site with this id, for example a dedicated site.
   - `main`: the site `default` (a single-site or multi-site install).
   - `all`: every site on the server. Refused while a `tractstack-saas.service` exists on the server.

   With no choice, it shows a menu, "Choose what to uninstall:". Pick a site from the list, or `*` for all. Add `--non-interactive` to skip the questions.

2. **Confirm** at "Are you sure? [y/N]".

## What it does

For each site it:

- deletes the pm2 process `astro-<site>` and saves the pm2 list,
- removes the site's line from `/home/t8k/etc/t8k-ports.conf` (the old file is kept),
- stops and disables `tractstack-go@<site>`,
- moves the site's nginx files and `/home/t8k/sites/<site>` into `/home/t8k/removed/<site>-<time>/`,
- checks the nginx config with `nginx -t` and reloads nginx.

When no site is left, it also moves the build watcher units and the Go service template into `/home/t8k/removed/shared-<time>/`.

On a multi-site install, `main` removes every site the Go server serves, because they all live in the site `default`.

## What it leaves

It leaves:

- the `t8k` user and `/home/t8k`,
- `/etc/sudoers.d/t8k-services`,
- acme.sh, its certificates and the Cloudflare secrets file.

## Check it worked

- `systemctl status tractstack-go@<site>` shows the service as inactive.
- `sudo -i -u t8k pm2 list` no longer lists `astro-<site>`.
- `/home/t8k/removed/` has a folder named `<site>-<time>`.

## Delete it for good

When you are sure you do not need the site:

```bash
sudo rm -rf /home/t8k/removed/<site>-<time>
```

The site's data, database and settings are in that folder. Back it up first if you might want them later. See [Back up and restore](/guides/operate/back-up-and-restore/).

## Put it back

There is no command that puts a site back. The moved folder holds the whole site folder and its nginx files. Putting it back is manual work: return the files to their old places, restore the site's line in the ports file, and start the Go service and the pm2 process again.

:::note[Not yet]

- No API removes one site from a multi-site server.
- The uninstaller does not remove the certificates, the sudoers file or the `t8k` user.
  :::

## Related

- [Commands and scripts](/reference/commands/)
- [Files and folders](/reference/files-and-folders/)
- [Install a production site](/guides/operate/install-production/)
