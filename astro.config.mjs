import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";

const isProductionBuild = process.argv.includes("build");

// https://astro.build/config
export default defineConfig({
  site: "https://tractstack.org",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    starlight({
      title: "Tract Stack docs",
      description: "Docs for Tract Stack, the agentic web press.",
      logo: {
        light: "./src/assets/tractstack.svg",
        dark: "./src/assets/tractstack-dark.svg",
        replacesTitle: true,
      },
      // Social links in array format
      social: [
        {
          label: "GitHub",
          href: "https://github.com/AtRiskMedia/tractstack-docs",
          icon: "github",
        },
      ],
      customCss: ["./src/styles/custom.css", "./src/styles/tailwind.css"],
      head: [
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://tractstack.org/og.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:logo",
            content: "https://tractstack.org/oglogo.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:type",
            content: "website",
          },
        },
        {
          tag: "script",
          attrs: {
            src: `https://www.googletagmanager.com/gtag/js?id=G-ZCLW23EDJR`,
            async: true,
          },
        },
        {
          tag: "script",
          content: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-ZCLW23EDJR');
      `,
        },
      ],
      sidebar: [
        {
          label: "Start here",
          items: [
            { label: "Tract Stack docs", link: "/" },
            { slug: "start/what-is-tract-stack" },
            { slug: "start/choose-your-path" },
            { slug: "start/glossary" },
          ],
        },
        // The tutorials are marked `draft: true` until each is walked on a
        // running site. Starlight leaves draft pages out of production
        // builds, so the group is shown only outside `astro build`.
        ...(isProductionBuild
          ? []
          : [
              {
                label: "Tutorials",
                items: [
                  { slug: "tutorials/first-page" },
                  { slug: "tutorials/first-adaptive-page" },
                  { slug: "tutorials/video-to-page" },
                  { slug: "tutorials/install-dev-copy" },
                  { slug: "tutorials/first-code-hook" },
                ],
              },
            ]),
        {
          label: "Build pages",
          items: [
            { slug: "guides/pages/first-draft" },
            { slug: "guides/pages/bring-a-draft" },
            { slug: "guides/pages/create-a-page" },
            { slug: "guides/pages/add-and-arrange-panes" },
            { slug: "guides/pages/write-and-style" },
            { slug: "guides/pages/images" },
            { slug: "guides/pages/design-library" },
            { slug: "guides/pages/design-with-ai" },
            { slug: "guides/pages/search-and-share-details" },
            { slug: "guides/pages/menus" },
            { slug: "guides/pages/context-pages" },
            { slug: "guides/pages/lists-search-and-featured" },
            { slug: "guides/pages/people-news-events-questions" },
            { slug: "guides/extend/content-types" },
          ],
        },
        {
          label: "Talks and video",
          items: [
            { slug: "guides/video/connect-bunny-and-assemblyai" },
            { slug: "guides/video/upload-and-transcribe" },
            { slug: "guides/video/correct-and-mark-moments" },
            { slug: "guides/video/create-and-update-a-video-page" },
            { slug: "guides/video/page-recipes" },
            { slug: "guides/video/youtube-channel" },
          ],
        },
        {
          label: "Store and bookings",
          items: [
            { slug: "guides/commerce/connect-shopify" },
            { slug: "guides/commerce/products-and-cart" },
            { slug: "guides/commerce/bookings" },
            { slug: "guides/commerce/orders-refunds-cancellations" },
            { slug: "guides/commerce/email" },
          ],
        },
        {
          label: "Questions and answers",
          items: [
            { slug: "guides/adaptive/magic-paths" },
            { slug: "guides/adaptive/ask-a-question" },
            { slug: "guides/adaptive/show-or-hide-a-pane" },
            { slug: "guides/adaptive/buttons-and-actions" },
            { slug: "guides/adaptive/impressions" },
            { slug: "guides/adaptive/read-analytics" },
            { slug: "guides/adaptive/edit-your-epinet" },
            { slug: "guides/adaptive/campaigns" },
            { slug: "guides/adaptive/visitor-profiles-and-leads" },
          ],
        },
        {
          label: "Site settings",
          items: [
            { slug: "guides/site/brand-and-theme" },
            { slug: "guides/site/site-url-language-and-structured-data" },
            { slug: "guides/site/features-and-services" },
            { slug: "guides/site/plans-and-points" },
            { slug: "guides/site/staff-accounts" },
            { slug: "guides/site/redirect-domains" },
            { slug: "guides/site/google-analytics" },
          ],
        },
        {
          label: "Extend your site",
          collapsed: true,
          items: [
            { slug: "guides/extend/show-resources-with-a-hook" },
            { slug: "guides/extend/collection-routes" },
            { slug: "guides/extend/css-assets-header" },
            { slug: "guides/extend/rebuild-and-roll-back" },
            { slug: "guides/extend/work-with-an-ai-agent" },
            { slug: "guides/extend/read-content-over-the-api" },
            { slug: "agents" },
          ],
        },
        {
          label: "Run a server",
          collapsed: true,
          items: [
            { slug: "guides/operate/install-production" },
            { slug: "guides/operate/certificates-and-dns" },
            { slug: "guides/operate/multi-site-and-provisioning" },
            { slug: "guides/operate/upgrade" },
            { slug: "guides/operate/back-up-and-restore" },
            { slug: "guides/operate/monitor" },
            { slug: "guides/operate/troubleshoot" },
            { slug: "guides/operate/uninstall" },
            { slug: "guides/operate/sandbox" },
          ],
        },
        {
          label: "How it works",
          collapsed: true,
          items: [
            { slug: "how-it-works/panes" },
            { slug: "how-it-works/visitor-answers" },
            { slug: "how-it-works/identities" },
            { slug: "how-it-works/what-the-server-remembers" },
            { slug: "how-it-works/caches" },
            { slug: "how-it-works/styles" },
            { slug: "how-it-works/ai-content" },
            { slug: "how-it-works/measurement" },
            { slug: "how-it-works/outside-services" },
            { slug: "how-it-works/build-system" },
            { slug: "how-it-works/tenancy" },
            { slug: "how-it-works/testing-and-audit" },
          ],
        },
        {
          label: "Reference",
          collapsed: true,
          items: [
            { slug: "reference/install-modes" },
            { slug: "reference/commands" },
            { slug: "reference/server-settings" },
            { slug: "reference/site-settings" },
            { slug: "reference/files-and-folders" },
            { slug: "reference/routes" },
            { slug: "reference/http-api" },
            { slug: "reference/events" },
            { slug: "reference/beliefs-and-rules" },
            { slug: "reference/actions" },
            { slug: "reference/widgets" },
            { slug: "reference/code-hooks" },
            { slug: "reference/extend" },
            { slug: "reference/resources" },
            { slug: "reference/page-recipes" },
            { slug: "reference/email-templates" },
            { slug: "reference/cookies-and-storage" },
            { slug: "reference/database-tables" },
            { slug: "reference/suitcase" },
            { slug: "reference/roles" },
            { slug: "reference/storykeep-screens" },
            { slug: "reference/limits" },
            { slug: "reference/defaults" },
            { slug: "reference/licence" },
            { slug: "reference/release-notes" },
          ],
        },
      ],
    }),
  ],
});
