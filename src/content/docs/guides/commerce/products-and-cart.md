---
title: Show products and take orders
description: How do visitors see my products, fill a cart and pay?
type: how-to
reader: site owner
sources:
  [
    C-COMMERCE-01,
    C-COMMERCE-04,
    C-COMMERCE-06,
    C-COMMERCE-07,
    C-COMMERCE-09,
    C-COMMERCE-11,
    C-EXTEND-06,
  ]
needs: [Shopify, Store switched on, all install modes]
checked: 2026-12-13, branch four
---

**For:** site owners who have imported Shopify products.
**Needs:** Store switched on, and at least one imported product. See [Connect Shopify and import products](/guides/commerce/connect-shopify/).

:::note[Needs: Shopify]

- **What leaves your site:** at checkout, the server makes a cart in Shopify with the variant ids and quantities. It adds the cart attributes `bookingId` and `leadId` itself, and drops any that the browser sent. The browser adds `Appointment Date`, `Appointment Time`, `Appointment Mode` and a `Services` line attribute when the cart holds a booking.
- **Payment:** the visitor pays on Shopify's own checkout page.
- **While Store is off:** the product grid shows nothing.
  :::

## Place the product grid

The product grid is a ready-made block (**Ready-made Block**; `codeHookTarget`) placed as a pane, a section of a page.

1. Open the page in the editor.
2. Add a section and choose **Ready-made Block**.
3. Pick `shopify-product-grid`. It is offered only while Store is on.
4. In the pane's settings, under **Options**, set any of these:

| Option    | What it does                                                             | Starts as |
| --------- | ------------------------------------------------------------------------ | --------- |
| `group`   | Shows only products whose `group` field has this value. Empty shows all. | empty     |
| `title`   | A heading above the grid.                                                | empty     |
| `bgColor` | The background colour.                                                   | `#f9f9f9` |

5. Save the page.

Each card shows the product image, vendor, price and currency. A card shows a percentage badge when Shopify has a higher compare-at price. A product with options (such as size) shows one choice list per option. Clicking the card adds the product to the cart.

The grid hides products that are sold as part of a service, and products Shopify has withdrawn or deleted.

:::caution[Not yet]
The grid does not mark out-of-stock variants. A visitor can add a variant that Shopify cannot sell.
:::

## The cart

- When Store or Bookings is on, every public page shows a cart icon in the header ("Open Cart").
- The cart is kept in the visitor's browser. It survives a reload. It does not follow the visitor to another browser or device. Nothing is stored on the server until checkout.
- The cart page is `/cart`. It lists the items with quantity controls. Free items show "No Charge".
- An item that is no longer offered shows **Not available**. Checkout is blocked until the visitor removes it.
- When the cart holds a service and a product that can be picked up, the cart shows **Pick up at Store**.
- `/cart/reset` empties the cart and releases any held appointment time.

If both Store and Bookings are off, `/cart` and `/cart/reset` send the visitor to `/storykeep`.

## Checkout

The visitor clicks **Proceed to Checkout** on `/cart`. A window opens with these steps:

1. **Sign in or create a profile.** The visitor signs in with email and codeword, or uses **Create a profile** (email, name and codeword). **Forgot your codeword?** appears only when Resend is connected.
2. **Select an Appointment.** Only when the cart holds a service. See [Take bookings](/guides/commerce/bookings/).
3. **Order Summary.**
4. **Complete Payment.** The visitor goes to Shopify's checkout page and pays there.

If the cart holds only free services, the last step is **Complete Booking** instead, and no payment is taken.

:::caution[Not yet]

- Every checkout in this window needs a visitor profile with a codeword, even for products only. There is no guest checkout.
- The **Order Summary** puts `$` in front of every amount, whatever the currency. The product grid and the cart show the right currency. Shopify charges the price and currency it holds at checkout.
  :::

## See your sales

When Shopify reports an order paid, the server records it as a sale. This needs the Order Payment webhook.

1. Go to `/storykeep/shopify`.
2. **Dashboard** shows "Sales Performance" and "Sales Mix": paid totals for the month, the year and all time, order counts, the average order, unique paying customers, and local-pickup, appointment, product-only and orphan orders. Sales in other currencies are listed apart.
3. **Sales** lists the orders. Each shows its status (`PAID`, `PARTIALLY_REFUNDED`, `REFUNDED`, `CANCELLED`), tags such as `local-pickup` and `orphan`, and any booking and customer.

The emails to the admin show Shopify's numeric order id, not the order name the buyer sees.

:::caution[Not yet]
There is no sales export.
:::

## Check it worked

1. Open the page with the grid as a visitor, in a private window.
2. Click a product. Open `/cart`. The product is listed.
3. Go through checkout to Shopify's page. A test order paid in Shopify appears in **Sales**.

## Related

- [Code hooks](/reference/code-hooks/)
- [Routes](/reference/routes/)
- [Cookies and browser storage](/reference/cookies-and-storage/)
- [Limits](/reference/limits/)
- [Handle orders, refunds and cancellations](/guides/commerce/orders-refunds-cancellations/)
- [Add and arrange panes](/guides/pages/add-and-arrange-panes/)
