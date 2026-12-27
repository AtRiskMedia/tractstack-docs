---
title: Roles and permissions
description: Who can do what on a Tract Stack site.
type: reference
reader: site owner, operator
sources:
  [
    C-SESSION-11,
    C-STORYKEEP-01,
    C-STORYKEEP-15,
    C-STORYKEEP-16,
    C-TENANCY-11,
    C-TENANCY-12,
    C-EXTEND-17,
    C-EXTEND-27,
    C-ANALYTICS-16,
    C-ANALYTICS-17,
    C-COMMERCE-21,
    C-SESSION-03,
    C-COMMERCE-07,
    C-SESSION-12,
    fix A2,
  ]
needs: none
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

This page lists what each kind of person can do on a site.

A site has two staff roles, `admin` and `editor`. One admin is the **main admin** (the `is_main` flag): the account made when the site was installed. Visitors are either anonymous or signed in to a profile.

The server enforces these rules. Hiding a tab is not the only guard.

## StoryKeep areas

| Area                                                                             | Main admin | Admin | Editor                          | Visitor with a profile | Anonymous visitor                                                |
| -------------------------------------------------------------------------------- | ---------- | ----- | ------------------------------- | ---------------------- | ---------------------------------------------------------------- |
| **Analytics**, **Content**, **Branding**                                         | Yes        | Yes   | Yes                             | No                     | No                                                               |
| The start screen (`/storykeep/start`)                                            | Yes        | Yes   | Yes, once the site is set up    | No                     | No                                                               |
| Page editor (`/<slug>/edit`)                                                     | Yes        | Yes   | Yes                             | No                     | No                                                               |
| **Extend** (single-site installs only)                                           | Yes        | Yes   | Yes                             | No                     | No                                                               |
| **Advanced**                                                                     | Yes        | Yes   | No (redirected to `/storykeep`) | No                     | No                                                               |
| **Shopify**, **Bookings**, **Transcripts**, **YouTube** (when the feature is on) | Yes        | Yes   | Yes                             | No                     | No                                                               |
| **Account** (own account)                                                        | Yes        | Yes   | Yes                             | No                     | No                                                               |
| SysOp (`/sysop`)                                                                 | Yes        | Yes   | No                              | No                     | No                                                               |
| Profile page (`/storykeep/profile`)                                              |            |       |                                 | Yes                    | Yes (to create a profile or set **Remember me in this browser**) |

## Brand settings

Each key in `brand.json` has a lowest role that may change it.

| Lowest role | Keys                                                                                                                                                                                                                                                            |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Editor      | `THEME`, `BRAND_COLOURS`, `WORDMARK_MODE`, `SLOGAN`, `FOOTER`, `OGTITLE`, `OGAUTHOR`, `OGDESC`, `SOCIALS`, `LOGO`, `WORDMARK`, `FAVICON`, `OG`, `OGLOGO`, `KNOWN_RESOURCES`, `DESIGN_LIBRARY`, `SHOW_SHOPIFY_HELPER`, `SETUP_SKIPPED`, `HOME_SLUG`, `SITE_LANG` |
| Admin       | `TRACTSTACK_HOME_SLUG`, `GTAG`, `OPEN_DEMO`, `SCHEDULING`, and the fonts (`BRAND_FONTS`)                                                                                                                                                                        |
| Main admin  | `SITE_URL`, `ADMIN_EMAIL`, `ADMIN_EMAIL_NAME`                                                                                                                                                                                                                   |

`SITE_LANG` (**Site Language**) is new in Tract Stack 4.

## Keys for outside services

| Action                                                                                                                      | Main admin | Admin | Editor |
| --------------------------------------------------------------------------------------------------------------------------- | ---------- | ----- | ------ |
| Enter or change an API key or secret in **Advanced** > **API Integrations**                                                 | Yes        | No    | No     |
| Change `GOOGLE_CALENDAR_ID`, `SHOPIFY_API_VERSION`, `SHOPIFY_ADMIN_SLUG`, `USER_SETUP_WEBHOOKS`, `YOUTUBE_PRIVACY_ACCEPTED` | Yes        | Yes   | No     |
| Turn a feature on or off in **Capabilities**                                                                                | Yes        | Yes   | No     |
| Connect or disconnect Google, list or change Bunny library settings, renew YouTube notifications                            | Yes        | Yes   | No     |

Keys are never shown back. StoryKeep shows only whether each key is set.

## Staff accounts

| Action                                              | Main admin | Admin  | Editor |
| --------------------------------------------------- | ---------- | ------ | ------ |
| Create, edit or delete an editor                    | Yes        | Yes    | No     |
| Create, edit, delete or change the role of an admin | Yes        | No     | No     |
| Change or delete the main admin                     | No one     | No one | No one |
| Edit own name, email and password                   | Yes        | Yes    | Yes    |
| Delete own account                                  | No         | Yes    | Yes    |

## Content and code

| Action                                                             | Main admin | Admin | Editor |
| ------------------------------------------------------------------ | ---------- | ----- | ------ |
| Create, edit and delete pages, panes, menus, beliefs, resources    | Yes        | Yes   | Yes    |
| Define content types (resource categories)                         | Yes        | Yes   | Yes    |
| Write code, assets and `custom.css` in **Extend**; start a rebuild | Yes        | Yes   | Yes    |
| Edit and save email templates                                      | Yes        | Yes   | Yes    |
| Use AI design, AI rewrite and page recipes                         | Yes        | Yes   | Yes    |

## Analytics and leads

| Action                                              | Main admin | Admin | Editor |
| --------------------------------------------------- | ---------- | ----- | ------ |
| See the analytics dashboard                         | Yes        | Yes   | Yes    |
| See the **Total Leads** count                       | Yes        | Yes   | Yes    |
| **View** the lead list and **Download** `leads.csv` | Yes        | Yes   | No     |

With the server setting `EXPOSE_ANALYTICS=true`, the analytics routes answer without sign-in.

## Visitors

| Action                                      | Visitor with a profile                                                  | Anonymous visitor                                                                                    |
| ------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Read public pages, search, answer questions | Yes                                                                     | Yes                                                                                                  |
| Put products and services in the cart       | Yes                                                                     | Yes                                                                                                  |
| Complete checkout from the cart             | Yes                                                                     | Only by creating a profile (email, name, codeword) in the checkout. The checkout has no guest option |
| Save changes to own profile                 | No (the profile **Save** form signs in again; it does not save changes) | No                                                                                                   |

## Known limits

| Limit                                                                                                                                                 | Ledger                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| On single-site installs an editor can write code that runs on the server after a rebuild. Roles guard against mistakes, not against a hostile editor. | C-SESSION-11, C-EXTEND-17 |
| There are two roles only. There is no deactivate (delete only), no two-factor sign-in and no audit log.                                               | C-STORYKEEP-16            |
| Password reset by email needs Resend.                                                                                                                 | C-STORYKEEP-16            |
| A Google Analytics tag, once set, cannot be cleared from the form.                                                                                    | C-ANALYTICS-17            |

## Related

- [Manage staff accounts](/guides/site/staff-accounts/)
- [Site settings](/reference/site-settings/)
- [StoryKeep screens](/reference/storykeep-screens/)
