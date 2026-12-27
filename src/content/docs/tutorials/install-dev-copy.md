---
title: Install a development copy
description: Can I run this on my own machine?
type: tutorial
reader: developer
sources:
  - C-OPS-08
  - C-OPS-09
  - C-OPS-22
  - C-OPS-17
  - C-TENANCY-01
  - C-TENANCY-05
  - C-STORYKEEP-02
  - C-STORYKEEP-03
  - C-EXTEND-21
  - OPS For the docs (versions, ports, paths)
needs: A Linux machine with a shell, without sudo. No outside service. Development copy only.
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
draft: true
sidebar:
  order: 4
---

**For:** developers, and anyone who wants to try Tract Stack on their own machine. **Needs:** a shell. No outside service.

## What you will make

A Tract Stack site running on your own machine, at `http://localhost:4321`, with you as its main admin.

## Before you start

These programs must be installed and on your `PATH`:

| Program                        | Version                                    |
| ------------------------------ | ------------------------------------------ |
| Go                             | 1.26.10 or later (the version in `go.mod`) |
| Node.js                        | 22.23.4 or later                           |
| pnpm                           | any                                        |
| npm                            | any                                        |
| Git                            | any                                        |
| A C compiler                   | any; the SQLite driver is built from C     |
| python3, with the `bs4` module | any                                        |

The installer checks that each of these is present, and that Go is 1.26.10 or later. For a developer copy it does not check the Node.js version or the C compiler, so check those yourself.

On Debian 13 the installer offers to install what is missing, as it does for a production install: it lists it and asks "Install these now? [y/N]". That one step needs sudo; with no sudo, or with `--non-interactive`, it installs nothing and the check above lists what is missing. See [Install a production site](/guides/operate/install-production/#on-a-clean-debian-13) for what it installs; a developer copy gets no `openssl`, `cron` or `nginx`.

The folder `~/t8k` must not exist. The installer stops if it does.

## Steps

### 1. Run the installer

In a terminal, run:

```bash
curl -fsSL https://get.tractstack.com | bash -s -- --quick
```

Nothing is asked. The example components (CodeHooks) are left out; to include them, add `--examples` after `--quick`.

You should see the installer clone and build the Go backend, create the Astro site, build it once, and end with "TractStack installation complete!" followed by the two commands that start the site.

`--quick` makes a development copy. It needs no sudo and sets up no TLS and no services.

### 2. Start the backend

In the same terminal, run:

```bash
cd ~/t8k/src/tractstack-go && ./tractstack-go
```

You should see the backend start and stay running. It listens on `127.0.0.1:8080`.

Leave this terminal open.

### 3. Start the site

Open a second terminal. Run:

```bash
cd ~/t8k/src/my-tractstack && pnpm dev
```

You should see Astro's development server start at `http://localhost:4321`.

### 4. Claim the site

Open `http://localhost:4321` in your browser.

You should see the **Install Tract Stack** form at `/storykeep/init`.

Type your email in **Email Address**. Type a password of at least 8 characters in **Admin Password** and again in **Confirm Password**. Leave **Enable Turso Database** off. Click **Install**.

You should see "What kind of story are you keeping?". The form signs you in to the account it made. (If it cannot, the sign-in page opens with the username filled in.)

:::caution[Not yet]
Until someone fills in this form, anyone who can reach the site can claim it. There is no rate limit. On your own machine the backend listens only on `127.0.0.1`. On a server, claim the site as soon as it is up.
:::

### 5. Set the site up

Tick any kinds of story that fit, or none, and click **Continue**. You should see "Start from what you already have". To bring a draft you made in a sandbox, follow [Bring a draft](/guides/pages/bring-a-draft/#3-open-your-draft). To go on without one, click **Skip this wizard**, type a name in **Site name** and click **Open my StoryKeep**.

You should see StoryKeep, with the card **Your StoryKeep** under the tabs.

The next time you sign in, the username is `admin`. The main admin's username is always `admin`.

## What you made

A development copy of Tract Stack. The backend and the site each have a source folder, and the site's data has a folder of its own:

| Folder                                         | What it holds                                                                    |
| ---------------------------------------------- | -------------------------------------------------------------------------------- |
| `~/t8k/src/tractstack-go`                      | The Go backend: its source and the `tractstack-go` program                       |
| `~/t8k/src/my-tractstack`                      | The Astro site, with the `astro-tractstack` package                              |
| `~/t8k/t8k-go-server/config/default/`          | The site's settings, such as `env.json` and `brand.json`, and its uploaded media |
| `~/t8k/t8k-go-server/db/default/tractstack.db` | The site's database                                                              |

The site's id is `default`. The installer cloned the latest `tractstack-go` from GitHub and installed the latest `astro-tractstack` from npm. It does not pin a version.

:::caution[Not yet]

- In a development copy, **Extend** works, but its **Build** panel with **Rebuild site** is hidden. Rebuilds run only on a production install made by the installer.
- To see a change to the Go source, stop the backend, build it again with `go build -tags "sqlite_fts5" -o tractstack-go ./cmd/tractstack-go` in `~/t8k/src/tractstack-go`, and start it again. Nothing watches the Go files.
- The Docker route is unproved. The Docker files in `pkg/docker` now name Debian 13, Go 1.26.10 and Node 26, but the image has not been built since.
  :::

To understand how the backend and the site fit together, read [The build system](/how-it-works/build-system/).

## Next

[Your first page](/tutorials/first-page/)
