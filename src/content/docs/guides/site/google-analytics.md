---
title: Add a Google Analytics tag
description: Can I also use Google Analytics?
type: how-to
reader: site owner
sources:
  - C-ANALYTICS-17
  - C-RENDER-15
  - C-STORYKEEP-14
  - TENANCY For the docs (field owners)
  - code check 2026-12-13: astro-tractstack templates/src/layouts/Layout.astro gtag block (no StoryKeep or editor gate); pages/privacy.astro, terms.astro, maint.astro, 404.astro do not use the layout
needs: a Google Analytics account and its tag id; an admin account. All install modes.
checked: 2026-12-13, branch four
---

**For:** admins. Editors cannot change this field.
**Needs:** a Google Analytics account and the tag id it gives you. Works on every install mode.

Tract Stack has its own analytics (see [Read your analytics](/guides/adaptive/read-analytics/)). You can add a Google Analytics tag as well. Tract Stack loads Google's script and asks it for page views. It forwards no Tract Stack event.

## Add the tag

1. As an admin, open StoryKeep > **Branding**.
2. In **Site Configuration**, enter your tag id in **Google Analytics Tag**.
3. Click **Save Brand Config**.

## What it sends, and when

- Every page that uses the site layout loads Google's script from `googletagmanager.com/gtag/js?id=<your tag>`. That includes StoryKeep, the page editors and `/sandbox`, so staff visits are reported too.
- The maintenance page does not load it. Nor does the page that sets a new password, whose address holds a secret.
- Since 2.21.0 `/privacy`, `/terms`, the not-found page, and the sign-in and forgotten-password pages do load it.
- Tract Stack calls `gtag('config', <your tag>)` when the page loads, which records a page view.
- It calls it again after each move to a new page inside the site.
- No Tract Stack event is sent to Google.

The script loads for every visitor, before any question is asked. Tract Stack shows no consent step for Google Analytics. Whether you need one is for you to decide, and adding it is up to you.

## Check it worked

1. Open a public page and view its source.
2. Find `googletagmanager.com/gtag/js?id=`. Your tag id follows it.

:::caution[Not yet]

- The tag loads with no consent step.
- Only page views are requested. Tract Stack events are not forwarded.
- The tag also loads on StoryKeep and the editors. There is no setting to limit it to public pages.
- Once saved, the tag cannot be removed from the form. An empty field is ignored on save. There is no workaround in StoryKeep.
  :::

## Related

- [Cookies and browser storage](/reference/cookies-and-storage/) (reference)
- [Site settings](/reference/site-settings/) (reference)
- [Read your analytics](/guides/adaptive/read-analytics/) (how-to)
- [How measurement works](/how-it-works/measurement/) (explanation)
