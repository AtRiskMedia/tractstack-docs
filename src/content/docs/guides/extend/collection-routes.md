---
title: Create a family of pages from one content type
description: How do I get a page per record at /<route>/<slug>?
type: how-to
reader: developer
sources:
  [
    C-EXTEND-15,
    C-EXTEND-25,
    C-EXTEND-26,
    C-EXTEND-10,
    C-EXTEND-21,
    C-EXTEND-27,
    fix real-404,
  ]
needs: single-site install; admin or editor
checked: 2026-12-13, branch four
sidebar:
  badge: Single-site only
---

**For:** developers who want one page per record, such as `/events/spring-fair`.
**Needs:** a single-site install. A StoryKeep sign-in as admin or editor. A category whose name is the first part of the address ([Define your own content types](/guides/extend/content-types/)).

A collection route serves `/<route>/<slug>` for the records of the category named `<route>`. It is code in your site, not a page you build in the editor.

## Create the route

1. In StoryKeep, open **Extend**.
2. Under **Source**, in **Routes** ("Collection routes: pages at /route/slug."), enter the route name. Use the category's name, for example `events`.
3. Click **Create route**.

The name follows the same rule as a hook id: it starts with a letter, uses lowercase letters, digits and hyphens, and is 2 to 63 characters long. Platform names are refused.

Extend writes two files:

| File                               | What it is                                                                                                        |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `src/pages/<route>/[param1].astro` | the route file ("blade"). It loads the records and passes them to the view.                                       |
| `src/custom/pages/<Name>.astro`    | the view. Yours to edit. `<Name>` is the route name with each part capitalised: `sneaky-food` gives `SneakyFood`. |

The generated route file loads every record of the category `<route>`. It passes `route`, `slug` and `resources` to the view.

## Write the view

1. Open `src/custom/pages/<Name>.astro` from the **Source** tree.
2. Find the current record yourself:

   ```astro
   ---
   import Layout from "@/layouts/Layout.astro";
   import type { ResourceNode } from "@/types/compositorTypes";
   export interface Props {
     route: string;
     slug: string;
     resources: ResourceNode[];
   }
   const { slug, resources } = Astro.props;
   const record = resources.find(r => r.slug === slug);
   ---

   <Layout title={record ? record.title : "Not found"}>
     {
       record ? (
         <>
           <h1>{record.title}</h1>
           <p>{record.oneliner}</p>
         </>
       ) : (
         <p>Not found.</p>
       )
     }
   </Layout>
   ```

3. Wrap the view in `Layout` from `@/layouts/Layout.astro`. Its one required prop is `title`. Without `Layout`, the page has no header, no footer and no styles.
4. Click **Save**.

To load related categories too, edit the route file. Add the category names to its `CATEGORIES` list.

## Return a 404 for an unknown slug

The generated route file answers 404 only when the address has no slug at all. For any other slug it renders the view, even when no record matches, with status 200.

The view is a component, so it cannot set the status. Make the check in the route file, `src/pages/<route>/[param1].astro`. The generated file marks the place with the comment `// Optional: redirect or 404 when no resource matches`. Put this there:

```astro
---
if (!resources.some(r => r.slug === param1)) {
  return new Response(null, { status: 404, statusText: "Not Found" });
}
---
```

Since Tract Stack 4, the site's own pages answer an unknown address with status 404 and the not-found page (New in 4). Collection routes are separate files and do not get this. They decide their own answer.

## Make it go live

The route works only after a rebuild. See [Rebuild the site and roll back](/guides/extend/rebuild-and-roll-back/).

## Make records searchable

Records appear in site search only for categories listed in the server setting `COLLECTION_ROUTES`. It is a comma-separated list of category names. Creating a route does not add its category. The operator sets it by hand, and the server must restart. It applies to every site the server runs. See [Server settings](/reference/server-settings/).

Search results link to records through `getResourceUrl` in `src/custom/customHelpers.ts`. The starting version builds `/<category>/<slug>` and removes a leading `<category>-` from the slug. So a record with the slug `events-spring-fair` is linked as `/events/spring-fair`.

:::caution[Check your slugs]
The view example matches `r.slug === slug`. With prefixed slugs such as `events-spring-fair`, search links to `/events/spring-fair`, and the view finds no record. Either give records slugs without the category prefix, or change `getResourceUrl` or the view so the two agree.
:::

Search shows a placeholder image (`/static.jpg`) and no description for records until you define `getResourceImage` and `getResourceDescription` in `customHelpers.ts`.

## Remove a route

Extend refuses to delete a route while a menu link, a record's action or a pane's action points at `/<route>/`, or while a page uses that slug.

## Check it worked

- Open `/<route>/<a real slug>`. The view shows the record inside the site's header and footer.
- Open `/<route>/no-such-record`. With the check in place, the answer is a 404.

:::caution[Not yet]

- Route pages are not listed in `sitemap.xml` or `llms.txt`.
- An unknown slug is not a 404 unless the view makes it one.
- A route has one address part after the route name only: `/<route>/<slug>`.
- `COLLECTION_ROUTES` is not connected to Extend routes, and is set per server, not per site.

See [Limits](/reference/limits/).
:::

## Related

- [Extend](/reference/extend/)
- [Routes](/reference/routes/)
- [Server settings](/reference/server-settings/)
- [The build system](/how-it-works/build-system/)
