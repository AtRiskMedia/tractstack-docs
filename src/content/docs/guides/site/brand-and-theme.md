---
title: Set brand, theme and logos
description: How do I make the site look like mine?
type: how-to
reader: site owner
sources:
  - C-STORYKEEP-14
  - C-TENANCY-09
  - C-TENANCY-12
  - C-RENDER-12
  - C-RENDER-15
  - C-WEBPRESS-01
  - C-WEBPRESS-13
  - C-EXTEND-19
  - fixes/03-A2 (For the docs: Site Language role)
  - TENANCY For the docs (field owners, themes, presets)
  - STORYKEEP For the docs (size limits, UI labels)
needs: none; all install modes
checked: 2026-12-26, branch storyinit (the parts 2.19.0 changed); the rest as before
---

**For:** site owners signed in to StoryKeep as an admin or an editor.
**Needs:** nothing outside Tract Stack. Works on every install mode.

All brand settings are on one screen: StoryKeep > **Branding** (`/storykeep/branding`). The screen is titled **Brand Configuration** and has six parts:

- **Site Configuration**
- **Brand Colors & Theme**
- **Fonts**
- **Brand Assets**
- **SEO & Open Graph**
- **Social Links**

This page covers colours, logos, the slogan, the footer and social links. The site address, the language and the share text are on [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/).

## Who may change what

Each field belongs to a role. The server checks every changed field against the role of the person saving.

| Fields                                                                                                                                                                                                 | Who may change them       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| **Theme**, colours, **Display Mode**, **Site Slogan**, **Footer Text**, **Site Language**, **Logo**, **Wordmark**, **Favicon**, **Open Graph Logo**, the **SEO & Open Graph** fields, **Social Links** | editor, admin, main admin |
| **Google Analytics Tag**, **Fonts**                                                                                                                                                                    | admin, main admin         |
| **Site URL**, **Admin Email**, **Admin Email Name**                                                                                                                                                    | main admin only           |

See [Roles and permissions](/reference/roles/) for the full list.

## Choose a theme and colours

1. Open StoryKeep > **Branding**.
2. In **Brand Colors & Theme**, pick a **Theme**: **Light**, **Light Bw**, **Light Bold**, **Dark**, **Dark Bw** or **Dark Bold** (stored as `light`, `light-bw`, `light-bold`, `dark`, `dark-bw`, `dark-bold`).
3. Pick a **Color Preset**: **Default**, **Monet**, **Dali**, **Hiphop**, **Grey** or **Custom**. A preset fills the eight colour pickers.
4. To set your own colours, change any of the eight pickers. The preset then reads **Custom**.
5. Read the **Accessibility Contrast Check** under the pickers (see below).
6. Click **Save Brand Config** in the bar that reads "You have unsaved brand configuration changes".

The theme is one stored value for the whole site. Visitors cannot switch between light and dark.

When you save, Tract Stack writes the eight colours into the site's stylesheet as the variables `--brand-1` to `--brand-8`. Every page uses them. The change applies at once, without a restart.

A new site starts with the theme **Light Bold** and the colours `10120d`, `fcfcfc`, `f58333`, `c8df8c`, `293f58`, `a7b1b7`, `393d34`, `e3e3e3`.

### Contrast warnings

The **Accessibility Contrast Check** compares five pairs of brand colours:

| Pair                | Minimum contrast |
| ------------------- | ---------------- |
| Color 1 and Color 2 | 7:1              |
| Color 1 and Color 8 | 7:1              |
| Color 5 and Color 2 | 4.5:1            |
| Color 5 and Color 6 | 4.5:1            |
| Color 5 and Color 8 | 4.5:1            |

A pair below its minimum shows "Insufficient contrast between Color X and Color Y". When every pair passes, it shows "All colors properly contrasted".

The check is a warning. It does not stop you saving. It does not check text inside a pane against that pane's own background.

## Choose fonts

**New in 2.19.0.** Under **Fonts**, choose one typeface for headings and one for reading. Admins can change them.

1. Choose one of ten pairs. Each is shown with your site's name.
2. To use others, open **Use other fonts**: choose a family for **Headings** and one for **Reading**, find an open font by name under **Find a font by name**, or upload a `woff2` file of 2 MB at most that you have the right to use.
3. Click **Save fonts**. Every page has them at once.

- **What the site has now** goes back to the fonts in your site's own `custom.css`, which is not changed by any of this.
- Every font is served from your own site. The search asks Fontsource, and the font you add is copied to your server.
- **Use other fonts** is not offered on a multi-site server.
- 30 added fonts at most. One that is in use cannot be removed.

## Add a logo, wordmark and favicon

1. In **Brand Assets**, upload a **Logo** and a **Wordmark**. Each takes SVG, PNG or JPG, up to 1 MB.
2. Upload a **Favicon**: ICO or SVG, up to 100 KB.
3. Upload an **Open Graph Logo**, up to 1 MB. Tract Stack resizes it to 512x512.
4. Pick a **Display Mode**: **Show Logo and Wordmark**, **Wordmark Only**, **Logo Only** or **Logo and Site Name, in Your Heading Font** (new in 2.19.0). A new site starts with the last: your site's name stands at the top until you have a wordmark. On its home page the name and the menu share one line.
5. Click **Save Brand Config**.

**Social card (new in 2.17.0).** Under **SEO & Open Graph**, **Social card** sets how the title card of a page with no share image is drawn: a **Background** colour, a **Text** colour, and **Draw the Open Graph logo on it**. The sample under the fields is the card as it will be drawn, logo and font included, and it changes as you change the fields, before you save. Every card of the site uses this design, whether it is made in a page's own **Page SEO** panel or by **Make missing cards** in **Content > Search & Share**. Changing the design does not redraw cards that are already stored.

When you replace an image, the old file is deleted after the save.

:::caution[Limit]
The page head always declares the favicon as `image/svg+xml`, even when you upload an ICO file. It cannot be changed in StoryKeep. See [Limits](/reference/limits/).
:::

## Set the slogan and footer

1. In **Site Configuration**, enter a **Site Slogan**. It takes up to 142 characters.
2. Enter **Footer Text**. It takes up to 142 characters.
3. Click **Save Brand Config**.

## Add social links

1. In **Social Links**, click **Add Social Link**.
2. Pick a platform from the list. You can type in **Search social platforms...** to narrow it.
3. Enter the address of your profile.
4. Repeat for each platform.
5. Click **Save Brand Config**.

The social links also feed the site's structured data, as described on [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/).

## Check it worked

- Open a public page of the site. It shows the logo, the wordmark or both, as set in **Display Mode**.
- The colours on the page match the pickers.
- The browser tab shows the favicon.
- If you leave **Branding** with unsaved changes, StoryKeep warns you first.

:::caution[Not yet]

- There is no light and dark switch for visitors. The theme is one value for the whole site.
  :::

## Related

- [Site settings](/reference/site-settings/) (reference)
- [Roles and permissions](/reference/roles/) (reference)
- [Limits](/reference/limits/) (reference)
- [How the stylesheet is built](/how-it-works/styles/) (explanation)
