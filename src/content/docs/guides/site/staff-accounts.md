---
title: Manage staff accounts
description: How do I give someone access, and how much?
type: how-to
reader: site owner
sources:
  - C-SESSION-10
  - C-SESSION-11
  - C-SESSION-12
  - C-SESSION-13
  - C-SESSION-16
  - C-STORYKEEP-16
  - C-EXTEND-17
  - C-STORYKEEP-01
  - STORYKEEP For the docs (routes, UI labels, password minimum)
needs: an admin account; reset by email needs Resend and a Site URL. All install modes.
checked: 2026-12-13, branch four
---

**For:** admins who add and remove people, and anyone who manages their own account.
**Needs:** an admin account. Password reset by email needs Resend connected (see [Turn features on and connect services](/guides/site/features-and-services/)) and a **Site URL** (see [Set the site address, language and structured data](/guides/site/site-url-language-and-structured-data/)). Works on every install mode.

## The three levels

| Level      | Who it is                                                              | What it can do                                                                                                                 |
| ---------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Main admin | The account made when the site was installed. Its username is `admin`. | Everything. The only account that can create, change or delete admins, and enter service keys. Nobody can change or delete it. |
| Admin      | An account given the **Admin** role by the main admin                  | Everything in StoryKeep except the main admin's jobs. Can create, change and delete editor accounts.                           |
| Editor     | An account given the **Editor** role                                   | Builds and edits content, and the brand fields that belong to editors. Cannot open **Advanced**.                               |

See [Roles and permissions](/reference/roles/) for every screen and field.

:::caution[Limit]
On a single-site install, an editor can edit the site's code in **Extend**. That code runs on the server after a rebuild. Give the editor role only to people you trust with server code. Roles guard against mistakes, not against a hostile editor.
:::

## Add an account

1. As an admin, open StoryKeep > **Advanced** > **Site User Management**.
2. Under **Add Account**, enter a **Username**, an **Email** and a **Display Name**.
3. Choose a **Role**: **Editor**, or **Admin** (shown to the main admin only).
4. Enter a **Password** of at least 8 characters.
5. Leave **Require password change at first sign in** ticked. It is ticked by default.
6. Click **Create account**.
7. Give the person the username and password.

When that person signs in at `/storykeep/login`, a full-screen **Password change required** dialog opens. They enter **Current Password**, **New Password** and **Confirm New Password**, then click **Save new password**. Nothing else in StoryKeep works until they do. The dialog also has a **Logout** button.

## Change an account

1. In **Site User Management**, click **Edit** on the account's row.
2. Change the fields. A **New Password** must be at least 8 characters.
3. Click **Save**.

Admins can edit editor accounts. Only the main admin can edit admin accounts or change an account's role.

## Change your own details and password

1. Open StoryKeep > **Account** (`/storykeep/account`).
2. Under **My Account**, change **Display Name** or **Email**.
3. Under **Change Password**, enter **New Password** and **Confirm New Password**. Leave both blank to keep your current password.
4. Click **Save**. The **Confirm your password** dialog opens.
5. Enter your **Current Password** and click **Save changes**.

Changing your email or password signs out your other sessions. For the main admin, only a password change does this.

## Reset a forgotten password

1. On `/storykeep/login`, click **Forgot password?**.
2. Enter the account's **Email** and click **Send reset link**. The page gives the same answer whether or not the account exists.
3. Open the email and follow the link to `/storykeep/reset`. The link works for 60 minutes.
4. Enter a **New password** of at least 8 characters, and the same in **Confirm password**.
5. Click **Update password**.
6. Sign in with the new password. The reset does not sign you in.

:::caution[Limit]
Without Resend connected, or without a **Site URL** on a site with no registered domains, no reset email is sent, and the form gives no error. **Site User Management** shows "Password reset by email needs Resend." In that case an admin can set a new password for an editor with **Edit**, and the main admin can do the same for an admin. Nobody can change the main admin's password from another account.
:::

## Remove an account

1. In **Site User Management**, click **Delete** on the account's row.
2. Confirm. The prompt reads "Delete account "<username>"? This cannot be undone."

To remove your own account, open **Account** > **Delete Account** and click **Delete my account**. The main admin cannot delete itself.

## Check it worked

- The new account appears in **Site User Management** with its role.
- The new person sees **Password change required** at first sign-in.
- A removed account can no longer sign in.

:::caution[Not yet]

- There is no two-factor sign-in.
- There is no audit log of what staff did.
- An account cannot be paused or deactivated. It can only be deleted.
- There are two roles below the main admin, and no custom roles.
- The only password rule is a minimum of 8 characters.
- Every role can edit every email template.

:::

## Related

- [Roles and permissions](/reference/roles/) (reference)
- [Cookies and browser storage](/reference/cookies-and-storage/) (reference)
- [Limits](/reference/limits/) (reference)
