---
title: Visitor profiles and leads
description: How do visitors sign up, and how do I get the list?
type: how-to
reader: site owner
sources:
  [
    C-SESSION-01,
    C-SESSION-03,
    C-SESSION-04,
    C-SESSION-06,
    C-SESSION-07,
    C-SESSION-08,
    C-SESSION-09,
    C-SESSION-14,
    C-ANALYTICS-08,
    C-ANALYTICS-16,
    C-ADAPT-06,
    C-ADAPT-11,
  ]
needs: admin role to view and download leads; Resend for codeword reset; all install modes
checked: 2026-12-13, branch four (tractstack-go 90b4531, astro-tractstack d21497e)
---

**For:** site owners who want visitors to leave a name and email, and who want that list.
**Needs:** to view or download the list, a StoryKeep sign-in as admin. Editors see the count only. For codeword reset, Resend must be connected in **Advanced > API Integrations** ([Turn features on and connect services](/guides/site/features-and-services/)). Works in every install mode.

A visitor who makes a profile becomes a lead. The lead is stored in your site's database.

## What the visitor does

### Open the profile page

The site header has a lightning-bolt link with the title **Configure your Session**. It opens `/storykeep/profile`, the visitor's profile page.

### Turn on Remember my preferences

The page has a switch, **Remember my preferences**.

- On: the two visitor cookies last a year instead of 24 hours.
- Off: the browser forgets the session and the profile copy it holds, and the page reloads.

The switch changes how long the cookies last. It does not stop or delete what the server stores. The site records visits, reading time, clicks and answers for every visitor, with the switch on or off.

### Make a profile

With the switch on, the profile form appears. The visitor fills in:

- **First name**;
- **Email address**;
- a contact preference under **Choose your level of consent:**: **Major Updates Only**, **All Updates**, **DMs open** or **None**;
- an optional short introduction;
- a codeword, which works as a password.

**Create Profile** saves the lead. A visitor can also make a profile at checkout when booking ([Take bookings](/guides/commerce/bookings/)).

### Sign back in

On another visit or another device, the visitor clicks **Unlock your profile** and enters their email and codeword.

### Reset a forgotten codeword

With Resend connected, the unlock form shows **Forgot your codeword?**. The visitor enters their email. The site sends a link. The link works once, for 60 minutes. The visitor sets a new codeword with **Save codeword** and is signed in.

The reset email is sent through Resend, so the visitor's email address goes to Resend. Without Resend, the link is not shown. If your site address is not set, no email is sent.

## View and download your leads

1. As an admin, open StoryKeep. The **Analytics** tab opens.
2. Find the **Total Leads** card. It counts every profile.
3. Click **View** for a list with first name, email and date.
4. Click **Download** for `leads.csv`.

The file has the columns `ID`, `First Name`, `Email` and `Created At`, newest first. A cell that starts with `=`, `+`, `-`, `@`, a tab or a carriage return gets a leading `'`, so a spreadsheet does not run it as a formula.

## Check it worked

1. Open your site in a private browser window.
2. Click the lightning-bolt link in the header. Turn on **Remember my preferences** and make a profile.
3. In StoryKeep, the **Total Leads** count has gone up by one, and **View** lists the new lead.

:::caution[Not yet]

- **The profile edit form does not save.** A visitor who changes their details and clicks save is only signed in again. Nothing changes on the server.
- No email check: an address is stored as typed, with no confirmation email and no welcome email.
- A codeword has no minimum length.
- You cannot edit, delete or search leads in StoryKeep. There is no way to remove one person's data.
- The contact preference is stored, but nothing uses it, and the CSV leaves it out. The CSV has no answers either.
- Making a profile or signing in turns **Remember my preferences** on, even if the visitor did not touch the switch.
- Signing in on a second device does not bring the answers given on the first.
- The **Known Leads** figures in analytics show few or none of your leads. Use **Total Leads**.
- Ten wrong codewords for one email within 15 minutes lock that email for everyone who tries it, until 15 minutes after the first wrong codeword. The count is kept in server memory and clears on a restart.
- The **Email Sign-up Widget** in the editor's **Add Elements** toolbar shows only placeholder text on the live site. It is not a sign-up form. A button with the **Concierge** `profile` target leads to a page that does not exist. Point visitors to the header link instead.
- See [Limits](/reference/limits/).
  :::

## Related

- [Cookies and browser storage](/reference/cookies-and-storage/) (reference)
- [Roles and permissions](/reference/roles/) (reference)
- [Email templates](/reference/email-templates/) (reference)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/) (explanation)
- [Read your analytics](/guides/adaptive/read-analytics/)
