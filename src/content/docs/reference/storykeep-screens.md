---
title: StoryKeep screens
description: Every StoryKeep tab and sub-tab, its address, who sees it, and the labels on it.
type: reference
reader: site owner
sources:
  [
    C-STORYKEEP-01,
    C-STORYKEEP-05,
    C-STORYKEEP-06,
    C-STORYKEEP-07,
    C-STORYKEEP-15,
    C-STORYKEEP-16,
    C-STORYKEEP-19,
    C-TENANCY-12,
    C-EXTEND-27,
    C-VIDEO-08,
    C-COMMERCE-03,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists every screen of StoryKeep, the back office of a Tract Stack site.

## Tabs

The tab bar is the same on every StoryKeep page. Each tab is a link to its own address.

| Tab             | Address                  | Who sees it                     | Shown when                             |
| --------------- | ------------------------ | ------------------------------- | -------------------------------------- |
| **Analytics**   | `/storykeep`             | Admins and editors              | Always                                 |
| **Content**     | `/storykeep/pages`       | Admins and editors              | Always                                 |
| **Branding**    | `/storykeep/branding`    | Admins and editors              | Always                                 |
| **Extend**      | `/storykeep/extend`      | Admins and editors              | The install is not a multi-site server |
| **Advanced**    | `/storykeep/advanced`    | Admins                          | Always                                 |
| **Shopify**     | `/storykeep/shopify`     | Admins and editors              | Store is on (`FEATURE_STORE`)          |
| **Bookings**    | `/storykeep/bookings`    | Admins and editors              | Bookings is on (`FEATURE_BOOKINGS`)    |
| **Transcripts** | `/storykeep/transcripts` | Admins and editors              | Video is on (`FEATURE_VIDEO`)          |
| **YouTube**     | `/storykeep/youtube`     | Admins and editors              | YouTube is on (`FEATURE_YOUTUBE`)      |
| **Account**     | `/storykeep/account`     | Every signed-in admin or editor | Always                                 |

A new site opens on two screens instead (since 2.18.0). The first asks "What kind of story are you keeping?": **Website**, always ticked, and any of **Video**, **Booking**, **YouTube** and **Shop**. Each names the outside services it needs, and any that are optional. **Website** needs only Tract Stack, and has no card of its own in Your StoryKeep: its steps are the ones every site has. Then comes the start screen (new in 2.19.0), with "Make it yours", which asks for the site name, a slogan and the line at the foot of every page (both optional), a set of colours, a logo (optional) and the site's address. It ends with **Ready to launch?** (new in 2.21.0): **Keep it in staging while I build it**, chosen beforehand, or **Launch my site**. With a draft, the form comes once the draft is saved, filled in from what was read. **Skip this wizard** shows the form alone, and **Open my StoryKeep** saves it. A site that was set up before 2.18.0 is not asked.

While staging mode is on, a banner is at the top of every page for everyone signed in, on the site as well as in StoryKeep: "Staging mode is on. Search engines are asked not to list this site." Admins have a button there, **Turn off staging mode**. See [Keep a staging site out of search engines](/guides/site/site-url-language-and-structured-data/#5-keep-a-staging-site-out-of-search-engines).

## Other StoryKeep addresses

| Address                | What it is                                                               |
| ---------------------- | ------------------------------------------------------------------------ |
| `/storykeep/start`     | The start screen: [Start from what you have](/guides/pages/first-draft/) |
| `/storykeep/init`      | **Install Tract Stack** form (single-site installs)                      |
| `/storykeep/login`     | Staff sign-in                                                            |
| `/storykeep/logout`    | Sign out                                                                 |
| `/storykeep/forgot`    | Ask for a password reset                                                 |
| `/storykeep/reset`     | Set a new password from a reset link                                     |
| `/storykeep/profile`   | A visitor's profile page, titled "You and this site"                     |
| `/create/edit`         | New page                                                                 |
| `/context/create/edit` | New context page                                                         |
| `/<slug>/edit`         | Edit a page                                                              |
| `/context/<slug>/edit` | Edit a context page                                                      |

## Your StoryKeep

On `/storykeep`, under the tabs, the card **Your StoryKeep** lists what the site still needs (new in 2.18.0; it replaces "Setup Progress"). On every other tab it is one line that leads there, until its first list is done.

Each step is done when the site shows that it is. Nobody ticks it. **Not for me** sets a step aside, for everyone, and **Bring back** returns it. Steps can be done in any order. A step you may not do says who does it. A step that needs a form from **Branding** or **Advanced** opens that form over the whole screen, and it closes by itself when the step is done.

| Step                         | Button                                                            | Who        |
| ---------------------------- | ----------------------------------------------------------------- | ---------- |
| Add your logo                | **Upload Logo**                                                   | Editor     |
| Write your slogan and footer | **Write Them**                                                    | Editor     |
| Set your site's address      | **Set Address**                                                   | Main admin |
| Turn on drafting help        | **Add a Key**                                                     | Main admin |
| Write your home page         | **Start From What I Have**, then **Open Home Page** to publish it | Editor     |
| Make a menu                  | **Create a Menu**, then **Add Menu to Home Page**                 | Editor     |
| Describe your home page      | **Describe Home Page**                                            | Editor     |
| A domain named in your order | **Set up your domain**                                            | Main admin |
| Speak to different visitors  | **Ask a Question**                                                | Editor     |

**Polish** holds eight more: wordmark, favicon, the title, author, description, picture and logo of shared links, and social accounts.

Under them is one card for each kind of story the site keeps, with its steps from nothing to a published page:

| Card        | Its last step                                                                   |
| ----------- | ------------------------------------------------------------------------------- |
| **Video**   | A page made from a video's moments, published                                   |
| **Booking** | A published page with the service list. **Make the Page** makes one, as a draft |
| **YouTube** | A published page with a YouTube block. **Make the Page** makes one, as a draft  |
| **Shop**    | A published page with the product grid. **Make the Page** makes one, as a draft |

An admin adds a kind under **Also**, and removes one with **Take ... off this list**. A card is a list of steps and nothing more: features are switched on in **Advanced**. On a site that was never asked, each feature that is on has a card.

## Analytics (`/storykeep`)

- Heading "Analytics Dashboard"; cards "Active Visitors", "Traffic Velocity", "Visitors (Last Full Hour)", "System Health", "Past 24 Hours", "Past 7 Days", "Past 28 Days", "Visitors", "Anonymous Visitors", "Known Leads", "Total Leads" (**View**, **Download** for admins).
- The bar of visitors: **Everyone**, then a row each for "Visits", "Leads", "Came from" and every question; "Start the journey chart with" (new in 2.19.0).
- "Time Range:" **24 Hours**, **7 Days**, **28 Days**; "Activity Over Time".
- "User Journey Analytics" with **Campaigns**, the steps with **Edit the steps** and **Undo the last change**, "View Individual User Journey", **Show Table View**, **Apply Filters**.
- "Your sandbox", while the site has one.
- Card **Site Build**: "Live (dev)", "Last rebuild:".
- Until the home page has a title, the charts are replaced by "Analytics are shown here once your home page has a title."

## Content (`/storykeep/pages`)

Web Pages and Manage Content became one screen in 2.19.0. `/storykeep/manage` leads here.

Sub-tabs: **Pages**, **Sections**, **Visitor questions**, **Menus**, **Search & Share**, **Redirects**, one tab for each kind of thing you define, then **Kinds of thing**.

| Sub-tab               | Labels                                                                                                                                                                                                                                                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pages**             | **New page**, **From your website or channel**, **New side page**; "Find a page", the dates, **Most visited**, **By name**, **Drafts**. On each page: "Home", "Draft", "Side page", its visitors, how many read something and clicked, "Most came from", "Speaks to", **Edit**, **View**, **Publish** or **Share a link**, **Delete** |
| **Menus**             | Menu Title, Theme, Menu Links, **Add Link**, Link Name, Description, Link Action, Featured link, **Save Menu**, **Discard Changes**, "← Back to Menu List". `/storykeep/pages?create-menu` opens the create form                                                                                                                      |
| **Kinds of thing**    | "Resource Categories", **Bulk Import**, **New Category** ("Create Resource Category": Category Name, Fields, Type, Optional, "Reference Category?", Target Category, Min Value, Max Value)                                                                                                                                            |
| **Visitor questions** | Title, Slug, Scale Type, Custom Values, "Belief In Use - Limited Editing", "How do visitor questions work?"                                                                                                                                                                                                                           |
| **Search & Share**    | Every page and context page: Page, Description, Social image, Topics; **Only rows with something missing**; **Edit** on a row; **Write missing descriptions**, then **Accept**, **Discard**, **Save accepted**; the site-wide description and image with **Change in Branding**                                                       |
| **Sections**          | "Search panes...", **Show Unused Only (N)**, **Select All Unused**, **Delete (N)**; 6 previews per screen                                                                                                                                                                                                                             |
| A category tab        | **Bulk Import**, **Create <Category>** (Title, Slug, One-liner, then the category's fields)                                                                                                                                                                                                                                           |

## Branding (`/storykeep/branding`)

"Brand Configuration", saved with **Save Brand Config**.

| Section              | Fields                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Site Configuration   | Site URL, **Site Language** (new in Tract Stack 4), Site Slogan, Footer Text, Admin Email, Admin Email Name, Google Analytics Tag |
| Brand Colors & Theme | Theme, Color Preset                                                                                                               |
| Fonts                | Ten pairs, **Use other fonts**, **Save fonts** (new in 2.19.0)                                                                    |
| Brand Assets         | Logo, Wordmark, Favicon, Open Graph Logo, Display Mode                                                                            |
| SEO & Open Graph     | Open Graph Title, Open Graph Author, Open Graph Description, Open Graph Image, "SEO Best Practices"                               |
| Social links         | One link per network                                                                                                              |

**Site Language** takes one language tag, such as `en`, `fr` or `pt-BR`. The note under it reads "The one language of the site's public pages, as a language tag: en, fr, pt-BR."

## Advanced (`/storykeep/advanced`)

Admins only. Saving reloads the page. The **Staging mode** switch saves at once, by itself, and does not.

| Section                         | What it holds                                                                                                                                                                                                                                                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Database Configuration          | Turso or local SQLite. Read only                                                                                                                                                                                                                                                                        |
| Authentication Configuration    | Points to the **Account** tab                                                                                                                                                                                                                                                                           |
| Site User Management            | Account list, **Add Account** (Username, Email, Display Name, role, Password, **Require password change at first sign in**, **Create account**)                                                                                                                                                         |
| API Integrations > Capabilities | **Store**, **Bookings**, **Video**, **YouTube**, each with an **Enable** switch and the services it needs                                                                                                                                                                                               |
| Staging mode                    | A switch, for any admin. Search engines are asked not to list any page, and the sitemap is empty. New in 2.21.0                                                                                                                                                                                         |
| Content Export                  | New in Tract Stack 4. **Download** gives `content-export.zip`: the site's content as JSON, without media, keys, accounts or visitor data. No import                                                                                                                                                     |
| API Integrations > services     | "Claude (designs and copy)", "AssemblyAI (transcription)", "Bunny Stream (Video)", "Shopify (Commerce)", "Resend (Transactional Email)", "Google (OAuth client)", "Google Calendar + Meet (Bookings)", "YouTube (Channel)". Each has a "Set up ..." switch with numbered steps for the vendor's console |

## Extend (`/storykeep/extend`)

Single-site installs only. Panels **Source** (Hooks, Routes, Files), **Assets**, **Edit custom.css**, **Build** (**Rebuild site**, **History**) and the guide "Extend with an AI agent". The guide has a base block, six building blocks, a block for content ("Creative pane HTML": the rules for HTML an agent writes to be pasted into a creative pane) and "Publish and verify". See [Extend](/reference/extend/).

## Shopify (`/storykeep/shopify`)

Sub-tabs **Dashboard**, **Sales**, **Products**, **Import Products**, **Emails**. Importing opens **Import as...** with **Product**, **Shared Canonical Product** and **Service (Bookable)**.

## Bookings (`/storykeep/bookings`)

Sub-tabs **Dashboard**, **Bookings**, **Services**, **Schedule**, **Emails**.

## Transcripts (`/storykeep/transcripts`)

Sub-tabs "Imported", "Library", "Upload", "Page recipes", "Recover transcripts" (with AssemblyAI), "Create Web Page" (when a recipe and a transcribed video with a moment exist). `?video=<resourceId>&moment=<momentId>` opens a transcript at a moment.

## YouTube (`/storykeep/youtube`)

Sub-tabs "Videos", "Imported", "Playlists", "Settings". Settings: "Auto-import new uploads", "Group for auto-imported videos (optional)", "Track live broadcasts".

## Account (`/storykeep/account`)

"My Account" (Display Name, Email), "Change Password", "Delete Account" ("Delete my account"; not for the main admin). Saving asks "Confirm your password". An account that must change its password sees "Password change required" until it does.

## Related

- [Roles and permissions](/reference/roles/)
- [Site settings](/reference/site-settings/)
- [Turn features on and connect services](/guides/site/features-and-services/)
