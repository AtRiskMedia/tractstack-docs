---
title: The sandbox
description: How does the sandbox work, and how do I run one?
type: how-to
reader: people trying a sandbox; the operator who runs one
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: nothing to try one; shell access and a single-site install to run one
checked: 2026-12-26, branch storyinit, from the code
sidebar:
  badge: Single-site only
---

A sandbox is a page at `/sandbox`, open to anyone, with no account. A visitor gives a website or a channel, gets a first draft of their own pages, changes it, and takes it away. **Rewritten in 2.19.0:** before that it was an empty page that could not be saved.

## If you are trying one

1. Give your website or `@handle`, or choose **Answer three questions** or **Paste your words**. Tick the box and click **Go**.
2. You are shown the [magic paths](/guides/adaptive/magic-paths/) found in your site. Uncheck one, **Refine with feedback**, or **Look for another path**. Then click **Continue**.
3. On a computer, click **Change anything** to open the editor. Each change is kept as you make it. **Change this section** has a section written another way.
4. Click **Keep this**, then **Download my draft**. No name or email is asked for. The file is yours: [Bring a draft to your own site](/guides/pages/bring-a-draft/).

Your draft stays in the sandbox for 7 days, and only the browser you made it in can open it. The bar at the top says until when. The editor needs a wide screen; on a phone you can make a draft, look at it and download it.

After the download, **Want a hand?** lets you leave a first name and an email. It is optional. The people who run the site then see your name, your email and the address your draft was made from. They do not get the draft. It is not a newsletter.

## If you run one

**Needs:** a single-site install (the sandbox is off on multi-site installs), shell access, and a key for a text service in **Advanced > API Integrations**.

### What leaves the site

Drafts are made with your site's own keys. What a visitor gives, and what is read at the address they give, goes to that service and is billed to your account.

### Steps

1. **Choose a secret**, a long random value. Do not use `true` or `false`:

   ```bash
   openssl rand -hex 32
   ```

2. **Give it to the Go server.** In its `.env` (`/home/t8k/sites/<site>/src/tractstack-go/.env` on a production install):

   ```ini
   SANDBOX_SECRET=<your secret>
   ```

3. **Give it to the Astro site.** In its `.env` (`/home/t8k/sites/<site>/src/my-tractstack/.env`):

   ```ini
   PRIVATE_SANDBOX_SECRET=<your secret>
   ```

4. **Restart the Go server:**

   ```bash
   sudo systemctl restart tractstack-go@<site>
   ```

5. **Rebuild the site.** In StoryKeep, open **Extend** and click **Rebuild site**. On a development copy, stop `pnpm dev` and start it again.

Open `/sandbox` in a private window. You should see "Does your site have magic paths?".

### Let it read YouTube channels

Without a key, a visitor who types a handle is told that channels cannot be read here. To allow any public channel, make an API key for the **YouTube Data API v3** in the Google Cloud console. Then, as the main admin, open **Advanced**, turn on **Set up reading any channel** under **YouTube channels (first drafts)**, paste the key and save. It is checked with YouTube first. Reading a channel takes three calls. Only public videos are read.

This key is not the YouTube connection in **Advanced**, which signs in to your own channel.

### Limits

| Limit                             | Value |
| --------------------------------- | ----- |
| Drafts a day, the whole sandbox   | 50    |
| Drafts a day, one browser         | 2     |
| Drafts a day, one network address | 3     |
| Section changes, one draft        | 10    |
| Searches for paths, one draft     | 2     |

These are fixed. They are counted from the database, so a restart does not reset them, and starting again does not give a draft back. A day ends at midnight in the time zone set in **Bookings > Schedule**, or the server's own when none is set. Visitors are told when it starts again, in their own time.

The editor's other tools share `PRIVATE_SANDBOX_DAILY_AI_CALLS`, 300 in 24 hours unless you set it; `0` means no limit. That count is kept in the memory of one Astro process.

### Behind a proxy or CDN

The limit for one network address reads the `X-Real-IP` header, which the installer's nginx sets. `X-Forwarded-For` is not used, because anyone can write it. If a CDN stands in front, name the header it sets in the Astro `.env`:

```ini
PRIVATE_SANDBOX_ADDRESS_HEADER=CF-Connecting-IP
```

With no address, that one limit does not apply. The address is stored only as a hash.

### What it can cost

A draft is paid for in two parts: reading a site and dealing its cards, then the pages once the visitor clicks **Build my site**. In our tests at Claude's prices of December 2026, the cards cost 20 to 50 US cents, and whole drafts of four and five pages 95 and 50. A dense site of ten pages could reach about $1.50. Fifty of those in a day is $75, before section changes and the editor's other tools. Set a spending limit on the key at Anthropic.

### Make it yours

`src/custom/sandbox.ts` holds your site's own part. The installer writes it once and does not replace it.

| Key    | What it does                                                                                                                                                  |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `hub`  | `address` (https) and `plans` (`id`, `name`, `price`, `about`) of a Tract Stack hub of yours. **Keep this** then offers **We'll host it** beside the download |
| `hand` | `false` leaves out **Want a hand?**. Or give it a `title` and `text` of your own                                                                              |

People who ask for a hand are in **Analytics > Total Leads**, under **Asked for a hand**, with the preference **DMs open**. With Resend connected you also get an email. The form is not shown on a shop without Resend.

### See how it is used

While the sandbox is on, admins and editors see **Your sandbox** at the foot of **Analytics**: how many people arrived, pressed Go, got a draft, changed a section, downloaded, and what the drafts cost. It holds numbers for each day and nothing about who came.

### Turn it off

Remove `PRIVATE_SANDBOX_SECRET` from the Astro `.env` and rebuild the site. Remove `SANDBOX_SECRET` from the Go `.env` and restart the Go server.

## Related

- [Start from what you have](/guides/pages/first-draft/)
- [The suitcase file](/reference/suitcase/)
- [Server settings](/reference/server-settings/)
- [Limits](/reference/limits/)
