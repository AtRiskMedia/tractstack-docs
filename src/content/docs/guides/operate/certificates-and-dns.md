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
checked: 2026-12-13, branch four
sidebar:
  badge: Production only
---

**For:** the person with a server and sudo.
**Needs:** a domain whose DNS is at Cloudflare, and a Cloudflare API token. Production install modes only.

During a production install, the installer gets one Let's Encrypt certificate that covers `<domain>` and `*.<domain>`. It uses acme.sh with the Cloudflare DNS API. nginx and the Go server both use this certificate. There is no certbot step anywhere in Tract Stack.

## Before the install

1. **Point the domain at the server.** On a multi-site server, the subdomains of the domain must point there too. Each site on such a server is picked by its hostname.

2. **As root, create `/root/.secrets/acme/cloudflare.ini`** with two lines:

   ```ini
   dns_cloudflare_api_token = <your token>
   dns_cloudflare_account_id = <your account id>
   ```

   - If the file is missing, or has no `dns_cloudflare_api_token` line, the installer prints "SSL issuance will use manual challenge". From Tract Stack 4 it then goes on to the manual DNS challenge in an interactive run; with `--non-interactive` it exits.
   - If the token line is there but the account id line is not, the scripted request is skipped. The installer then falls back to a manual DNS challenge, which asks you to add a DNS TXT record by hand. This fallback works only in an interactive run. With `--non-interactive`, the installer exits.

3. **Optional: a challenge alias.** To answer the DNS challenge on another domain, run the installer with `--challenge <domain>`. It is passed to acme.sh as `--challenge-alias`.

## What the installer does

- Installs acme.sh for the `t8k` user in `/home/t8k/.acme.sh`.
- Copies the secrets file to `/home/t8k/.secrets/acme/cloudflare.ini` (mode 600).
- Requests the certificate for `<domain>` and `*.<domain>` from Let's Encrypt.
- Writes it to `/home/t8k/etc/letsencrypt/live/<domain>/fullchain.pem` and `privkey.pem`.
- Tells acme.sh to run `sudo systemctl reload nginx` after each renewal.
- Sets `SSL_ENABLED=true`, `SSL_CERT_PATH` and `SSL_KEY_PATH` in the Go server's `.env`. The Go server serves HTTPS on its own port with this certificate.

## Check it worked

```bash
curl https://example.com:10000/health
curl -I https://example.com/
```

The first answers `{"status":"alive"}` (use the Go port of your site, from `/home/t8k/etc/t8k-ports.conf`). The second shows the HTTPS page headers from nginx. Neither command reports a certificate error.

## At each renewal: restart the Go server

The Go server loads its certificate once, when it starts. A renewal reloads nginx but not the Go server. The Go server keeps the old certificate until it restarts.

After acme.sh renews the certificate, restart the Go server of every site that uses it:

```bash
sudo systemctl restart tractstack-go@<site>
```

The `t8k` user may run this without a password. A build with `command=build` (as run by the upgrade script) also restarts the Go server. A **Rebuild site** from Extend does not.

:::caution[Not yet]
If the Go server is not restarted before the old certificate expires, browsers refuse every request to it: API calls, page actions (htmx) and live updates (SSE). Tract Stack does not schedule renewals or restarts. Renewal timing is acme.sh's own; nothing in Tract Stack sets a cron job or timer for it.
:::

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
