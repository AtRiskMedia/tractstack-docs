---
title: Visitor profiles, leads and your mailing list
description: How do people join my list, and how do I get it?
type: how-to
reader: site owner
sources: [astro-tractstack 2.19.0, tractstack-go for 2.19.0]
needs: admin role to view, change and download leads; Resend for emails; all install modes
checked: 2026-12-26, branch storyinit, from the code
---

**For:** site owners who want visitors to leave a name and email, and who want that list.
**Needs:** to view or download the list, a StoryKeep sign-in as admin. Editors see the count only. For any email to be sent, Resend must be connected in **Advanced > API Integrations** ([Turn features on and connect services](/guides/site/features-and-services/)).

Everyone who leaves an email is a lead, stored in your site's database. There is one list, whichever way they came to it.

## The ways to become a lead

| Way                                                        | What they give                                         | Preference stored      |
| ---------------------------------------------------------- | ------------------------------------------------------ | ---------------------- |
| The mailing list form                                      | First name and email                                   | **Major Updates Only** |
| A profile                                                  | First name, email, codeword, a preference, a short bio | The one they choose    |
| Checkout, when booking ([how](/guides/commerce/bookings/)) | Their details, to book                                 | **None**               |
| **Want a hand?** in a [sandbox](/guides/operate/sandbox/)  | First name and email                                   | **DMs open**           |

## Put the mailing list on a page

**New in 2.19.0.**

1. In the editor, click **Insert Pane here**, then **Ready-made Block**, and choose **Mailing list**.
2. Write a **Heading**, **A line under it** and the **Words on the button**.
3. Save the page.

- Someone who joins and is already a lead keeps the preference they chose, unless it was **None**.
- With Resend connected, a new subscriber gets one email that says they are on the list, with a **Leave the list** button. You can edit it: **Mailing List Welcome** in [Email templates](/reference/email-templates/).
- The block is not offered to a shop without Resend. A shop's checkout asks a known email for its codeword, and a subscriber could only get one by email.

Tract Stack does not send your newsletter. Download the list and use a service made for it.

## Leaving the list

The link in the welcome email opens a page that asks "Leave the mailing list?". **Leave the list** sets the preference to **None**. Opening the link alone changes nothing, because mail scanners open links.

## Being remembered, and introducing yourself

**Changed in 2.19.0.** These are two separate things.

The first time a visitor answers one of your questions, a bar at the foot of the page says "**Welcome.** May we remember you for your next visit?", with **Yes** and **No thanks**. It is shown once. **Yes** makes their two cookies last a year instead of a day, so their answers are there when they come back. It asks for no name.

The lightning-bolt link in the site header opens the visitor's page, `/storykeep/profile`, titled "You and this site". There they can:

- turn **Remember me in this browser** on or off;
- press **Forget me**, which clears this browser;
- introduce themselves with a profile, once remembering is on;
- sign in on another device with **Unlock your profile**, or reset a **codeword** by email when Resend is connected;
- change their name, bio and preference with **Update Profile**.

Making a profile, or signing in to one, turns remembering on. None of this deletes what your server has stored: see [What the server remembers](/how-it-works/what-the-server-remembers/).

## See and download your leads

1. As an admin, open **Analytics** and find the **Total Leads** card.
2. Click **View**. Filter by **Can be emailed**, **News** or **Asked for a hand**. Each row shows the preference and where the person joined.
3. To take someone off the list, click **Remove from list**. Their preference becomes **None**. If they later join by the form they are not put back, and their row says "(asked to rejoin)". They can still change it themselves when signed in.
4. Click **Download** for `leads.csv`: `ID`, `First Name`, `Email`, `Created At`, `Preference`, `Joined From`, newest first.

Before you write to anyone, leave out the rows whose `Preference` is `none`. A cell that starts with `=`, `+`, `-`, `@`, a tab or a carriage return gets a leading `'`, so a spreadsheet does not run it as a formula.

Each change to a preference is kept with its date and where it was made, in the table `lead_consents`.

## Check it worked

1. Open the page with the form in a private window, and join with an address of yours. You should see "You're on the list."
2. In StoryKeep, **Total Leads** has gone up by one, and **View** lists you.

:::caution[Not yet]

- No email confirms that an address belongs to the person who typed it.
- There is no search in the list of leads, and no way to delete a lead or edit one for them.
- A codeword has no minimum length.
- Signing in on a second device does not bring the answers given on the first.
- Ten wrong codewords for one email within 15 minutes lock that email for 15 minutes. The count clears when the server restarts.
- From one network address, five people can join in an hour; 100 for the whole site.
- See [Limits](/reference/limits/).
  :::

## Related

- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)
- [Cookies and browser storage](/reference/cookies-and-storage/)
- [Email templates](/reference/email-templates/)
- [Read your analytics](/guides/adaptive/read-analytics/)
