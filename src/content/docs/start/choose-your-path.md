---
title: Choose your path
description: Which page do I read first?
type: how-to
reader: all readers
sources:
  [
    C-TENANCY-01,
    C-TENANCY-02,
    C-TENANCY-13,
    C-TENANCY-17,
    C-OPS-01,
    C-OPS-08,
    C-EDITOR-25,
    C-EXTEND-27,
    C-AI-16,
    C-EXTEND-23,
  ]
needs: none
checked: 2026-12-13, branch four
---

Answer the first question that fits you. Each answer ends in one link.

## I already have a site

You are signed in to StoryKeep, the back office, as an admin or an editor.

Go to [Your first page](/tutorials/first-page/).

## I do not have a site yet

There are two ways to get one today:

- **A hosted plan.** Hosted plans are on the product site, [tractstack.com](https://tractstack.com). Then go to [Your first page](/tutorials/first-page/).
- **A copy on your own machine.** The developer copy installs in one command, with no sudo. Go to [Install a development copy](/tutorials/install-dev-copy/).

The try-it editor at `/sandbox` does not save, so it cannot give you a site.

## I run a server

One installer sets up a single site, many sites on one server, or a dedicated site. Tract Stack 4 fixed the early stop in the step that sets up the `t8k` user, but a first production install on a clean server is still unverified and may stop at the next step.

Go to [Install a production site](/guides/operate/install-production/).

## I write code for a site

Writing code from StoryKeep (Extend) works on a site with its own server: a developer copy, a single site or a dedicated site. It is off on a server with many sites.

Go to [Install a development copy](/tutorials/install-dev-copy/), then [Your first code hook, with an AI agent](/tutorials/first-code-hook/).

## I am directing an AI agent

An outside agent can read these docs and a site's public pages, and write code for a person to paste in. It cannot act on a site: there is no API token, agent account or MCP server.

Go to [For AI agents and the people who direct them](/agents/).
