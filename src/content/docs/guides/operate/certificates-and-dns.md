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

3. **Optional: the server's challenge domain.** A name whose DNS is not at your Cloudflare account can still be a name of a site, through one DNS record that points at a domain of yours. Name that domain with `--challenge <domain>`. See [A name whose DNS is elsewhere](#a-name-whose-dns-is-elsewhere).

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

## Redirect domains

A site has one domain, where its pages and its Go server answer. It can also have any number of redirect domains: names that do nothing but send the visitor to the domain, with the path kept. No page is served under a redirect domain.

Give them at install with `--redirect-domain <domain>`, once for each, or afterwards:

```bash
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --redirect-domain old-name.com --redirect-domain other.org
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --no-redirect-domains
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id>
```

The names given are the whole new list. The last line shows what the site has.

**The DNS record a redirect domain needs** is one that points the name itself at the server: the same address the site's domain has. Point `www` there too, or `*`, when those should redirect as well; nothing requires them. On a multi-site server a subdomain of a redirect domain goes to the same subdomain of the domain, so `*` is what makes each site's old address redirect.

**While a redirect domain is added it must be "DNS only" at Cloudflare.** The server proves that the name is its own to answer by comparing addresses, and a name behind Cloudflare's proxy shows Cloudflare's. Once the name is added you may turn the proxy on for it: from then on it is judged by whether it answers, not by its addresses. The site's own domain can never be behind the proxy, because browsers reach the Go server on its own port.

**The certificate** is one per site. It holds the domain and every redirect domain, each with its wildcard. When one of a site's names sits directly under another (a site at `app.example.com` with `example.com` redirecting to it), the plain lower name is left out of the order, because the wildcard above it already answers for it and Let's Encrypt refuses a name its own wildcard covers. Nothing is lost by it. In that one case the certificate is named for the upper name and not for the site's domain; the site's `site.env` records the name (`T8K_CERT_NAME`), and the uninstaller ends the certificate by it.

**What is refused** is a name that cannot be a hostname, a name the site already answers (its domain, `www` of it, and on a multi-site server anything under it), and a name that belongs to another site of the same server.

**Where they are kept:** in the line `T8K_REDIRECT_DOMAINS` of the site's `site.env`, and in an nginx file of their own, `/etc/nginx/sites-available/t8k-<site>-redirects.conf`. The site's own nginx file is not touched by a change of redirect domains.

`sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --verify` checks all of it and changes nothing.

**The certificate is named for the site's domain, and follows it.** acme.sh keeps a certificate under the first name it was ordered for, which is the site's domain (or the name above it, when the domain itself is left out of the order as described above). When a redirect domain is promoted to be the site's domain (`--promote`, or **Make this the site's domain** in StoryKeep), the certificate is ordered again with the same names under the new name, `T8K_CERT_NAME` in `site.env` is changed, and the entry under the old name is ended once the site is proved under its new domain. Let's Encrypt issues at most five certificates for the same set of names in seven days, so a site cannot be promoted back and forth without end.

## A tenant's own names

On a multi-tenant install every tenant begins at `<tenant>.<the site's domain>`, which the site's own wildcard certificate and nginx file answer. A tenant's main admin can give the tenant redirect domains of its own and make one of them the tenant's domain, from StoryKeep ([On a server shared by several sites](/guides/site/redirect-domains/#on-a-server-shared-by-several-sites)); whoever runs the server does the same with `t8k-domains.sh site <site-id> tenant <tenant>` ([Commands](/reference/commands/#domains-of-a-site)).

**A tenant's certificate is its own.** It holds the tenant's own names, each with its wildcard, and nothing of the site's domain. It is a separate entry in acme.sh, renewed by itself, so one tenant's removed DNS record cannot stop another tenant's renewal or the site's. The renewal hook hands it to `/home/t8k/sites/<site-id>/certs/tenants/<tenant>/`, and the site's Go server serves it on its port for the tenant's own domain: it picks the certificate by the name a browser asks for. A server grows by one certificate for each tenant that has names of its own.

**No name is claimed twice on a server.** A name a tenant has is refused to every other tenant and to every site, and the other way round.

**A tenant's promote restarts the site's Go server once,** as a build does. Every tenant of the site is away for those seconds.

**When the site's own domain is promoted,** every tenant still at its first address moves with it, and a tenant with a domain of its own keeps it; its first address, which redirects, follows the site's domain.

## A name whose DNS is elsewhere

Any name of a site, its domain or a redirect domain, may have its DNS somewhere the server's Cloudflare token cannot reach: a customer's own DNS provider, for one. Such a name needs one record, created once by whoever holds its DNS:

```
_acme-challenge.example.org   CNAME   _acme-challenge.<the server's challenge domain>
```

- **It is added once and stays.** The certificate is validated through it at every renewal, and the server answers each one by itself. Removing the record breaks the next renewal.
- **One record covers the name and its wildcard.**
- **At Cloudflare it must be "DNS only".**
- **A name that publishes a `CAA` record** must allow `letsencrypt.org`.

A name in a zone the token does see needs none of this.

**The server's challenge domain** is a domain in a zone the token can edit. Nothing has to resolve at it. It is one setting of the server, in `/etc/t8k/server.env`:

```bash
sudo /usr/local/lib/t8k/t8k-domains.sh server
sudo /usr/local/lib/t8k/t8k-domains.sh server --challenge-domain example.net
```

The first line shows it, with the record a name needs and the certificates that are answered there now. The installer's `--challenge <domain>` sets it too, on a server that has none; on a server that has one, `--challenge` with another name is refused. It cannot be changed while a certificate is answered there, because the record of every such name points at it.

**What a name needs, and whether it has it:**

```bash
sudo /usr/local/lib/t8k/t8k-domains.sh site <site-id> --check example.org
```

It changes nothing. For the name it prints whether the server manages its DNS or which record it needs and what was found there, whether the name points at the server, and "ready" or "not ready". It ends with an error when a name is not ready. Adding a name that lacks its record is refused, with the record, before anything is ordered.

**If the record is removed later,** the certificate goes on working until its next renewal fails. `t8k-domains.sh site <site-id>` and `--verify` both say that the record is missing, long before that.

The record is read with `dig`, from the Debian package `bind9-dnsutils`, which a production install needs.

## A separate domain for one site

The installer sets up nginx and the certificate for `<domain>` and `*.<domain>`, and every site of a multi-site server begins at `<site>.<domain>`. A site there can move to a domain of its own afterwards: it is added as a redirect domain and then promoted, by the site's own main admin in StoryKeep or with `t8k-domains.sh site <site-id> tenant <tenant>`. The nginx file and the certificate for it are made for you. See [A tenant's own names](#a-tenants-own-names).

Two platform host patterns are fixed in the frontend: `<id>.freewebpress.com` and `<id>.tractstack.com`. Any other hostname is looked up in the site registry, which a promote changes.

## On Tract Stack as a service

Every node of the service has the challenge domain `tractstack.com`: the node set-up (`t8k-saas-init.sh --node`) passes it to the installer, and the node's worker passes it on every dedicated install. So a customer whose DNS is elsewhere is always shown the same record, `_acme-challenge.<their name> CNAME _acme-challenge.tractstack.com`, whichever node their site is on, and it stays right if their site moves to another node. The node set-up ends by saying whether the node has the challenge domain, `dig`, and the `t8k` user's right to have a domains job run, with the command for whatever is missing.

An order may name the domain the customer wants. The site is set up at `<tenant>.<node domain>` all the same, and offers the domain to its admin afterwards, in Your StoryKeep ([If you named a domain when you ordered](/guides/site/redirect-domains/#if-you-named-a-domain-when-you-ordered)).

## Related

- [Server settings](/reference/server-settings/)
- [Files and folders](/reference/files-and-folders/)
- [Limits](/reference/limits/)
- [One server, many sites](/how-it-works/tenancy/)
