// Keystatic: the browser editor for posts. Start `pnpm dev`, then open http://localhost:4321/keystatic
// It reads and writes the same .mdx files in src/content/posts/ that the site is built from.
// Every front matter field from src/content.config.ts is listed here, so saving never drops one.
import { config, fields, collection } from "@keystatic/core";
import { block, repeating, wrapper } from "@keystatic/core/content-components";

export default config({
  storage: { kind: "local" },
  ui: {
    brand: { name: "Learning to develop systems" },
  },
  collections: {
    posts: collection({
      label: "Posts",
      path: "src/content/posts/*",
      slugField: "title",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "pubDatetime"],
      schema: {
        title: fields.slug({
          name: { label: "Title" },
          slug: {
            label: "URL slug",
            description: "Becomes the file name and the post's URL",
          },
        }),
        description: fields.text({
          label: "Description",
          description: "Shown under the title in post lists, and in search results",
          multiline: true,
        }),
        pubDatetime: fields.datetime({ label: "Published" }),
        modDatetime: fields.datetime({ label: "Last updated (optional)" }),
        series: fields.text({ label: "Series (optional)" }),
        seriesPart: fields.integer({ label: "Part number in the series (optional)" }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: props => props.value,
        }),
        featured: fields.checkbox({ label: "Featured on the home page" }),
        draft: fields.checkbox({ label: "Draft (not published)" }),

        // Theme fields that are rarely set: kept in the file, not shown in the editor
        author: fields.ignored(),
        ogImage: fields.ignored(),
        canonicalURL: fields.ignored(),
        hideEditPost: fields.ignored(),
        hideToc: fields.ignored(),
        timezone: fields.ignored(),

        content: fields.mdx({
          label: "Content",
          // Images live in public/images/posts/<slug>/. Keystatic only recognises images it finds
          // there: on save, it turns any other image into plain text (!\[...]\(...)).
          options: {
            image: {
              directory: "public/images/posts",
              publicPath: "/images/posts/",
            },
          },
          components: {
            // <Tabs> holds <Tab>s; see src/components/Tabs.astro
            Tabs: repeating({
              label: "Tabs",
              children: ["Tab"],
              schema: {},
            }),
            Tab: wrapper({
              label: "Tab",
              schema: {
                group: fields.text({
                  label: "Group",
                  description: "Same value for every tab in one <Tabs>",
                }),
                label: fields.text({ label: "Tab title" }),
                checked: fields.checkbox({ label: "Open by default" }),
              },
            }),
            // Standalone interactive HTML under public/embeds/; see src/components/InteractiveEmbed.astro
            InteractiveEmbed: block({
              label: "Interactive HTML",
              schema: {
                src: fields.text({
                  label: "HTML file path",
                  description: "Path under public/, e.g. /embeds/kafka-concepts-1-2-3.html",
                }),
                title: fields.text({
                  label: "Title",
                  description: "Shown in the bar above the embed and used for accessibility",
                }),
                height: fields.integer({
                  label: "Initial height (px)",
                  description: "Fallback height before auto-resize",
                  defaultValue: 680,
                }),
              },
            }),
          },
        }),
      },
    }),
  },
});
