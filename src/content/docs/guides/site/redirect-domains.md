---
title: Add a redirect domain, or change your domain
description: How do I make another domain send its visitors to my site, and how do I move my site to another domain?
type: how-to
reader: site owner
sources:
  - domains plan 03 (the wizard), plan 04 (promote), plan 06 (a tenant's own domains), plan 05 (the domain named in an order)
  - tractstack-go pkg/scripts/t8k-domains.sh
  - astro-tractstack DomainsSection.tsx, DomainsWizard.tsx
needs: the main admin account, on a production install
checked: 2026-12-24, branch domains (built and tested; not yet run on a server)
sidebar:
  badge: Production only
---

**For:** the main admin of a site.
**Needs:** a production install. A developer copy has no domain, and does not show this.

Your site answers at one domain. A redirect domain is another name that does nothing but send its visitors there, with the page they asked for kept: `old-name.com/about` goes to `your-site.com/about`. No page is served under a redirect domain.

You manage them in StoryKeep, under **Advanced**, in the section **Domains**. Only the site's main admin sees it. Whoever runs the server can do the same from the command line with [`t8k-domains.sh`](/reference/commands/#domains-of-a-site).

:::note[On a site we host]
A domain of your own comes with [Starter, Pro and Business](/guides/site/plans-and-points/). On Free the section says so, and offers one thing: the way back to your first address, on a site that has another.
:::

## What the section shows

- **Domain:** where your site answers.
- **Redirect domains:** each name, with "points here" or "behind a proxy", and whether it redirects.
- **Certificate:** the day it is valid until. It renews by itself a month before that day. If it has 14 days or less left, the section says so: something has stopped the renewal, and whoever runs the server has to look.

## Steps

Press **Manage domains**. Nothing is changed until you press **Apply** in step 3, and you can cancel at any point before that.

1. **Your domains.** Add each name you want to redirect, or remove one. A name is refused as you add it when it cannot be a hostname, or when your site already answers it (its own domain, and `www` of it).

2. **DNS records.** Each new name gets a card with the records to create where that name's DNS is kept, each with a **Copy** button and whether it was found. Create them, then press **Check again**. **Next** stays off until every new name is ready.
   - **To send visitors to this server:** an address record (`A`, and `AAAA` if the card shows one) for the name itself. This one is needed.
   - **Optional:** the same record for `www`, and for `*`, which makes every other subdomain of the name redirect too.
   - **For the certificate:** one of two things.
     - "This server manages this name's DNS: the certificate needs nothing from you." Nothing to do.
     - One `CNAME` record for `_acme-challenge`. It lets the server renew the certificate by itself. Add it once and leave it for as long as the name redirects: removing it breaks the next renewal. At Cloudflare, set it to "DNS only".

   While the card says "Checking whether this server manages this name's DNS…", the server is being asked. If it says it is waiting for another job, a build of a site is running on the server and the question is next in line; the address records are checked meanwhile.

3. **Confirm.** In plain words: which names will start redirecting, which will stop, and that a new certificate is ordered for your domain and its redirect domains. Your site stays up throughout. Press **Apply**.

4. **Working.** The step the server is on, a clock, and the last lines of its log. It takes a minute or two, most of it the certificate. You can close the window: the work goes on, and **Manage domains** shows it again.

5. **Done, or it did not work.** Done: each redirect domain as a link to try. If it did not work, the reason is shown with the log, and your site is as it was.

## "DNS only", and a proxy afterwards

While a name is added it must be "DNS only" at Cloudflare (the grey cloud). That is how the server proves the name points at it. Once the name is added you may turn the proxy on for it; from then on it is judged by whether it redirects, and the section shows it as "behind a proxy".

## Change the site's domain

You do not swap one domain for another in one step. You add the new name as a redirect domain, see that it redirects, and then promote it. The old domain becomes a redirect domain, so every old link keeps working.

1. Add the new name as a redirect domain, as above. Leave it "DNS only": the site's own domain cannot be behind a proxy.
2. Open **Manage domains** again. A redirect domain that is ready shows **Make this the site's domain**. One that is behind a proxy shows "behind a proxy: set it to DNS only to make it the site's domain" in its place.
3. **Change the site's domain** lists what the change comes to. Read it:
   - the site's domain becomes the new name, and the old domain becomes a redirect domain;
   - the site is built again, which takes some minutes, and is away for some seconds at the end;
   - everyone signed in is signed out, you too, because a sign-in belongs to the address it was made under;
   - what lives outside the server and still names the old domain is yours to change: sign-in callbacks at Google, webhooks at Stripe or Shopify, the sending domain for email. Nothing checks these for you.

   Type the new name, and press **Promote**.

4. **Working** shows the steps: checking, ordering the certificate, preparing, building, switching, proving. At the switch your site moves away from the address this page was loaded from. If the page stops hearing from the server it says so, with a link to the site under its new domain.
5. Open the site under its new domain and sign in again. If the change did not work, everything is put back: the site is under its old domain, on the build it had, and the page says why.

To go back, promote the old domain the same way.

On a site with tenants, every tenant's address changes with the domain, from `<tenant>.<old>` to `<tenant>.<new>`, and each old address redirects to its new one. The new name then needs an address record for `*` as well as for itself before it can be promoted.

## On a server shared by several sites

Some servers hold many sites in one install; each is a tenant, and begins at `<your-site>.<the server's domain>`. If yours is one of them, the **Domains** section is yours all the same, for your own site, and you see nothing of anyone else's:

- **Redirect domains** work as above. The certificate ordered is your own, for your own names.
- **Change the site's domain** works as above, with two differences. Nothing is rebuilt, so it takes seconds, not minutes; the server restarts once, and every site on it is away for those seconds. And your first address, `<your-site>.<the server's domain>`, becomes a redirect domain that stays: it cannot be removed, so old links keep working, and you can always promote it to go back.
- A name under the server's own domain is not yours to add, and neither is a name another site on the server has.

## If you named a domain when you ordered

Your site is set up at its own address first, whatever you named. The domain you named is offered afterwards:

- **In Your StoryKeep,** on StoryKeep's first screen: "You asked for `<your domain>`. Point it at your site." The button opens **Manage domains** with the name already in the list. Press **Next** for the records to create.
- When the name redirects to your site, the step becomes "`<your domain>` is ready. Make it your site's address." Its button opens straight on **Change the site's domain** for that name.
- **In the Domains section,** the same offer with **Set it up** and **I don't want it**. Declining only stops the offer: you can still add the name later, like any other.

The offer ends by itself when the name has become your site's domain.

## What can stop a name

| The card or the last step says                                  | What to do                                                                                                                                                                      |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The address record is "not found"                               | Create it, or wait: a new DNS record can take some minutes to be seen. Then **Check again**.                                                                                    |
| The name "points at" other addresses                            | It points somewhere else, or it is behind a proxy. Point it at the address the card shows, "DNS only".                                                                          |
| The `CNAME` is "not found", or "Now:" shows another target      | Create it exactly as shown, or correct it.                                                                                                                                      |
| The server "has no challenge domain"                            | The name's DNS is not one the server manages, and the server has not been set up for such names. Whoever runs the server sets it once.                                          |
| The name "belongs to site …"                                    | Another site on the same server already answers it.                                                                                                                             |
| "Another change of this site is still at work"                  | One change at a time. Open **Manage domains** again to watch the one that is running.                                                                                           |
| A promote says the site's "Go server is older than this script" | The site was built before this feature, and a build from StoryKeep does not renew its Go server. Whoever runs the server [upgrades](/guides/operate/upgrade/) it; then promote. |
| "An earlier promote of this site stopped half-way"              | Whoever runs the server looks at `/etc/t8k/domains/<site>/` and at the site before anything else is tried.                                                                      |
| "this server's scripts or the t8k user's rights are older"      | The server was installed before this feature. Whoever runs it refreshes its scripts and runs `t8k-domains.sh server --sudo-rights` once.                                        |

## Related

- [Set up DNS and certificates](/guides/operate/certificates-and-dns/), for whoever runs the server
- [Commands](/reference/commands/#domains-of-a-site)
