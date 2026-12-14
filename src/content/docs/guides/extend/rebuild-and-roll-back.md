---
title: Rebuild the site and roll back
description: How do code changes go live, and how do I undo them?
type: how-to
reader: developer
sources:
  [C-EXTEND-20, C-EXTEND-21, C-EXTEND-22, C-EXTEND-27, C-OPS-06, C-OPS-07]
needs: single-site production install made by the installer; admin or editor
checked: 2026-12-13, branch four
sidebar:
  badge: Single-site only
---

**For:** developers who changed hooks, routes, the header widget or other files under `src/custom/`.
**Needs:** a single-site production install made by the installer. A StoryKeep sign-in as admin or editor.

Changes to source files are saved to disk at once, but the running site does not use them until it is rebuilt. Uploaded files and `custom.css` do not need a rebuild.

:::note[Where rebuild works]
**Rebuild site** works only on an install under `/home/t8k/sites/<site-id>` with a writable `/home/t8k/state`, which is the layout the installer makes. Elsewhere the **Build** panel is hidden and the route answers 404 "rebuild unavailable". On a development copy running `astro dev`, saved changes apply at once instead (badge **live (dev)**). A quick (development) install has **Extend** but no rebuild. See [Install modes](/reference/install-modes/).
:::

## Rebuild the site

1. In StoryKeep, open **Extend**.
2. Open **Build** and click **Rebuild site**. A window titled "Rebuild site" opens.
3. Watch the status. It moves through: queued, building, swapping, reloading, then succeeded or failed.
4. When it says succeeded, click **Continue**.

What happens: the server builds the site into a new folder. Only when the build succeeds does it switch the live site to the new folder and reload the web process. A build that fails leaves the running site as it was.

Only one rebuild runs at a time. A second request is refused while one is queued or running.

Files in the **Source** tree carry a badge: **saved** (on disk, not in the running build) or **live (built)** (in the current build).

If your change uses a Tailwind class the site has not used before, rebuild, then save any page in StoryKeep. The stylesheet is made again on that save.

## Read a failed build

When a build fails, the window shows the error message and the last 200 lines of the build log. The log is also shown while the build runs.

1. Read the log for the file and line that failed.
2. Fix the file in the Extend editor and click **Save**.
3. Click **Rebuild** in the same window, or **Dismiss** to close it.

If the server's build helper stops answering for 30 seconds, the job is marked failed with a reason.

:::caution[Not yet]
The only check after a build is that its server entry file exists. Code that builds but fails when it runs does go live. If the site breaks after a rebuild, restore the site to an earlier point (below).
:::

## See which build is live

The StoryKeep dashboard card **Site Build** shows the build time and id of the running build, and "Last rebuild:" with its status. A rebuild is done when the build shown matches the job.

## Restore the site to an earlier point

Each successful rebuild saves a restore point. It holds:

- `src/custom/**`
- your hook files and route files
- the files under `/custom/`
- `custom.css`

To go back:

1. In **Extend**, open **Build**, then **History**.
2. Find the point you want and click **Restore site to this point**.
3. Read the confirmation: "This replaces allowlisted source, Extend assets, and custom.css. Open unsaved editor tabs will be discarded. A rebuild starts immediately after restore." Confirm.
4. Keep the page open until the rebuild window opens. The rebuild after a restore is started by your browser, not by the server. Restored source files are not live until that rebuild has run.

The restore copies back only the files that differ, and deletes files the point did not have. If the server stops in the middle, it finishes the restore when it starts again.

The newest 3 points are kept. The operator can change the number with `EXTEND_SITE_HISTORY_SLOTS`.

:::caution[Not yet]
A restore point does not hold pages, records, site settings or the database. Restoring a point does not undo content changes. For content, see [Back up and restore](/guides/operate/back-up-and-restore/).
:::

To put back one file instead of the whole site, use **File history** in the editor. See [Edit CSS, upload files, add a header widget](/guides/extend/css-assets-header/#put-back-an-earlier-version-of-a-file).

## Check it worked

- The **Site Build** card shows the new build time and id.
- Your change shows on the public site.

## Related

- [Extend](/reference/extend/)
- [Commands and scripts](/reference/commands/)
- [The build system](/how-it-works/build-system/)
- [Troubleshoot](/guides/operate/troubleshoot/)
