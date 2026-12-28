---
title: What changed in Tract Stack 4
description: What is new in Tract Stack 4, what changed, and where the old docs pages went.
type: reference
reader: all readers
sources:
  [
    fix A1,
    fix A2,
    fix A3,
    fix real-404,
    fix A4,
    fix A5,
    astro-tractstack CHANGELOG 2.13.0,
    DECISIONS,
  ]
needs: astro-tractstack 2.13.0 with the matching tractstack-go
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists what Tract Stack 4 adds and changes, and where each old docs page went.

Tract Stack 4 ships as `astro-tractstack` 2.13.0 with the matching `tractstack-go`. The package and repository names do not change.

:::note[Status]
Each change below has been built and checked by tests. None has yet been run on a live site.
:::

## New

| Change                    | What you see                                                                                                                                                                                                                                                                                                                        | Where it is set                                                                                                                                                                                                                                                            | Limits                                                                                                                                                                                                                                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Structured data           | Every visitor page that uses the site layout (`/`, `/<slug>`, `/context/<slug>`, `/cart`, `/cart/reset`, and your own pages that use `Layout.astro`) has one `<script type="application/ld+json">` block with `WebSite`, `WebPage` and, when named, `Organization`                                                                  | Branding: **Site URL**, **Open Graph Title**, **Open Graph Author**, **Open Graph Description**, **Open Graph Logo** or **Logo**, social links. Per page: **Page Title**, **Page Description**, **Social Share Image**                                                     | Nothing is written until **Site URL** is set. No `Organization` until **Open Graph Author** or **Open Graph Title** is set. No other types, no dates, no language. Not on StoryKeep, the editors, `/sandbox`, `/privacy`, `/terms`, the maintenance page or the 404 page                                                   |
| Site language             | Every public page has `<html lang="...">` from the setting. Pages that use the site layout also get `og:locale` (`en` gives `en_US`, `fr-CA` gives `fr_CA`)                                                                                                                                                                         | Branding > Site Configuration > **Site Language** (`SITE_LANG`). Default `en`. Editors and admins                                                                                                                                                                          | One language per site. No translation, no per-language addresses, no `hreflang`. Fixed text in the package (privacy, terms, 404, maintenance pages, StoryKeep) stays English. Search stemming stays English. Emails stay `lang="en"`. Letter case matters: write `en-US`, not `en-us`                                      |
| RSS feed                  | `/rss.xml` lists the pages that have a **Page Description**, newest change first, at most 50, with title, address, description, topics and date of last change. `/rss.xml?topic=a,b` keeps pages with any of those topics (up to 20). Every visitor page links to the feed with `<link rel="alternate" type="application/rss+xml">` | Branding: **Site URL** turns it on. Channel title from **Open Graph Title**, else **Open Graph Author**, else the site's host. Language from **Site Language**                                                                                                             | No feed (404) and no link until **Site URL** is set. A page's date is its last change, so editing a page moves it to the top. No full content, images or enclosures. Context pages and resources are not listed. No Atom or JSON Feed. Answers are cached one hour. If the backend does not answer, `/rss.xml` answers 503 |
| Redirects for moved pages | When a page's slug is changed and saved, the old address answers 301 to the new one. Moving a page again points every older address at the newest one, and moving it back to an old slug drops that slug's redirect, so there is one hop                                                                                            | Automatic on save. Admins and editors can also list, add and remove redirects in StoryKeep > Content, sub-tab **Redirects** (**Old path**, **Target page**, **Add Redirect**), or through `GET`, `POST /api/v1/admin/redirects` and `DELETE /api/v1/admin/redirects/:slug` | A redirect is used only when no page has the address. The target must be a live page. No redirects to other sites. The query string is not carried over. Deleting a page leaves redirects aimed at it, which then lead to the not-found page. Needs the matching `tractstack-go`                                           |
| Content export            | StoryKeep > Advanced, section **Content Export**, button **Download** gives `content-export.zip`: `content/` holds the pages, panes, pane text, menus, resources, beliefs, epinets, file records and redirects as JSON arrays; `settings/` holds `brand.json`, `knownResources.json` and `designLibrary.json`                       | Admins only. Route `GET /api/v1/config/export` (editors get 403)                                                                                                                                                                                                           | Media files, `env.json` and keys, staff accounts, leads, visitors, sessions, analytics, sales, bookings and transcripts are not included. There is no import: it is a record, not a restore                                                                                                                                |

## Changed

| Change                                                       | Before                                                                                                                               | Now                                                                                                                                                                                                                                                                                                               | Limits                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unknown pages answer 404                                     | An unknown address was redirected to `/404`, then to the home page, which answered 200                                               | The not-found page answers with status 404, in one response, at the address that was asked for. It is titled "404 - Page Not Found", with the line "The page could not be found." and a link **Go to Home**. The same page shows for an unknown context page, for `/404` itself, and for a site with no home page | A missing image, stylesheet, script or font gets an empty 404. The page has no menu, and its text is fixed English. It had no site layout until 2.21.0. Edits to the site's own `404.astro` are overwritten on every build. When the backend cannot be reached, visitors still go to `/maint`                                                                                        |
| Creative (HTML) sections keep accessibility and image markup | `role` and `aria-*` were removed; `alt` with a colon or ampersand was removed; `srcset` was removed; every link got `rel="nofollow"` | `role` and the ARIA attributes are kept. `alt` is kept as written. `srcset` is kept when every address in it is a path or an http(s) address. `rel="nofollow"` goes only on links that name a host                                                                                                                | Script, style and iframe tags, `on*` attributes, `javascript:` addresses and hand-written `hx-*` attributes are still removed. `sizes`, `loading`, `tabindex` and `id` are not kept. A link written with the site's own full address counts as external; write internal links as paths. A section made before 2.13.0 must be made again from its HTML to get its `role` and `aria-*` |

`SITE_LANG`, the creative-section attributes and redirects need the matching `tractstack-go`. With an older backend, every page stays `en`, the attributes are not served, and a moved page shows the not-found page.

The full list of changes is in `CHANGELOG.md` in the `astro-tractstack` repository: https://github.com/AtRiskMedia/astro-tractstack

## 2.15.0

Released 2026-12-24. `tractstack-go` and `astro-tractstack` must be upgraded together.

| Change                       | What you see                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A Claude key                 | **Advanced > API Integrations** has a **Claude (designs and copy)** section. With a Claude key, designs and copy are written through your own Claude account; without one they are written through AssemblyAI as before. The key is checked with Claude when you save, and **Remove key** takes it away. A line says which service is in use. Transcription still needs the AssemblyAI key |
| What was changed in a reply  | When a reply holds something a pane cannot keep, the editor repairs what it can, asks the model once more for the rest, and lists anything still lost before the pane is used. Creative panes show the list above the preview; standard panes show "The pane is ready, with these changes:"                                                                                                |
| Cut-off and declined replies | A reply that stopped at the length limit, or that the model declined, is never used. The editor says which happened                                                                                                                                                                                                                                                                        |
| Plain failure messages       | A rejected key, an account out of credit, a busy service and a timeout each have their own message in place of the service's raw error                                                                                                                                                                                                                                                     |
| Page description and tags    | **Page SEO** has **Write from this page**: a description of at most 155 characters and up to five suggested tags, written from the page's own text                                                                                                                                                                                                                                         |
| Rules always sent            | The rules that keep a pane storable and editable are sent with every request. **Advanced: Edit Full Prompt** edits the request only                                                                                                                                                                                                                                                        |
| Pasted HTML is checked       | **Paste HTML**, now a tile of its own in the **Insert Pane here** menu and offered without a key, runs the same check as a generated creative pane and shows what will be lost, with **Create anyway** and **Keep editing**                                                                                                                                                                |
| Re-Style keeps images        | An image that keeps its place in a refined creative pane keeps its uploaded file                                                                                                                                                                                                                                                                                                           |
| Extend                       | The guide has a new block, "Creative pane HTML", for an agent that writes HTML to paste into a creative pane                                                                                                                                                                                                                                                                               |

For anyone calling the HTTP API: `POST /api/v1/aai/aai` is gone. `POST /api/v1/llm/generate` replaces it, with `system` and `user` in place of `input_text` and `prompt`, and no model name or temperature. See [HTTP API](/reference/http-api/).

## 2.17.0

Released 2026-12-25. `tractstack-go` and `astro-tractstack` must be upgraded together.

### Fixed

| Change                                   | Before                                                                                                                                 | Now                                                                                                                                           |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| A creative pane's CSS stays in its pane  | Every creative pane on a page shared its class names, so a later pane's rule could switch off an earlier pane's tablet or desktop rule | Each pane's CSS applies inside that pane only, on the live page and in the editor. See [Design a pane with AI](/guides/pages/design-with-ai/) |
| The editor's previews of a creative pane | A media query that is not about width was left out, and an animation could be cut                                                      | Each preview is what a screen of that width applies                                                                                           |
| A sentence around a model's reply        | A tag named in the sentence could swallow the pane's outer element, with nothing reported                                              | The sentence is cut off before the reply is read                                                                                              |
| Re-Style                                 | It could lose a link's action, and a long pane's reply was cut off at 8,000 tokens                                                     | A link or button that kept its place keeps what it does; the limit is 20,000 tokens                                                           |
| Text made editable when a pane is made   | Lines that a column or a grid kept apart could be joined into one                                                                      | Each loose piece of text gets a paragraph of its own                                                                                          |
| A phone link in a creative pane          | Removed; the number was left as plain text                                                                                             | Served. Write it as `tel:` and the number                                                                                                     |
| A 1px border on a standard pane          | Written with a class name Tailwind does not have; it drew nothing                                                                      | Drawn                                                                                                                                         |
| Negative margins in the editor           | A negative margin moved the element on the live page and not in the editor                                                             | The editor draws it as the page does                                                                                                          |
| Editing text around a link               | Editing the words of a heading or list item that held a link left the link dead for visitors                                           | The link is saved as it was. A link already stored that way is repaired the next time its pane is edited or saved                             |
| The ✎ handle of a link                   | Clicking it followed the link and left the editor                                                                                      | It opens the link panel                                                                                                                       |
| Lists in the page text a model reads     | A bullet list was written as numbers                                                                                                   | Bullets for bullets, numbers for numbers                                                                                                      |

### New

| Change                       | What you see                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Links inside text            | In a creative pane a link, button or image may sit inside a heading, a paragraph or a list item, and has its ✎ handle there. The link panel has a **Label** field for the words of a link or button                                                                                                                                                                                         |
| What made a pane             | The **ID** panel of a pane shows which step made it, with which model and when, and the steps before that. Shown to signed-in admins and editors only. See [How panes work](/how-it-works/panes/)                                                                                                                                                                                           |
| Search & Share               | **Content > Search & Share** lists every page and context page with its description, share image and topics and what is missing. **Write missing descriptions** writes a draft for every page with none; **Make missing cards** draws a share image for every page with none. Nothing is saved until you accept it. See [Search and share details](/guides/pages/search-and-share-details/) |
| Context pages                | A context page can have a description and a share image of its own                                                                                                                                                                                                                                                                                                                          |
| One social card for the site | **Branding > SEO & Open Graph > Social card** sets the colours of every title card and whether the logo is drawn on it. The sample there and the card in the **Page SEO** panel are the drawn card itself                                                                                                                                                                                   |

### Changed

| Change                                     | Before                                                                                | Now                                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| What the editor's style panels offer       | 152 settings, some of which the editor could not draw                                 | 112. A pane that already uses one of the others keeps it. See [Write and style](/guides/pages/write-and-style/) |
| The Page SEO panel's title card            | Each page chose its own two colours                                                   | The site's social card design                                                                                   |
| A creative pane stores only what is served | An element or attribute the page would remove was stored and removed at every request | It is left out when the pane is made, and named in the amber list as before                                     |

For anyone calling the HTTP API: `POST /api/v1/fragments/ast-check` also answers `tree`; `PUT /api/v1/nodes/storyfragments/:id/seo` and `PUT /api/v1/nodes/panes/:id/seo` are new; a pane save takes `meta`; `POST /api/v1/recipes/run-section` also answers `vendor` and `model`. See [HTTP API](/reference/http-api/). Two tables are new, `pane_meta` and `pane_details`; both are made when the backend starts.

## 2.18.0

`tractstack-go` and `astro-tractstack` must be upgraded together. **A site made before 2.18.0 needs one database change before the upgrade.** Run this once on its database, or every page fails:

```sql
ALTER TABLE storyfragments ADD COLUMN is_published BOOLEAN NOT NULL DEFAULT 1;
```

Every page the site has stays published. The running 2.17.0 is not disturbed by the column.

| Change                        | What you see                                                                                                                                                                                                                                                                                 |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The first question            | A new site asks "What kind of story are you keeping?": **Website**, always ticked, and any of **Video**, **Booking**, **YouTube** and **Shop**. A short screen then asks for a name, colours, a logo and the address. The slogan and footer can wait, and can be left empty                  |
| Your StoryKeep                | It replaces "Setup Progress": every step in view, in any order, each with who can do it, **Not for me**, the form it needs opened over the screen, and a card for each kind of story from nothing to a published page. See [StoryKeep screens](/reference/storykeep-screens/#your-storykeep) |
| Draft pages                   | Every new page is a draft that visitors cannot see, a new site's home page too, until **Save and publish** or **Publish**. Saving a full draft asks whether to publish it. **Unpublish** takes a page back. See [Drafts and publishing](/guides/pages/create-a-page/#drafts-and-publishing)  |
| Speak to different visitors   | **Ask a Question** makes a question, its answers and a section for each from one form. See [Ask visitors a question](/guides/adaptive/ask-a-question/#the-quick-way)                                                                                                                         |
| Make the Page                 | A first page for Booking, YouTube or Shop, made as a draft for you to finish                                                                                                                                                                                                                 |
| Signed in after the install   | The install form signs you in to the account it makes                                                                                                                                                                                                                                        |
| Before the home page is ready | Visitors see "This site is being set up". They were sent to the staff sign-in page                                                                                                                                                                                                           |
| Bookings asks for your hours  | Switching Bookings on asks for opening hours with the time zone, so there are times to book                                                                                                                                                                                                  |
| Keys are checked              | A Resend or AssemblyAI key is tried with its service before it is saved                                                                                                                                                                                                                      |
| What writes is your choice    | Claude, ChatGPT, Gemini or AssemblyAI, in one form: [What writes designs and copy](/guides/site/features-and-services/#what-writes-designs-and-copy)                                                                                                                                         |
| Fewer steps                   | The Bookings, Shopify, Transcripts and YouTube areas no longer ask you to click **Continue** the first time. A feature's tab appears as soon as it is switched on                                                                                                                            |

| Changed or removed                      | Before                                | Now                                                     |
| --------------------------------------- | ------------------------------------- | ------------------------------------------------------- |
| The tab for questions                   | **Beliefs**                           | **Visitor questions**                                   |
| A pane's rule                           | **No Magic Path**, **Has Magic Path** | **Everyone sees this**, **Only some visitors see this** |
| A block of live data                    | **Code Hook**                         | **Ready-made Block**                                    |
| The Email Sign-up widget and its design | Placeholder text on a live site       | Removed. Where one was placed, visitors see nothing     |
| A form's errors                         | Shown before you typed                | Shown once you leave a field, or press Save             |

For anyone calling the HTTP API: a request that is not signed in no longer gets drafts, nor panes that are on no published page. `PUT /api/v1/nodes/storyfragments/:id/published` is new. `PUT /api/v1/config/features` takes `businessHours`, and needs it to switch Bookings on where no hours are stored. An empty `SLOGAN` or `FOOTER` now clears it. See [HTTP API](/reference/http-api/).

## 2.19.0

Not released yet. `tractstack-go` and `astro-tractstack` must be upgraded together. New tables are made at the first start; nothing in an existing table changes.

### New

| Change                                                                            | What you see                                                                                                                                                                             |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Start from what you have](/guides/pages/first-draft/)                            | A start screen that reads your website, your YouTube channel, your own words or three answers, deals it back as cards, and drafts up to ten pages. **Change this section** in the editor |
| [Magic paths](/guides/adaptive/magic-paths/) with a draft                         | When your visitors come for different reasons, the draft asks them one question and has a section for each answer. **Who comes to you** is yours to change                               |
| [The sandbox](/guides/operate/sandbox/)                                           | Makes a draft for anyone, with no account. It is kept for a week and can be downloaded                                                                                                   |
| [People, news, events and questions](/guides/pages/people-news-events-questions/) | Four blocks that show lists you keep in Content, in your own colours and fonts                                                                                                           |
| [Bring a draft](/guides/pages/bring-a-draft/)                                     | Opens a downloaded draft on your own site                                                                                                                                                |
| [Campaigns](/guides/adaptive/campaigns/)                                          | A link for each place you share, seen in the journey chart. The sites that link to you are seen too                                                                                      |
| [Edit your journey](/guides/adaptive/edit-your-epinet/)                           | The steps of the chart are shown above it and can be changed                                                                                                                             |
| [Choose which visitors](/how-it-works/identities/)                                | New, returning, leads, where they came from and every answer, for the whole Dashboard                                                                                                    |
| [Mailing list](/guides/adaptive/visitor-profiles-and-leads/)                      | A block for your pages, a welcome email with a way to leave, and a list of leads you can filter                                                                                          |
| [Fonts](/guides/site/brand-and-theme/#choose-fonts)                               | Ten pairs, any open font by name, or your own file                                                                                                                                       |
| Your name as a wordmark                                                           | A new site shows its own name at the top until it has a wordmark                                                                                                                         |

### Changed

| Change                     | Before                                         | Now                                                                                       |
| -------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Content**                | Two tabs, **Web Pages** and **Manage Content** | One, with numbers for each page. The old address still works                              |
| Being remembered           | A switch on the profile page                   | Also asked once, after a visitor's first answer. Introducing yourself is a separate thing |
| The profile page           | Said that data was stored only in the browser  | Says what is kept, and where                                                              |
| Update Profile             | Did not save                                   | Saves the name, bio and preference                                                        |
| Known Leads                | Showed few of your leads                       | Leads made from now on are linked to their visits                                         |
| Visitor rows               | Written for every request with no cookies      | Written with a visitor's first event                                                      |
| A hosted site's first page | One page, unpacked by a wizard                 | A draft of up to ten pages, on the start screen                                           |

For anyone calling the HTTP API: `GET /api/v1/setup/suitcase` is now a `POST`, and `POST /api/v1/setup/complete` is gone. See [HTTP API](/reference/http-api/).

If your own code imports `saasModalOpenStore`, it still builds in this release, and nothing sets it any more.

## 2.20.0

`astro-tractstack` 2.20.0 with the matching `tractstack-go`. Points and plans are for sites that `tractstack-saas` sets up. A site on a server of your own gets the other changes. No table of a site changes.

### New

- **Included with your site.** A hosted site drafts and rewrites with no key of its own, on the points of its plan. You can choose your own key instead. See [Plans and points](/guides/site/plans-and-points/).
- **Get Starter**, **Get more points** and **Card, invoices and cancelling** are in **Advanced**, for the main admin.
- A free site shows its main admin how its free days stand. Once a hosted site's time is over, visitors see "This site is temporarily unavailable."
- `t8k-uninstall.sh tenant <id>` removes sites of a multi-site install.

### Changed

- **You check the magic paths first.** They are taken from what your site already says. A draft stops and shows them before its cards: uncheck one, **Refine with feedback**, **Look for another path**, or **Continue**. This takes the place of **Who comes to you**. See [Magic paths](/guides/adaptive/magic-paths/).
- A draft shows each step, and how long it has taken.
- **Skip this wizard** is the new name of **Later**, on the start screen of a new site.
- **Make it yours** always asks for the slogan and the line at the foot of every page.
- On the free plan, **Domains** says that a domain comes with Starter.

## 2.21.0

`astro-tractstack` 2.21.0 with the matching `tractstack-go`. No table of a site changes.

### New

- **Staging mode**, for a site you are still building or a copy of one that is live. Every page asks search engines not to list it, and the sitemap is empty. Everyone signed in sees a banner on every page. Any admin turns it on in **Advanced**, and off there or in the banner. See [Keep a staging site out of search engines](/guides/site/site-url-language-and-structured-data/#5-keep-a-staging-site-out-of-search-engines).
- **Ready to launch?** in **Make it yours**: keep a new site in staging while you build it, or launch it.

### Changed

- `/privacy`, `/terms` and the not-found page have the site's header, footer and fonts, and so do the sign-in and password pages.
- Those pages load Google Analytics when a tag is set. The page that sets a new password never does.

## 2.22.0

`astro-tractstack` 2.22.0 with the matching `tractstack-go`. For sites that a host sets up. A site on a server of your own is as it was. No table of a site changes.

### New

- **The top of StoryKeep on a hosted site** shows the plan, the points that are left, the day new ones come, a line when there is something to know, and what can be bought. It is the host's own answer, asked for when the page opens. See [Plans and points](/guides/site/plans-and-points/).
- **A site's host is one setting,** `TRACTSTACK_SAAS_ENDPOINT` in the site's own `env.json`, given in the provisioning call as `saasEndpoint`. Tract Stack has no plan, price or address of any host in it. See [A site's host](/guides/operate/multi-site-and-provisioning/#a-sites-host).

### Changed

- **A domain of your own comes with every plan,** Free too.
- The points, and the buttons that buy, moved from **Advanced** and from where a draft begins to the top of StoryKeep.
- How many points a draft needs to begin is the host's to say.
- `hostedPlan` in the provisioning call is `saasEndpoint`. `HOSTED_PLAN`, `HOSTED_ENDS_ON` and `HOSTED_OFFLINE` are no longer kept: a site asks its host each time.

### Removed

- "This site is temporarily unavailable.": a site no longer goes dark for visitors by itself.

## Names

| Item            | Name                                            |
| --------------- | ----------------------------------------------- |
| The product     | Tract Stack 4 (two words)                       |
| The back office | StoryKeep (one word)                            |
| The packages    | `astro-tractstack`, `tractstack-go` (unchanged) |

## Where the old docs pages went

| Old page                                 | Now                                                                                                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index`                                  | [Tract Stack docs](/)                                                                                                                                                        |
| `getting-started/what-is-tractstack`     | [What is Tract Stack](/start/what-is-tract-stack/)                                                                                                                           |
| `getting-started/core-concepts-overview` | [What is Tract Stack](/start/what-is-tract-stack/), [A page is a list of panes](/how-it-works/panes/)                                                                        |
| `getting-started/quick-start`            | [Install a development copy](/tutorials/install-dev-copy/), [Choose your path](/start/choose-your-path/)                                                                     |
| `getting-started/license-pricing`        | [Licence](/reference/licence/)                                                                                                                                               |
| `installation/prerequisites`             | [Install a production site](/guides/operate/install-production/), [Commands and scripts](/reference/commands/)                                                               |
| `installation/development-setup`         | [Install a development copy](/tutorials/install-dev-copy/)                                                                                                                   |
| `installation/production-deployment`     | [Install a production site](/guides/operate/install-production/)                                                                                                             |
| `installation/ssl-configuration`         | [Set up DNS and certificates](/guides/operate/certificates-and-dns/)                                                                                                         |
| `configuration/initial-setup`            | [Your first page](/tutorials/first-page/), [Install a production site](/guides/operate/install-production/)                                                                  |
| `configuration/environment-variables`    | [Server settings](/reference/server-settings/), [Site settings](/reference/site-settings/)                                                                                   |
| `configuration/database-options`         | [Site settings](/reference/site-settings/), [One server, many sites](/how-it-works/tenancy/)                                                                                 |
| `configuration/domain-dns`               | [Set up DNS and certificates](/guides/operate/certificates-and-dns/)                                                                                                         |
| `user-guide/storykeep-dashboard`         | [StoryKeep screens](/reference/storykeep-screens/)                                                                                                                           |
| `user-guide/analytics`                   | [Read your analytics](/guides/adaptive/read-analytics/)                                                                                                                      |
| `user-guide/content-management`          | [StoryKeep screens](/reference/storykeep-screens/) and the Build pages guides                                                                                                |
| `user-guide/branding`                    | [Set brand, theme and logos](/guides/site/brand-and-theme/)                                                                                                                  |
| `user-guide/user-roles`                  | [Manage staff accounts](/guides/site/staff-accounts/), [Roles and permissions](/reference/roles/)                                                                            |
| `creating-content/story-fragments`       | [A page is a list of panes](/how-it-works/panes/), [Create a page and set its address](/guides/pages/create-a-page/)                                                         |
| `creating-content/context-pages`         | [Make a context page](/guides/pages/context-pages/)                                                                                                                          |
| `creating-content/menus-navigation`      | [Build a menu](/guides/pages/menus/)                                                                                                                                         |
| `magic-paths/belief-system-overview`     | [What happens when a visitor answers](/how-it-works/visitor-answers/), [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)                 |
| `magic-paths/widget-types`               | [Widgets](/reference/widgets/), [Ask visitors a question](/guides/adaptive/ask-a-question/)                                                                                  |
| `magic-paths/visibility-rules`           | [Show or hide a pane by answer](/guides/adaptive/show-or-hide-a-pane/), [Beliefs and rules](/reference/beliefs-and-rules/)                                                   |
| `advanced-features/custom-code-hooks`    | [Code hooks](/reference/code-hooks/) and the Extend guides                                                                                                                   |
| `advanced-features/impressions-system`   | [Add an impression](/guides/adaptive/impressions/)                                                                                                                           |
| `advanced-features/analytics-tracking`   | [How measurement works](/how-it-works/measurement/), [Events](/reference/events/)                                                                                            |
| `integrations/google-analytics`          | [Add a Google Analytics tag](/guides/site/google-analytics/)                                                                                                                 |
| `integrations/assembly-ai`               | [Connect Bunny Stream and AssemblyAI](/guides/video/connect-bunny-and-assemblyai/), [Design a pane with AI](/guides/pages/design-with-ai/), [HTTP API](/reference/http-api/) |
| `integrations/resend-email`              | [Send and edit email](/guides/commerce/email/)                                                                                                                               |
| `integrations/bunny-cdn`                 | The Video and YouTube guides, starting with [Connect Bunny Stream and AssemblyAI](/guides/video/connect-bunny-and-assemblyai/)                                               |
| `integrations/third-party-apis`          | [Limits](/reference/limits/)                                                                                                                                                 |
| `operations/service-management`          | [Watch a running site](/guides/operate/monitor/), [Files and folders](/reference/files-and-folders/)                                                                         |
| `operations/build-system`                | [The build system](/how-it-works/build-system/), [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/), [Commands and scripts](/reference/commands/)       |
| `operations/monitoring-logs`             | [Watch a running site](/guides/operate/monitor/)                                                                                                                             |
| `operations/troubleshooting`             | [Troubleshoot](/guides/operate/troubleshoot/)                                                                                                                                |

## Related

- [Defaults: what holds without setup](/reference/defaults/)
- [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/)
