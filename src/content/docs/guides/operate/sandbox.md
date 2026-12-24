---
title: Run the public sandbox
description: How do I let people try the editor without an account?
type: how-to
reader: operator
sources:
  [
    C-TENANCY-13,
    C-AI-14,
    C-EDITOR-25,
    C-EXTEND-27,
    C-OPS-07,
    C-OPS-11,
    OPS FTD,
    TENANCY FTD,
  ]
needs:
  [shell access, single-site install, Claude or AssemblyAI key for AI calls]
checked: 2026-12-13, branch four
sidebar:
  badge: Single-site only
---

**For:** the person who runs a single-site install.
**Needs:** shell access to the server. A single-site install: the sandbox is off on multi-site installs. For AI calls, the site's Claude or AssemblyAI key, entered in **Advanced > API Integrations**.

The sandbox is the page editor at `/sandbox`, open to anyone, with no account. A visitor edits an empty page called "Sandbox Page". Nothing they do is saved.

:::caution[Not yet]
**Save does nothing in the sandbox.** The button opens no dialog and stores nothing. The sign-up notice the code holds for this case is never shown, and its link (`/sandbox/register`) has no page. Tell your visitors their work is not kept.
:::

## What leaves the site

AI calls from the sandbox use your site's own key: the Claude key when one is set, the AssemblyAI key otherwise. The visitor's prompt and the page content it covers go to that service, and the calls count against your account there. The daily cap below limits how many.

## Steps

1. **Choose a secret.** A long random value, for example from:

   ```bash
   openssl rand -hex 32
   ```

   Do not use `true` or `false`.

2. **Give the Go server the secret.** In the Go `.env` (`/home/t8k/sites/<site>/src/tractstack-go/.env` on a production install), add:

   ```ini
   SANDBOX_SECRET=<your secret>
   ```

3. **Give the Astro site the same secret.** In the Astro `.env` (`/home/t8k/sites/<site>/src/my-tractstack/.env`), add:

   ```ini
   PRIVATE_SANDBOX_SECRET=<your secret>
   PRIVATE_SANDBOX_DAILY_AI_CALLS=300
   ```

   `PRIVATE_SANDBOX_DAILY_AI_CALLS` is optional. It is the number of AI calls allowed in 24 hours. The default is 300. `0` means no limit.

4. **Restart the Go server**, so it reads its `.env`:

   ```bash
   sudo systemctl restart tractstack-go@<site>
   ```

5. **Rebuild the site**, so the Astro server reads its new values. In StoryKeep, open **Extend** and click **Rebuild site**. On a development copy, stop `pnpm dev` and start it again.

## Check it worked

Open `https://<your domain>/sandbox` in a private browser window. The editor opens on "Sandbox Page", with no sign-in.

## What a visitor can do

- Edit the page in the full editor, and preview it.
- Use the AI design tools, within the limits below.

A visitor cannot:

- save anything,
- add a Bunny video widget,
- save to the design library,
- set the page's search details, address, menu or striping,
- open Extend.

## Limits

| Limit                             | Value                                                         |
| --------------------------------- | ------------------------------------------------------------- |
| AI calls per 24 hours             | `PRIVATE_SANDBOX_DAILY_AI_CALLS`; default 300; `0` = no limit |
| Tokens per AI call (`max_tokens`) | 20,000 at most                                                |
| Prompt plus input per AI call     | 256 KB at most                                                |
| AI model                          | Fixed; a visitor cannot choose one                            |
| Editor session                    | 2 hours, tied to the browser's `sandbox_sid` cookie           |

The AI call count is shared by every visitor. It is kept in the memory of one Astro process: it starts again from zero when the process restarts, and is not shared between processes. See [Limits](/reference/limits/).

## Turn it off

Remove `PRIVATE_SANDBOX_SECRET` from the Astro `.env` and rebuild the site. Remove `SANDBOX_SECRET` from the Go `.env` and restart the Go server.

## Related

- [Server settings](/reference/server-settings/)
- [Cookies and browser storage](/reference/cookies-and-storage/)
- [Limits](/reference/limits/)
- [Design a pane with AI](/guides/pages/design-with-ai/)
