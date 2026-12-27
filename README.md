<p align="center">
  <img src="https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/mark.png" alt="JINYIA UI" width="64" height="64" />
</p>

<h1 align="center">@jinyia-ui/vuepress-theme-jinyia</h1>

<p align="center">
  VuePress 2 documentation theme built with <code>@jinyia-ui/ui</code> (64 components registered globally in Markdown).<br />
  Also ready for admin dashboards and management pages when paired with <code>YAdminLayout</code> and built-in chart/table components.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jinyia-ui/vuepress-theme-jinyia"><img src="https://img.shields.io/npm/v/@jinyia-ui/vuepress-theme-jinyia?color=0052d9&label=npm" alt="npm version" /></a>
  <a href="https://github.com/JINYIA-UI/UI"><img src="https://img.shields.io/badge/ui-64%20components-0052d9" alt="64 components" /></a>
  <a href="https://github.com/JINYIA-UI/VuePress-theme-jinyia/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0f172a" alt="License MIT" /></a>
</p>

<p align="center">
  <a href="https://jinyiaui.com/#/">Component Showcase & Docs</a> ·
  <a href="https://jinyiaui.com/#/vuepress">Theme Guide</a> ·
  <a href="https://github.com/JINYIA-UI/UI">UI Repository</a> ·
  <a href="https://github.com/JINYIA-UI/VuePress-theme-jinyia">GitHub</a>
</p>

## Previews

| Documentation Theme | Admin Dashboard |
| --- | --- |
| ![Documentation theme preview](https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/preview-docs.png) | ![Admin dashboard preview](https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/preview-admin.png) |

## Quick Scaffold

Create a ready-to-publish docs site with `package.json`, logo assets, guides, and docs for all 64 components:

```bash
npm create @jinyia-ui/docs my-docs
# single-language Chinese starter with Waline comments + auto install
npm create @jinyia-ui/docs my-docs -- --lang zh --comment waline --waline-url https://comment.example.com --install
# bare starter (home + guide only)
npm create @jinyia-ui/docs my-docs -- --minimal
```

Inside an existing directory:

```bash
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs add guide/deploy --title "Deploy Guide"
```

### CLI Options

| Flag | Description |
| --- | --- |
| `--title <name>` | Set site title & brand name |
| `--lang <both\|en\|zh>` | Bilingual (default) or single-language template |
| `--comment <none\|waline\|giscus>` | Pre-configure Waline or Giscus comments |
| `--waline-url <url>` | Set Waline `serverURL` |
| `--repo <url>` | Set GitHub repository URL |
| `--minimal` | Generate minimal starter (home + guide only) |
| `--install` | Automatically run package manager install |
| `--yes, -y` / `--force` | Skip prompts / overwrite existing files |

Start the dev server or build static files to `docs/.vuepress/dist`:

```bash
cd my-docs
npm install
npm run dev
npm run build
```

## Manual Install

```bash
npm install -D vuepress@next @vuepress/bundler-vite@next vue @jinyia-ui/vuepress-theme-jinyia @jinyia-ui/ui
```

## Configuration

```js
// docs/.vuepress/config.js
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  title: 'JINYIA UI',
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: 'JINYIA UI',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/UI',
    breadcrumb: true,
    pageInfo: true,
    copyCode: true,
    imagePreview: true,
    editLink: true,
    editLinkText: 'Edit this page on GitHub',
    // Optional: Waline or Giscus comments
    comment: {
      provider: 'waline',
      serverURL: 'https://your-waline-server.example.com',
      pageview: true,
      reaction: true,
    },
    navbar: [
      { text: 'Guide', link: '/guide/' },
      { text: 'Components', link: '/components/' },
      { text: 'VuePress', link: '/vuepress/' },
      { text: 'Theme', link: '/theme/' },
    ],
    footer: 'MIT Licensed',
  }),
})
```

## Features

| Feature | Option | Default | Description |
| --- | --- | --- | --- |
| Breadcrumb | `breadcrumb` | `true` | Automatic path trail above Markdown content (`YBreadcrumb`) |
| Page Info | `pageInfo` | `true` | Author, date (`YYYY-MM-DD`), category, tags, word count, and reading time |
| Code Copy | `copyCode` | `true` | Copy button on the top-right corner of every fenced code block |
| Image Lightbox | `imagePreview` | `true` | Original viewer with zoom (`−`/`100%`/`+`), wheel zoom, download (`↓`), `Esc`, and click-outside close |
| Scroll Progress | — | Built-in | Fixed top page reading progress bar (`YScrollbar`) |
| Back to Top | — | Built-in | Floating bottom-right button (`YBackTop`) |
| Comments | `comment` | `false` | SSR-safe **Waline** or **Giscus** integration synced with dark mode |
| GitHub Edit Link | `editLink` | `true` | Links directly to the page's `.md` file on GitHub |
| Dark Mode & i18n | `darkMode` / `locales` | `true` | Light/dark toggle and dropdown locale switch (`YLocaleSwitch`) |

## Comments (Waline & Giscus)

### Waline

```js
comment: {
  provider: 'waline',
  serverURL: 'https://your-waline-server.example.com',
  lang: 'en', // or 'zh-CN'
  dark: 'html[data-theme="night"]',
  pageview: false,
  reaction: false,
}
```

### Giscus

```js
comment: {
  provider: 'giscus',
  repo: 'owner/repo',
  repoId: 'R_kgDO...',
  category: 'Announcements',
  categoryId: 'DIC_kwDO...',
  mapping: 'pathname',
  lang: 'en',
}
```

## Frontmatter Switches

Override features per page in YAML frontmatter:

```yaml
---
author: Alex Chen
date: 2026-12-26
category: Guide
tags:
  - VuePress 2
breadcrumb: true
pageInfo: true
imagePreview: true
comment: true
editLink: true
---
```

## Related Repository

- Live component showcase & tutorials: [https://jinyiaui.com/#/](https://jinyiaui.com/#/)
- Component library & showcase docs: [JINYIA-UI/UI](https://github.com/JINYIA-UI/UI)

## License

[MIT](https://github.com/JINYIA-UI/VuePress-theme-jinyia/blob/main/LICENSE) © 2026 JINYIA UI
