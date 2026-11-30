import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://example.com/", // TODO: your domain, once you host it
    title: "Production Failures, Measured",
    description:
      "Small Java experiments that break the way production systems break: connection pools, caches, rate limiters, queues. Run it, measure it, understand it.",
    author: "Your Name", // TODO
    profile: "https://example.com/about",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    // Once the blog lives in a public repo:
    // editPost: { enabled: true, url: "https://github.com/your-username/your-blog/edit/main/" },
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/your-username" }, // TODO
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
