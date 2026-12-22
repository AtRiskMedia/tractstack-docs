---
title: Set up DNS and certificates
description: How does the site get HTTPS, and what do I do at renewal?
type: how-to
reader: operator
sources:
  [
    C-OPS-03,
    C-OPS-04,
    C-OPS-05,
    C-OPS-06,
    C-TENANCY-01,
    C-TENANCY-02,
    C-TENANCY-06,
    OPS FTD,
  ]
needs:
  [shell with sudo, a domain whose DNS is at Cloudflare, Cloudflare API token]
checked: 2026-12-20, branch installer
sidebar:
  badge: Production only
---

**For:** the person with a server and sudo.
**Needs:** a domain whose DNS is at Cloudflare, and a Cloudflare API token. Production install modes only.

During a production install, the installer gets one Let's Encrypt certificate that covers `<domain>` and `*.<domain>`. It uses acme.sh with the Cloudflare DNS API, run as root. nginx and the Go server both use this certificate, and both pick up a renewed one without a restart. There is no certbot step anywhere in Tract Stack.

Cloudflare is the only way the installer gets a certificate: it never leaves you with one that cannot renew itself.

## Before the install

1. **Point the domain at the server.** On a multi-site server, the subdomains of the domain must point there too. Each site on such a server is picked by its hostname.

2. **As root, create `/root/.secrets/acme/cloudflare.ini`.** The token line is enough:

   ```ini
   dns_cloudflare_api_token = <your token>
   ```

   - A `dns_cloudflare_account_id = <your account id>` line is used when it is there; it is not needed.
   - If the file is missing, or holds no token, the installer stops in its first checks, before it has created anything, and prints the line to put in the file. The one exception: root's store already holds a certificate for the domain. There is no manual DNS challenge to fall back on.
   - The token stays under `/root`. Nothing under `/home/t8k` holds it.

3. **Optional: a challenge alias.** To answer the DNS challenge on another domain, run the installer with `--challenge <domain>`. It is passed to acme.sh as `--challenge-alias`.

## What the installer does

- Installs acme.sh for root in `/root/.acme.sh`, at the release the installer names (3.1.8), from that release's own download.
- Requests the certificate for `<domain>` and `*.<domain>` from Let's Encrypt, as root. If acme.sh already holds a valid certificate for these names, no new one is ordered.
- Has acme.sh write the key and certificate to `/etc/t8k/certs/<domain>/`, a folder only root can read or change.
- Writes the renewal hook `/etc/t8k/cert-hook.sh`. acme.sh runs it after every issue and renewal: it copies the two files into the site's own folder, `/home/t8k/sites/<site>/certs/`, as the `t8k` user, and reloads nginx.
- Sets `SSL_ENABLED=true`, `SSL_CERT_PATH` and `SSL_KEY_PATH` in the Go server's `.env`, pointing at the site's `certs` folder. The Go server serves HTTPS on its own port with this certificate. nginx reads the same two files.

If acme.sh fails, the installer prints acme.sh's own last lines and stops.

## Check it worked

```bash
curl https://example.com:10000/health
curl -I https://example.com/
```

The first answers `{"status":"alive"}` (use the Go port of your site, from `/home/t8k/etc/t8k-ports.conf`). The second shows the HTTPS page headers from nginx. Neither command reports a certificate error.

## At each renewal

Nothing needs doing. acme.sh renews the certificate from root's cron job and runs the hook. The hook puts the new files in the site's folder and reloads nginx. The Go server looks at its two certificate files at most every 10 seconds, when a connection arrives, and loads them again when they have changed. It does not restart, and no connection is dropped.

To see it happen, force a renewal as root and look at the certificate the Go port serves:

```bash
sudo /root/.acme.sh/acme.sh --home /root/.acme.sh --renew -d example.com --force
openssl s_client -connect example.com:10000 </dev/null 2>/dev/null | openssl x509 -noout -dates
```

When a site is removed with the uninstaller, its domain is taken off acme.sh's renewal list. See [Uninstall](/guides/operate/uninstall/).

## A separate domain for one site

The installer sets up nginx and the certificate only for `<domain>` and `*.<domain>`. A site on a multi-site server can also have its own, different domain. That needs three things:

- the domain registered for that site when the site is created (the `domain` field of the provisioning call; see [Run many sites on one server](/guides/operate/multi-site-and-provisioning/)),
- an nginx server block for that domain, which you write yourself,
- a certificate for that domain, which you get yourself.

Tract Stack has no tool for the second and third parts.

:::note[Not yet]
Two platform host patterns are fixed in the code: `<id>.freewebpress.com` and `<id>.tractstack.com`. Any other hostname is looked up in the site registry. It works only if the domain was registered for a site when the site was created.
:::

## Related

- [Server settings](/reference/server-settings/)
- [Files and folders](/reference/files-and-folders/)
- [Limits](/reference/limits/)
- [One server, many sites](/how-it-works/tenancy/)
