---
title: Bring a draft to your own site
description: I made a draft in the sandbox. How do I open it on my own copy?
type: how-to
reader: anyone who downloaded a draft; no experience needed
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: the file you downloaded; a Linux computer for a new copy, or a Tract Stack site you can sign in to
checked: 2026-12-26, branch storyinit, from the code
---

**For:** anyone who clicked **Download my draft** in a sandbox. You do not need to have installed anything before.

**New in 2.19.0.** Your draft is one file. Its name ends in `.suitcase.json`, and it holds the pages, the words and the pictures. Keep it: you can open it more than once, on more than one site.

If you already have a Tract Stack site, go to [Open your draft](#3-open-your-draft).

## 1. Get what you need first

You need a computer that runs Linux and these programs:

| Program                       | Version          | To check it               |
| ----------------------------- | ---------------- | ------------------------- |
| Go                            | 1.26.10 or later | `go version`              |
| Node.js                       | 22.23.4 or later | `node --version`          |
| pnpm, npm, Git                | any              | `pnpm --version`          |
| A C compiler                  | any              | `cc --version`            |
| python3 with the `bs4` module | any              | `python3 -c "import bs4"` |

To check a program, open the **Terminal** app, type the line in the last column and press Enter. "command not found" means it is missing. On Debian 13 the installer offers to install what is missing.

If this is more than you want to do, use **Want a hand?** in the sandbox, or ask someone who looks after computers for you to do this part.

## 2. Install Tract Stack

1. Open **Terminal**. Copy this line, paste it in and press Enter:

   ```bash
   curl -fsSL https://get.tractstack.com | bash -s -- --quick
   ```

   It takes a few minutes and ends with "TractStack installation complete!". It makes a folder called `t8k` in your home folder.

2. Start the first half. Paste this and press Enter, and leave the window open:

   ```bash
   cd ~/t8k/src/tractstack-go && ./tractstack-go
   ```

3. Open a second Terminal window for the other half:

   ```bash
   cd ~/t8k/src/my-tractstack && pnpm dev
   ```

4. In your browser, open `http://localhost:4321`.
5. Fill in **Install Tract Stack**: your email, and a password of at least 8 characters, twice. Click **Install**.
6. At "What kind of story are you keeping?", click **Continue**.

This copy runs on your own computer, and only you can see it. To put a site on the internet, see [Install a production site](/guides/operate/install-production/).

## 3. Open your draft

1. You are at "Start from what you already have". On a site that is already set up, open **Content** and click **From your website or channel**.
2. Click **Bring a draft**, then **Choose the file**, and pick the file you downloaded.
3. Your pages are shown. Click **Save these drafts**.
4. On a new site, fill in **Make it yours** and click **Continue**. The name, colours and logo of your draft are there already.
5. Click **Open your home page in the editor**.

You should see your home page, with its words and pictures, ready to change. To let others see the pages, click **Publish them together** on the screen before, or **Publish** in the editor.

## If it does not work

| You see                                                       | What to do                                                                                             |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| "this file is not a draft from Tract Stack, or it is damaged" | Pick the file that ends in `.suitcase.json`, or download it again                                      |
| "this draft was made by a newer Tract Stack"                  | [Upgrade](/guides/operate/upgrade/) your copy, then bring the draft again                              |
| "That file is too large to be a draft."                       | The limit is 10 MB. Download it again from the sandbox, which makes files of 8 MB at most              |
| "You have a draft under way already."                         | Open the start screen, then save that draft or click **Start again**                                   |
| "Left out, because this site does not offer it: contact-form" | Connect Resend to have a contact form ([how](/guides/site/features-and-services/)), then add the block |

## What you can do next without a key

You can edit everything by hand. **Change this section**, and drafts made on your own site, need a key for a text service: [Turn features on and connect services](/guides/site/features-and-services/).

## Related

- [Start from what you have](/guides/pages/first-draft/)
- [Create a page and set its address](/guides/pages/create-a-page/)
- [The suitcase file](/reference/suitcase/)
