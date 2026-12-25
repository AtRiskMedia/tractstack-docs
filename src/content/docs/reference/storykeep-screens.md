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
checked: 2026-12-13, branch four
---

This page lists every screen of StoryKeep, the back office of a Tract Stack site.

## Tabs

The tab bar is the same on every StoryKeep page. Each tab is a link to its own address.

| Tab                | Address                  | Who sees it                     | Shown when                             |
| ------------------ | ------------------------ | ------------------------------- | -------------------------------------- |
| **Analytics**      | `/storykeep`             | Admins and editors              | Always                                 |
| **Web Pages**      | `/storykeep/pages`       | Admins and editors              | Always                                 |
| **Manage Content** | `/storykeep/manage`      | Admins and editors              | Always                                 |
| **Branding**       | `/storykeep/branding`    | Admins and editors              | Always                                 |
| **Extend**         | `/storykeep/extend`      | Admins and editors              | The install is not a multi-site server |
| **Advanced**       | `/storykeep/advanced`    | Admins                          | Always                                 |
| **Shopify**        | `/storykeep/shopify`     | Admins and editors              | Store is on (`FEATURE_STORE`)          |
| **Bookings**       | `/storykeep/bookings`    | Admins and editors              | Bookings is on (`FEATURE_BOOKINGS`)    |
| **Transcripts**    | `/storykeep/transcripts` | Admins and editors              | Video is on (`FEATURE_VIDEO`)          |
| **YouTube**        | `/storykeep/youtube`     | Admins and editors              | YouTube is on (`FEATURE_YOUTUBE`)      |
| **Account**        | `/storykeep/account`     | Every signed-in admin or editor | Always                                 |

Until the site is set up, the bar holds only "Welcome to your StoryKeep".

## Other StoryKeep addresses

| Address                | What it is                                                |
| ---------------------- | --------------------------------------------------------- |
| `/storykeep/init`      | **Install Tract Stack** form (single-site installs)       |
| `/storykeep/login`     | Staff sign-in                                             |
| `/storykeep/logout`    | Sign out                                                  |
| `/storykeep/forgot`    | Ask for a password reset                                  |
| `/storykeep/reset`     | Set a new password from a reset link                      |
| `/storykeep/profile`   | A visitor's profile page, titled "Configure your Session" |
| `/create/edit`         | New page                                                  |
| `/context/create/edit` | New context page                                          |
| `/<slug>/edit`         | Edit a page                                               |
| `/context/<slug>/edit` | Edit a context page                                       |

## Setup checklist

Once the site is set up, a card above every tab shows "Setup Progress", "N of 14 complete" and "Next step:". **SKIP SETUP** hides it until the page is reloaded. The card goes away when all 14 steps are done.

| Step                            | Button                    |
| ------------------------------- | ------------------------- |
| 1. First page title             | **Get Crafting**          |
| 2. Home page content            | **Edit Home Page**        |
| 3. A menu exists                | **Create a Menu**         |
| 4. The menu is on the home page | **Add Menu to Home Page** |
| 5. Home page description        | **Describe Home Page**    |
| 6. Logo                         | **Upload Logo**           |
| 7. Wordmark                     | **Upload Wordmark**       |
| 8. Open Graph title             | **Add OG Title**          |
| 9. Open Graph author            | **Add OG Author**         |
| 10. Open Graph description      | **Add OG Description**    |
| 11. Open Graph image            | **Upload OG Image**       |
| 12. Open Graph logo             | **Upload OG Logo**        |
| 13. Favicon                     | **Upload Favicon**        |
| 14. Social links                | **Add Social Links**      |

## Analytics (`/storykeep`)

- Heading "Analytics Dashboard"; cards "Active Visitors", "Traffic Velocity", "Visitors (Last Full Hour)", "System Health", "Past 24 Hours", "Past 7 Days", "Past 28 Days", "Visitors", "Anonymous Visitors", "Known Leads", "Total Leads" (**View**, **Download** for admins).
- "Time Range:" **24 Hours**, **7 Days**, **28 Days**; "Activity Over Time"; "User Journey Analytics" with **All Traffic**, **Anonymous**, **Known Leads**, "View Individual User Journey", **Show Table View**, **Apply Filters**.
- Card **Site Build**: "Live (dev)", "Last rebuild:".
- Until the home page has a title, the charts are replaced by "Complete the setup wizard above to unlock Analytics."

## Web Pages (`/storykeep/pages`)

- One card for each page and context page, 16 per screen.
- "Showing visitors from:" **24 Hours**, **7 Days** (default), **28 Days**.
- "Search pages...", **Sort by Most Active**.
- On each card: **View**, **Edit**, "Home", "(Context Page)", "N visitors".

## Manage Content (`/storykeep/manage`)

Sub-tabs: **Summary**, **Story Fragments**, **Menus**, **Resources**, **Beliefs**, **Panes**, **Redirects**, **Search & Share** (new in 2.17.0), then one tab per resource category with its record count.

| Sub-tab                     | Labels                                                                                                                                                                                                                                                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Summary**                 | "Content Overview", "Total Content Items", "Quick Actions" (**+ New Story Fragment**, **+ New Context Page**), "System Health" ("Orphaned Content", "Cache Status")                                                                                                             |
| **Story Fragments** (pages) | **Create Story Fragment**, "Search story fragments...", columns Title, Slug, Status, Usage; 20 rows per screen                                                                                                                                                                  |
| **Menus**                   | Menu Title, Theme, Menu Links, **Add Link**, Link Name, Description, Link Action, Featured link, **Save Menu**, **Discard Changes**, "← Back to Menu List". `/storykeep/manage?create-menu` opens the create form                                                               |
| **Resources**               | "Resource Categories", **Bulk Import**, **New Category** ("Create Resource Category": Category Name, Fields, Type, Optional, "Reference Category?", Target Category, Min Value, Max Value)                                                                                      |
| **Beliefs**                 | Title, Slug, Scale Type, Custom Values, "Belief In Use - Limited Editing", "What are Beliefs?"                                                                                                                                                                                  |
| **Search & Share**          | Every page and context page: Page, Description, Social image, Topics; **Only rows with something missing**; **Edit** on a row; **Write missing descriptions**, then **Accept**, **Discard**, **Save accepted**; the site-wide description and image with **Change in Branding** |
| **Panes**                   | "Search panes...", **Show Unused Only (N)**, **Select All Unused**, **Delete (N)**; 6 previews per screen                                                                                                                                                                       |
| A category tab              | **Bulk Import**, **Create <Category>** (Title, Slug, One-liner, then the category's fields)                                                                                                                                                                                     |

## Branding (`/storykeep/branding`)

"Brand Configuration", saved with **Save Brand Config**.

| Section              | Fields                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Site Configuration   | Site URL, **Site Language** (new in Tract Stack 4), Site Slogan, Footer Text, Admin Email, Admin Email Name, Google Analytics Tag |
| Brand Colors & Theme | Theme, Color Preset                                                                                                               |
| Brand Assets         | Logo, Wordmark, Favicon, Open Graph Logo, Display Mode                                                                            |
| SEO & Open Graph     | Open Graph Title, Open Graph Author, Open Graph Description, Open Graph Image, "SEO Best Practices"                               |
| Social links         | One link per network                                                                                                              |

**Site Language** takes one language tag, such as `en`, `fr` or `pt-BR`. The note under it reads "The one language of the site's public pages, as a language tag: en, fr, pt-BR."

## Advanced (`/storykeep/advanced`)

Admins only. Saving reloads the page.

| Section                         | What it holds                                                                                                                                                                                                                                                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Database Configuration          | Turso or local SQLite. Read only                                                                                                                                                                                                                                                                        |
| Authentication Configuration    | Points to the **Account** tab                                                                                                                                                                                                                                                                           |
| Site User Management            | Account list, **Add Account** (Username, Email, Display Name, role, Password, **Require password change at first sign in**, **Create account**)                                                                                                                                                         |
| API Integrations > Capabilities | **Store**, **Bookings**, **Video**, **YouTube**, each with an **Enable** switch and the services it needs                                                                                                                                                                                               |
| Content Export                  | New in Tract Stack 4. **Download** gives `content-export.zip`: the site's content as JSON, without media, keys, accounts or visitor data. No import                                                                                                                                                     |
| API Integrations > services     | "Claude (designs and copy)", "AssemblyAI (transcription)", "Bunny Stream (Video)", "Shopify (Commerce)", "Resend (Transactional Email)", "Google (OAuth client)", "Google Calendar + Meet (Bookings)", "YouTube (Channel)". Each has a "Set up ..." switch with numbered steps for the vendor's console |

## Extend (`/storykeep/extend`)

Single-site installs only. Panels **Source** (Hooks, Routes, Files), **Assets**, **Edit custom.css**, **Build** (**Rebuild site**, **History**) and the guide "Extend with an AI agent". The guide has a base block, six building blocks, a block for content ("Creative pane HTML": the rules for HTML an agent writes to be pasted into a creative pane) and "Publish and verify". See [Extend](/reference/extend/).

## Shopify (`/storykeep/shopify`)

Sub-tabs **Dashboard**, **Sales**, **Products**, **Import Products**, **Emails**. Importing opens **Import as...** with **Product**, **Shared Canonical Product** and **Service (Bookable)**. First use runs **Shopify Setup**.

## Bookings (`/storykeep/bookings`)

Sub-tabs **Dashboard**, **Bookings**, **Services**, **Schedule**, **Emails**.

## Transcripts (`/storykeep/transcripts`)

Sub-tabs "Imported", "Library", "Upload", "Page recipes", "Recover transcripts" (with AssemblyAI), "Create Web Page" (when a recipe and a transcribed video with a moment exist). The first visit shows "Transcripts Setup". `?video=<resourceId>&moment=<momentId>` opens a transcript at a moment.

## YouTube (`/storykeep/youtube`)

Sub-tabs "Videos", "Imported", "Playlists", "Settings". Settings: "Auto-import new uploads", "Group for auto-imported videos (optional)", "Track live broadcasts".

## Account (`/storykeep/account`)

"My Account" (Display Name, Email), "Change Password", "Delete Account" ("Delete my account"; not for the main admin). Saving asks "Confirm your password". An account that must change its password sees "Password change required" until it does.

## Known faults

| Fault                                                                                                                         | Ledger         |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------- |
| "Cache Status: Healthy" on the Summary is fixed text. Nothing checks the cache.                                               | C-STORYKEEP-07 |
| Checklist steps link to `/hello/edit` even when the home page has another slug. The checks themselves use the real home page. | C-STORYKEEP-05 |
| **SKIP SETUP** is forgotten on reload.                                                                                        | C-STORYKEEP-05 |

## Related

- [Roles and permissions](/reference/roles/)
- [Site settings](/reference/site-settings/)
- [Turn features on and connect services](/guides/site/features-and-services/)
