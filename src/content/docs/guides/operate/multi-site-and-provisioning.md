---
title: Run many sites on one server
description: How do I host several sites on one server, and add a site?
type: how-to
reader: operator
sources:
  [
    C-OPS-02,
    C-OPS-12,
    C-TENANCY-01,
    C-TENANCY-02,
    C-TENANCY-03,
    C-TENANCY-05,
    C-TENANCY-06,
    C-TENANCY-07,
    C-TENANCY-08,
    C-TENANCY-14,
    C-EXTEND-27,
    OPS FTD,
    TENANCY FTD,
  ]
needs: [shell with sudo, multi-site or dedicated install, provisioning secret]
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
sidebar:
  badge: Multi-site only
---

**For:** the operator of a server that holds more than one site.
**Needs:** a production install. A multi-site install (`--multi`) for many sites in one Go server, or several dedicated installs (`--dedicated`).

## Choose: multi-site or dedicated

|                                     | Multi-site (`--multi`)                              | Dedicated (`--dedicated <site-id>`)                           |
| ----------------------------------- | --------------------------------------------------- | ------------------------------------------------------------- |
| Processes                           | One Go server and one Astro server serve every site | Each site has its own Go server and Astro server              |
| Ports                               | One pair: Go 10000, Astro 20000                     | One pair per site, from Go 10001 and Astro 20001              |
| How a site is picked                | By the hostname of the request                      | One site per stack; its site id inside the stack is `default` |
| How a site is added                 | The provisioning call (below)                       | Run the installer again with a new site id                    |
| Extend (code, assets, CSS, rebuild) | Off. Every Extend route answers 403                 | On                                                            |
| Max sites                           | `MAX_TENANTS`, set to 100 by the installer          | One per install                                               |

Every site, in both modes, has its own config folder and its own database. See [One server, many sites](/how-it-works/tenancy/).

## How a site is picked by hostname

On a multi-site install the Astro server works out the site from the `Host` header:

1. It tries one fixed pattern: `<id>.agenticwebpress.org`. (Until 2.20.0 there were others, for `freewebpress.com` and `tractstack.com`.)
2. Otherwise it asks the Go server (`GET /api/v1/resolve-domain?host=`). Answers are cached: found hosts for 5 minutes, unknown hosts for 30 seconds.
3. An unknown host gets the site `default`.

The Go server accepts a site id only if it is in the site registry, `config/t8k/tenants.json`.

nginx serves `/media/` and `/custom/` files from the folder named by the first part of the hostname (`shop` for `shop.example.com`), else from `default`. So name each site's subdomain the same as its site id.

## Set up the first site, `default`

A `--multi` install has no install form in the browser: `/storykeep/init` shows only a logo. The site `default` is set up with one call to the Go server's port. The installer ends by printing a one-time setup code; send it as `setupCode`:

```bash
curl -X POST https://example.com:10000/api/v1/setup/initialize \
  -H 'Content-Type: application/json' \
  -d '{"adminEmail":"owner@example.com","adminPassword":"<at least 8 characters>","setupCode":"<the code the installer printed>"}'
```

Without the code the server answers 403. The code works once; it is also `SETUP_CODE` in the Go server's `.env`. Once a provisioning secret is set (next section), the secret is what every setup call needs, and the code is no longer asked for.

## Add a site with the provisioning call

1. **Set the provisioning secret.** Put `PROVISIONING_SECRET=<a long random value>` in the Go server's `.env` at `/home/t8k/sites/default/src/tractstack-go/.env`. If `/home/t8k/src/tractstack-saas/.env` existed at install time, the installer already copied its secret. Then restart the Go server:

   ```bash
   sudo systemctl restart tractstack-go@default
   ```

   Without the secret, a multi-site server sets up no site but `default`.

2. **Send the call** to the Go server's port:

   ```bash
   curl -X POST https://example.com:10000/api/v1/setup/initialize \
     -H 'Content-Type: application/json' \
     -H 'X-Provisioning-Secret: <your secret>' \
     -d '{"tenantId":"shop","domain":"shop.example.com","adminEmail":"owner@example.com","adminPassword":"<at least 8 characters>"}'
   ```

   | Field                                  | What it is                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
   | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `tenantId`                             | The site id: 3 to 12 characters, lowercase letters and digits, with `-` only between the first and the last. `t8k` and `sysop` are reserved.                                                                                                                                                                                                                                                                                                                   |
   | `domain`                               | The site's hostname. Needed for every site but `default`.                                                                                                                                                                                                                                                                                                                                                                                                      |
   | `adminEmail`                           | The main admin's email. Required.                                                                                                                                                                                                                                                                                                                                                                                                                              |
   | `adminPassword` or `adminPasswordHash` | The main admin's password, or its bcrypt hash.                                                                                                                                                                                                                                                                                                                                                                                                                 |
   | `tursoDatabaseURL`, `tursoAuthToken`   | Optional. Put the site's database on Turso instead of a local SQLite file.                                                                                                                                                                                                                                                                                                                                                                                     |
   | `aaiApiKey`                            | Optional. The site's AssemblyAI key.                                                                                                                                                                                                                                                                                                                                                                                                                           |
   | `claudeApiKey`                         | Optional. The site's Claude key. New in 2.19.0.                                                                                                                                                                                                                                                                                                                                                                                                                |
   | `saasEndpoint`                         | Optional. Where the site's host answers it, such as `http://127.0.0.1:8081/api/local`. It is what makes the site a hosted one: it is kept as `TRACTSTACK_SAAS_ENDPOINT` in the site's own `env.json`, the site writes on the points that host counts, and StoryKeep shows what that host says ([A site's host](#a-sites-host)). Refused without a provisioning secret, and when it is not an `http` or `https` address. Since 2.22.0; until then `hostedPlan`. |
   | `hydrationToken`                       | Optional. A lowercase UUID that names a suitcase (below).                                                                                                                                                                                                                                                                                                                                                                                                      |
   | `wantedDomain`                         | Optional. A domain the site's owner named when they ordered. The site is not set up under it and nothing is registered for it: it is kept as a note, and the site offers it to its main admin in Your StoryKeep ([If you named a domain when you ordered](/guides/site/redirect-domains/#if-you-named-a-domain-when-you-ordered)).                                                                                                                             |

3. **Read the answer.** A refusal answers 400, 403 or 409 with a plain reason, and writes nothing. Reasons include a bad or reserved id, an existing site, a domain another site owns, and a full server.

## Check it worked

Open `https://shop.example.com/`. The new site shows its starter home page, `hello`. The email and password you sent belong to the site's main admin.

## The site cap

`MAX_TENANTS` in the Go `.env` sets the number of sites. `0` means no limit. The installer sets 100 on `--multi`. Every site whose status is not `inactive` counts. When the server is full, a new site is refused with 409 "This server has no room for another tenant".

To see the room left:

```bash
curl https://example.com:10000/api/v1/tenant/capacity
```

The answer has `available`, `currentTenants`, `maxTenants` and `availableSlots`. This route needs no login, so anyone can read the site count. It exists only on multi-site installs.

`MAX_SESSIONS_PER_TENANT` (1000 by default) caps the live update streams (SSE) each site can hold.

## When one site fails

At start, each site runs its start-up steps: load its settings, create missing tables and indexes, repair broken content links, and make sure the main admin exists. The server waits up to 15 seconds for each. A site whose steps fail, or take longer, is set aside:

- Its requests get 503 with a `Retry-After` header.
- It is retried on demand, after 30 seconds, then after double the wait each time, up to 10 minutes.
- The other sites keep serving.

The list of sites set aside is printed at start and logged. StoryKeep does not show it. See [Troubleshoot](/guides/operate/troubleshoot/).

## A site's host

A host is a service of your own that sets sites up on this server, writes for them with its own key, and counts what they use. Tract Stack has no host built in, and knows nothing of yours but one address. **New in 2.22.0.**

**What makes a site a hosted one** is `TRACTSTACK_SAAS_ENDPOINT` in the site's own `env.json`. Only the provisioning call can set it (`saasEndpoint`), and no admin can change it: the site sends the provisioning secret to that address. A site without it is an ordinary site, on the same install too.

**What the site asks its host,** each time with the headers `X-Provisioning-Secret` and `X-Tenant-ID` (the site's id):

| Call                                        | For                                                                                   |
| ------------------------------------------- | ------------------------------------------------------------------------------------- |
| `POST <endpoint>/ai/v1/messages`            | Designs and copy: Claude's own request, and its answer passed on.                     |
| `GET <endpoint>/ai/state`                   | How the site stands. Asked when StoryKeep opens, and before a draft begins.           |
| `POST <endpoint>/buy`                       | Body `{"what": "<id of an offer>"}`. Answers `{"url"}`, where the main admin is sent. |
| `GET`, `DELETE <endpoint>/suitcase/<token>` | The draft the site was ordered with (below).                                          |

**The state answer** is shown as it comes, above the tabs of StoryKeep. The site has no plan name, price or address of its own.

| Field                 | What it is                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------- |
| `plan`                | The plan's name, as shown. An answer without it counts as none.                             |
| `left`, `pointsAWeek` | Points left, and points the plan gives a week.                                              |
| `newOn`               | When the next points come. Left out when none will.                                         |
| `toBegin`             | The points a draft needs before it begins.                                                  |
| `notice`              | One line for the site's admins, or empty.                                                   |
| `contact`             | An address to write to.                                                                     |
| `offers`              | A list of `{"id", "label"}`: a button for the main admin, and the word sent back to `/buy`. |

A host that does not answer changes nothing on the site: StoryKeep says "Your host does not answer just now.", and writing on points waits.

## The suitcase: a draft to start with

A new site can arrive with a draft of its pages, made in a [sandbox](/guides/operate/sandbox/) and ordered from there. This needs a hub service that is not part of Tract Stack's two code repositories. **Rewritten in 2.19.0.**

1. The hub leaves the file on the node as `/home/t8k/suitcases/<hydrationToken>.json` and passes `hydrationToken` in the provisioning call.
2. The first time the main admin opens the start screen (`/storykeep/start`), the Go server asks the site's host for it, at the address in the site's `TRACTSTACK_SAAS_ENDPOINT`, with a limit of 60 seconds and 10 MB. The file is checked like [any other](/reference/suitcase/).
3. It becomes a draft that is ready to save. The site tells the agent to delete its copy and clears the token, so it is taken in once.
4. The admin sees the pages, clicks **Save these drafts**, and publishes them when ready. This works before or after **Make it yours**.

If the agent does not answer, the start screen opens without the draft, and asks again at the next visit. An order with no draft in it is fine.

:::note[Not yet]

- No API call removes a site. See [Remove a site](/guides/operate/uninstall/) for what the uninstaller does.
- Extend is off on a multi-site install. Sites there get the shared set of code hooks only.
- A suitcase holds pages and what they use. It is not a whole-site export: there are no visitors, leads, settings or accounts in it.
- The hub that sends provisioning calls and packs suitcases is outside the Tract Stack repositories. Its use is not documented here.
  :::

## Related

- [Install modes](/reference/install-modes/)
- [HTTP API](/reference/http-api/)
- [Server settings](/reference/server-settings/)
- [Limits](/reference/limits/)
- [One server, many sites](/how-it-works/tenancy/)
