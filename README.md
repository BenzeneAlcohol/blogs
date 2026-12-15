# Learning to develop systems (blog)

Built on [AstroPaper](https://github.com/satnaing/astro-paper) v7.2.1. The theme's original README follows below.

## Run it

Astro needs **Node 22.23.4 or newer**. The system Node here is 22.23.2, so a newer one lives in `~/.local/opt/node22`:

```bash
export PATH=~/.local/opt/node22/bin:$PATH ASTRO_TELEMETRY_DISABLED=1
corepack pnpm@10 dev                      # write mode: http://localhost:4321, reloads as you edit
                                          # editor (Keystatic): http://localhost:4321/keystatic
corepack pnpm@10 build                    # production build into dist/ (type check + search index)
corepack pnpm@10 preview --port 4321      # serve dist/ locally; stop with: npx astro preview stop
```

## Writing a post

New posts go in `src/content/posts/` as `.mdx`. See `stale-cache-after-update.mdx` for every feature in use:

| Feature | How |
| --- | --- |
| Series line above the title | front matter `series: "..."` and optional `seriesPart: 2` |
| Diagram | a ` ```mermaid ` code block (drawn in the browser, follows light/dark mode) |
| Callout box | `> [!WARNING] Title` (also NOTE, TIP, IMPORTANT, DANGER) |
| Code with a filename | ` ```java file="Shop.java" ` |
| Tabs | `<Tabs><Tab group="x" label="A" checked>...</Tab></Tabs>`, with no import needed (the post page provides them) |
| Interactive HTML | Put the `.html` file in `public/embeds/` and embed with `<InteractiveEmbed src="/embeds/file.html" title="..." height={680} />` (also in Keystatic's **+** menu) |

In `.mdx`, a bare `<` or `{` in prose is read as code: write "under 1%" rather than using the less-than sign. Don't put `import` lines in posts: Keystatic can't edit files that have them.

## Editing in the browser (Keystatic)

With `corepack pnpm@10 dev` running, open **http://localhost:4321/keystatic**. Posts are listed under *Posts*; the settings (title, slug, description, date, series, tags, featured, draft) are a form on the right, and the body is a rich-text editor. Tabs are a *Tabs* block in the **+** menu.

- It edits the same `.mdx` files in `src/content/posts/`, so you can switch between Keystatic and VS Code at any time.
- **The first save of a post reformats the whole file** (YAML quoting, `*` instead of `-` for lists, aligned tables, `\[!TIP]` in callouts). It's cosmetic: a test save of the stale-cache post gave a rendered page identical to the original.
- **Images** go in `public/images/posts/<slug>/` and are written as `![description](/images/posts/<slug>/name.png)`. Images added in the editor are saved there automatically. Keystatic doesn't recognise an image stored anywhere else: the next save turns it into plain text, `!\[...]\(...)`.
- Mermaid diagrams appear as code in the editor; check the drawn result on the real page.
- Keystatic only runs with `dev`. `build` leaves it out (see `isDevServer` in `astro.config.ts`), so the published site stays plain static files.
- Which fields the editor shows: `keystatic.config.ts`. New front matter fields need adding in both that file and `src/content.config.ts`.

If a dev or preview server was started in the background (for example by a script), stop it with `npx astro dev stop` or `npx astro preview stop`. One you started in your own terminal stops with Ctrl+C.

What's customised compared with the theme: `astro-paper.config.ts`, `astro.config.ts` (Mermaid, fonts, code colours), `src/content.config.ts` (series fields), `src/pages/posts/[...slug]/index.astro` (header with series, date, reading time and topics), `src/components/Tab(s).astro`, `src/custom/BodyEnd.astro` (Mermaid script, with the page's own colours), `src/styles/theme.css` (the colours, light and dark), `src/styles/paper.css` (what the pages share: labels, titles, reading text, lists of posts, tags), `src/styles/home.css` and `src/styles/post.css` (styles for just the home page or the posts), `src/layouts/Layout.astro` (fonts, and a class on `<html>` that turns on `home.css` or `post.css`), `src/components/` `Main`, `Breadcrumb`, `Pagination`, `Card` and `Tag` (class names for `paper.css`), `src/pages/` `archives`, `search`, `about`, `tags` and `404` (small layout changes), `src/utils/getReadingTime.ts`, `src/components/Header.astro` (smaller title on phones), `src/pages/index.astro` (home text and layout), `src/content/pages/about.md`, `keystatic.config.ts` (editor, and where images are stored), `src/content.config.ts` (dates accept text, for Keystatic).

---

# AstroPaper 📄

[![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/community/file/1356898632249991861)
![Typescript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![GitHub](https://img.shields.io/github/license/satnaing/astro-paper?color=%232F3741&style=for-the-badge)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-%23FE5196?logo=conventionalcommits&logoColor=white&style=for-the-badge)](https://conventionalcommits.org)
[![Commitizen friendly](https://img.shields.io/badge/commitizen-friendly-brightgreen.svg?style=for-the-badge)](http://commitizen.github.io/cz-cli/)

AstroPaper is a minimal, responsive, accessible and SEO-friendly Astro blog theme. This theme is designed and crafted based on [my personal blog](https://satnaing.dev/blog).

Read [the blog posts](https://astro-paper.pages.dev/posts/) or check [the README Documentation Section](#-documentation) for more info.

## 🔥 Features

- [x] type-safe markdown
- [x] super fast performance
- [x] accessible (Keyboard/VoiceOver)
- [x] responsive (mobile ~ desktops)
- [x] SEO-friendly
- [x] light & dark mode
- [x] static search ([Pagefind](https://pagefind.app/))
- [x] draft posts & pagination
- [x] sitemap & rss feed
- [x] MDX support
- [x] table of contents beside posts
- [x] followed best practices
- [x] highly customizable
- [x] dynamic OG image generation for blog posts ([Blog Post](https://astro-paper.pages.dev/posts/dynamic-og-image-generation-in-astropaper-blog-posts/))
- [x] i18n ready

_Note: I've tested screen-reader accessibility of AstroPaper using **VoiceOver** on Mac and **TalkBack** on Android. I couldn't test all other screen-readers out there. However, accessibility enhancements in AstroPaper should be working fine on others as well._

## ✅ Lighthouse Score

<p align="center">
  <a href="https://pagespeed.web.dev/report?url=https%3A%2F%2Fastro-paper.pages.dev%2F&form_factor=desktop">
    <img width="710" alt="AstroPaper Lighthouse Score" src="AstroPaper-lighthouse-score.svg">
  </a>
</p>

## 🚀 Project Structure

Inside of AstroPaper, you'll see the following folders and files:

```bash
/
├── public/
│   ├── pagefind/          # auto-generated on build
│   ├── favicon.svg
│   └── default-og.jpg
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   ├── content/
│   │   ├── pages/
│   │   │   └── about.md
│   │   └── posts/
│   │       └── some-blog-posts.md
│   ├── i18n/
│   ├── layouts/
│   ├── pages/
│   ├── scripts/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── config.ts
│   └── content.config.ts
├── astro-paper.config.ts  # user-defined configurations
└── astro.config.ts
```

All blog posts are stored in the `src/content/posts/` directory. You can organise posts into subdirectories — the subdirectory name becomes part of the post URL.

## 📖 Documentation

Documentation can be read in two formats\_ _markdown_ & _blog post_.

- Configuration - [markdown](src/content/posts/how-to-configure-astropaper-theme.md) | [blog post](https://astro-paper.pages.dev/posts/how-to-configure-astropaper-theme/)
- Add Posts - [markdown](src/content/posts/adding-new-post.md) | [blog post](https://astro-paper.pages.dev/posts/adding-new-posts-in-astropaper-theme/)
- Customize Color Schemes - [markdown](src/content/posts/customizing-astropaper-theme-color-schemes.md) | [blog post](https://astro-paper.pages.dev/posts/customizing-astropaper-theme-color-schemes/)
- Predefined Color Schemes - [markdown](src/content/posts/predefined-color-schemes.md) | [blog post](https://astro-paper.pages.dev/posts/predefined-color-schemes/)

## 💻 Tech Stack

**Main Framework** - [Astro](https://astro.build/)  
**Type Checking** - [TypeScript](https://www.typescriptlang.org/)  
**Styling** - [TailwindCSS](https://tailwindcss.com/)  
**UI/UX** - [Figma Design File](https://www.figma.com/community/file/1356898632249991861)  
**Static Search** - [Pagefind](https://pagefind.app/)  
**Icons** - [Tablers](https://tabler-icons.io/)  
**Code Formatting** - [Prettier](https://prettier.io/)  
**Deployment** - [Cloudflare Pages](https://pages.cloudflare.com/)  
**Linting** - [ESLint](https://eslint.org)  
**Dynamic OG images** - [Satori](https://github.com/vercel/satori) + [Sharp](https://sharp.pixelplumbing.com/) + [Astro Fonts](https://docs.astro.build/en/guides/fonts/)

## 👨🏻‍💻 Running Locally

You can start using this project locally by running the following command in your desired directory:

```bash
# pnpm
pnpm create astro@latest --template satnaing/astro-paper

# npm
npm create astro@latest -- --template satnaing/astro-paper

# yarn
yarn create astro --template satnaing/astro-paper

# bun
bun create astro@latest -- --template satnaing/astro-paper
```

Then start the project by running the following commands:

```bash
# install dependencies if you haven't done so in the previous step.
pnpm install

# start running the project
pnpm dev
```

## Google Site Verification (optional)

You can add your [Google Site Verification HTML tag](https://support.google.com/webmasters/answer/9008080#meta_tag_verification&zippy=%2Chtml-tag) by setting `site.googleVerification` in `astro-paper.config.ts`:

```ts file="astro-paper.config.ts"
export default defineAstroPaperConfig({
  site: {
    // ...
    googleVerification: "your-google-site-verification-value",
  },
  // ...
});
```

> See [this discussion](https://github.com/satnaing/astro-paper/discussions/334#discussioncomment-10139247) for adding AstroPaper to the Google Search Console.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command          | Action                                                                                                                           |
| :--------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install`   | Installs dependencies                                                                                                            |
| `pnpm dev`       | Starts local dev server at `localhost:4321`                                                                                      |
| `pnpm build`     | Type-checks, builds the site, runs Pagefind indexing, and copies the index to `public/pagefind/`                                 |
| `pnpm preview`   | Preview your build locally, before deploying                                                                                     |
| `pnpm sync`      | Generates TypeScript types for all Astro modules. [Learn more](https://docs.astro.build/en/reference/cli-reference/#astro-sync). |
| `pnpm astro ...` | Run CLI commands like `astro add`, `astro check`                                                                                 |

## ✨ Feedback & Suggestions

If you have any suggestions/feedback, you can contact me via [my email](mailto:satnaingdev+astropaper@gmail.com). Alternatively, feel free to open an issue if you find bugs or want to request new features.

## 📜 License

Licensed under the MIT License, Copyright © 2026

---

Made with 🤍 by [Sat Naing](https://satnaing.dev) 👨🏻‍💻 and [contributors](https://github.com/satnaing/astro-paper/graphs/contributors).
