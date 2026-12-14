---
title: Connect Shopify and import products
description: How do I bring my Shopify products into my site?
type: how-to
reader: site owner
sources:
  [
    C-COMMERCE-01,
    C-COMMERCE-02,
    C-COMMERCE-03,
    C-COMMERCE-08,
    C-COMMERCE-12,
    C-TENANCY-10,
    C-TENANCY-11,
    C-STORYKEEP-15,
    "01 Contradictions row 3",
  ]
needs: [Shopify, all install modes]
checked: 2026-12-13, branch four
---

**For:** site owners who sell through Shopify.
**Needs:** a Shopify store, and an admin account in StoryKeep. The keys can be entered only by the main admin.

:::note[Needs: Shopify]

- **Service:** a Shopify store with a Headless sales channel.
- **Keys:** the Headless channel's private access token, and the API secret key that signs webhooks.
- **Who enters them:** the main admin. Other admins can change the admin slug, the API version and the webhooks tick box, but not the store domain, the token or the secret.
- **Switch:** **Store** in the **Capabilities** panel.
- **While Shopify is not connected:** Store stays off. The product grid shows nothing, the Shopify area of StoryKeep is closed, and the cart icon is not shown unless Bookings is on.
- **What leaves your site:** product searches go to Shopify's Storefront API. At checkout, the variant ids and quantities in the cart go to Shopify. Prices come from Shopify, not from the visitor's browser.
  :::

The steps for Shopify's own admin are inside StoryKeep, under **Set up Shopify**. This page does not repeat them, because Shopify's screens change.

## Enter the keys

1. As an admin, open StoryKeep and go to **Advanced** (`/storykeep/advanced`).
2. Under **API Integrations**, find **Shopify (Commerce)** and turn on **Set up Shopify**. The fields and the numbered setup steps appear.
3. Fill in:
   - **Shopify Store Domain**: your `*.myshopify.com` address. Any other domain is refused.
   - **Shopify Admin Slug**: a plain slug, as the setup steps describe.
   - **API Version**: in the form `YYYY-MM`. Use the same version in your Shopify webhooks.
   - **Headless channel, Private Access Token**: as the main admin.
   - **API Secret Key**: as the main admin.
4. Click **Save**. The page reloads.

## Set up the five webhooks by hand

Tract Stack does not create webhooks in Shopify for you. You add them in the Shopify admin.

1. In the Shopify section, read the webhook steps. They show your webhook address, which ends in `/api/v1/hooks/shopify?tenantId=` and your site's id. Copy the address exactly as shown.
2. In Shopify, add one webhook for each of these five topics, all pointing at that address, in JSON format:
   1. Order Payment (`orders/paid`)
   2. Product Update (`products/update`)
   3. Product Deletion (`products/delete`)
   4. Refund Create (`refunds/create`)
   5. Order Cancellation (`orders/cancelled`)
3. Back in StoryKeep, tick **Webhooks Manually Configured** and click **Save**.

Shopify counts as connected only when the token, the secret, the domain, the API version, the admin slug and this tick box are all set.

:::caution[Not yet]
Webhooks are not set up for you. If one of the five is missing, the events of that topic never reach your site. For example, without Refund Create, a refund in Shopify does not change the sale or cancel a booking.
:::

## Switch Store on

1. On the same **Advanced** page, find the **Capabilities** panel.
2. Turn on **Enable** for **Store** ("Sell products from your Shopify store: the product grid, the cart and checkout.").
3. If Shopify is not fully connected, the switch is refused and the missing parts are listed.

:::caution[Not yet]
While Store is off, Shopify's webhooks are answered and thrown away. An order paid in that time is never recorded as a sale, and does not confirm a booking.
:::

## Import products

1. Go to the Shopify area of StoryKeep (`/storykeep/shopify`). Admins and editors can use it.
2. On the first visit, **Shopify Setup** asks you to click **Continue**. This adds the product record type to your site.
3. Open the **Import Products** tab. Type in the search box ("Search products..."). The search matches product titles only, and shows 25 products per page.
4. Beside a product, click the plus button (**Create Resource**). The **Import as...** window opens.
5. Choose one:
   - **Product**: a thing visitors buy.
   - **Shared Canonical Product**: one fee line that several bookable services share at checkout.
   - **Service (Bookable)**: a service visitors book and pay for. This also creates the linked product. See [Take bookings](/guides/commerce/bookings/).
6. If the product has no `Mode` option, **Missing Smart Cart Architecture** appears. Click **Acknowledge & Import** to import it as ship-only, or **Cancel**. See [Offer local pickup](#offer-local-pickup).
7. Check the fields in the form and save.

On import, Tract Stack stores the product in your site's own database. It downloads the product's images from Shopify and stores WebP copies in several sizes.

### Offer local pickup

To let a buyer choose pickup, give the product a Shopify option named `Mode`, with the two values `Shipped` and `Pickup`. The cart then shows **Pick up at Store** when the cart holds both a service and a product that can be picked up.

## How products stay in step

- When you change a product in Shopify, the Product Update webhook updates its title, data and images on your site.
- When you delete a product in Shopify, it is marked `deleted` on your site.
- Every 48 hours, a background pass reads every imported product from Shopify. A product Shopify no longer returns is marked `unavailable`. It is hidden from visitors, with any service sold through it. It is not deleted.
- That pass holds back these marks when the token's channel shows no products at all, or when more than half of your products (and more than 2) vanish at once. This protects you from a wrong token or a misconfigured channel.
- A product's title comes from Shopify. You cannot change it in StoryKeep.
- Products you never imported are ignored.

The operator can change the 48-hour timing with the server settings `SHOPIFY_RECONCILE_INTERVAL_HOURS` and `SHOPIFY_RECONCILE_STARTUP_DELAY_MINUTES`. See [Server settings](/reference/server-settings/).

## What happens when Shopify fails

- Each webhook is checked against your API secret. A delivery that does not match is refused.
- Each delivery is stored once and processed in the background. A delivery is tried up to 5 times; the waits between tries are 1, 5, 30 and 120 minutes. A delivery whose body cannot be read fails at once.
- When a delivery fails for the last time, the admin gets the **Shopify Webhook Failed** email. This needs Resend connected. See [Handle orders, refunds and cancellations](/guides/commerce/orders-refunds-cancellations/).

## Check it worked

- **Store** stays on in the **Capabilities** panel.
- The **Products** tab of `/storykeep/shopify` lists the products you imported.

:::caution[Not yet]

- Product search matches titles only, not descriptions or tags.
- You cannot unlink a product that a service uses.
- The keys are stored in plain text in your site's settings file on the server. They are never shown back in StoryKeep.
  :::

## Related

- [Show products and take orders](/guides/commerce/products-and-cart/)
- [Turn features on and connect services](/guides/site/features-and-services/)
- [Site settings](/reference/site-settings/)
- [Limits](/reference/limits/)
- [Outside services and what happens when they fail](/how-it-works/outside-services/)
