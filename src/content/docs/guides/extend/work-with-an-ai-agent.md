---
title: Work with your own coding agent
description: How do I get a coding agent to write code that fits my site?
type: how-to
reader: developer
sources:
  [C-EXTEND-23, C-AI-16, C-EXTEND-17, C-EXTEND-20, C-EXTEND-21, C-EXTEND-27]
needs: single-site install; admin or editor; a coding agent of your own
checked: 2026-12-13, branch four
sidebar:
  badge: Single-site only
---

**For:** developers who use a coding agent to write hooks, routes, the header widget or CSS.
**Needs:** a single-site install. A StoryKeep sign-in as admin or editor. A coding agent of your own, outside Tract Stack.

**Extend** carries a written guide for your own coding agent (**Extend with an AI agent**). It tells the agent which files it may write, the rules each file must follow, and the exact shape of its answer. You copy that text into the agent. You paste the agent's files back into **Extend**.

## What the agent can and cannot do

- It can read the text you give it and write files for you to paste.
- It cannot act on your site. No AI agent runs inside Tract Stack, and no outside agent can operate a site. Tract Stack does not call an agent. It offers no agent API, no access token for an agent and no MCP server. Every step between the agent and the site is copy and paste, done by you.

## 1. Copy the base context

1. In StoryKeep, open **Extend**.
2. Open **Extend with an AI agent**. It is closed by default.
3. On the **Base context** card, click **Copy context**.
4. Paste it into your agent once per session.

The base context lists:

- the six building blocks, and that nothing else can be extended
- where code may be written and where it may not
- the rule for hook ids and route names
- the Tailwind rules: complete class names only, breakpoints `xs` (0), `md` (801px) and `xl` (1367px)
- the answer format

## 2. Pick a building block

Under **Building blocks**, each card has its own **Copy context**:

| Card                     | Use it for                                                    |
| ------------------------ | ------------------------------------------------------------- |
| Codehook (pane)          | one section of a page                                         |
| Collection route (pages) | a page per record at `/<route>/<slug>`                        |
| Custom header            | something on every public page                                |
| State in the header      | data loaded in the header, or held by islands mounted from it |
| Custom files (/custom/)  | static files                                                  |
| custom.css               | CSS Tailwind cannot express                                   |

1. Click **Copy context** on the card for what you are building.
2. Paste it into the agent.
3. Describe what you want in your own words.

## 3. Read the answer

The base context asks the agent for complete files, each headed by its path, with no partial edits. The answer must end with three lines:

```
Rebuild: yes/no
New Tailwind classes: yes/no
custom.css changed: yes/no
```

:::caution[Not yet]
Nothing checks that a pasted answer follows this format. Read it before you paste.
:::

## 4. Paste the files into Extend

1. If the answer names a new hook or route, create it first with **Create hook** or **Create route**. See [Show resources with a code hook](/guides/extend/show-resources-with-a-hook/) and [Create a family of pages from one content type](/guides/extend/collection-routes/).
2. For a new supporting file, use **New file** and enter its path under `src/custom/`.
3. Open each file in the **Source** tree, replace its content with the agent's version, and click **Save**.
4. For CSS, use **Edit custom.css**. For static files, use **Assets**.

If the agent wrote a file outside the allowed places, **Extend** cannot open or save it. The server refuses every path outside a fixed list. That list matches the one in the base context. It keeps `.env` files, `package.json`, `astro.config.mjs`, `src/lib`, `src/components`, `src/layouts` and the package's own hooks out of reach. Ask the agent to move the code into `src/custom/`.

Every save copies the old version to history first. If the result is wrong, use **File history** to put a file back.

## 5. Publish and verify

The **Publish and verify** card tells the agent what each kind of change needs. You do the same:

| The answer says             | Do this                                                                                                    |
| --------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `Rebuild: yes`              | **Build** → **Rebuild site**. See [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/). |
| `New Tailwind classes: yes` | Rebuild, then save any page in StoryKeep.                                                                  |
| `custom.css changed: yes`   | Save it in **Edit custom.css**. Live on save.                                                              |
| only files under `/custom/` | Upload them. Live on upload.                                                                               |

## Check it worked

- The rebuild ends in succeeded, and the **Site Build** card shows the new build.
- The change shows on the public site.
- If the site breaks, restore an earlier point: **Build** → **History** → **Restore site to this point**.

## Related

- [Extend](/reference/extend/)
- [For AI agents and the people who direct them](/agents/)
- [Your first code hook, with an AI agent](/tutorials/first-code-hook/)
