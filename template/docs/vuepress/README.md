---
title: VuePress Theme
author: JINYIA UI
date: 2026-12-26
category: Theme
tags:
  - VuePress 2
  - Waline
  - Giscus
---

# VuePress 2 Docs Theme & Admin UI

`@jinyia-ui/vuepress-theme-jinyia` is a ready-to-use VuePress 2 **documentation theme** built with `@jinyia-ui/ui` (64 components globally registered for Markdown). The same component suite can also be used for **admin dashboards and management pages** by combining `YAdminLayout`, `YStat`, charts (`YLineChart`, `YBarChart`, `YDonutChart`, `YGantt`), and `YTable`.

<YAlert tone="info" compact>Open source in <code>https://github.com/JINYIA-UI/ui</code>: <code>@jinyia-ui/ui</code> source &amp; docs live on the <code>ui</code> branch, and <code>@jinyia-ui/vuepress-theme-jinyia</code> is maintained on the <code>vuepress</code> branch.</YAlert>

## Previews

<div class="jy-demo-grid">
<YCard title="Documentation Theme" padding="md">
<YImage src="/preview-docs.png" alt="Documentation theme preview" width="100%" height="auto" fit="cover" previewable />
</YCard>
<YCard title="Admin Dashboard" padding="md">
<YImage src="/preview-admin.png" alt="Admin dashboard preview" width="100%" height="auto" fit="cover" previewable />
</YCard>
</div>

## Installation

```bash
npm install vuepress@next @vuepress/bundler-vite@next vue @jinyia-ui/vuepress-theme-jinyia @jinyia-ui/ui
```

Or scaffold a complete bilingual site in one command:

```bash
npm create @jinyia-ui/docs my-docs
# single-language Chinese starter with Waline comments
npm create @jinyia-ui/docs my-docs -- --lang zh --comment waline --waline-url https://comment.example.com --install
# add a new markdown page inside an existing docs project
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs add guide/deploy
```

## Built-in Features

| Feature | Default | Description |
| --- | --- | --- |
| Breadcrumb | `true` | Automatic path trail above Markdown content using `YBreadcrumb`. |
| Page Info | `true` | Shows `author`, `date`, `category`, `tags`, word count, and reading time. |
| Code Copy | `true` | Adds a `Copy` button to the top-right corner of every fenced code block. |
| Image Preview | `true` | Click any Markdown image to zoom (`−` / `100%` / `+`), download (`↓`), or click outside to close. |
| Reading Progress | Always on | Fixed top progress bar (`<YScrollbar mode="page" />`). |
| Back to Top | Always on | Floating bottom-right button (`<YBackTop />`). |
| Dark Mode & i18n | `true` | Light/dark switch and language dropdown (`/` EN, `/zh/` ZH). |
| GitHub Edit Link | `true` | Links straight to the corresponding `.md` file on GitHub. |
| Comments | `false` | Optional **Waline** or **Giscus** integration below page content. |

## Theme Configuration

```js
// docs/.vuepress/config.js
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  theme: jinyiaTheme({
    brand: 'JINYIA UI',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    breadcrumb: true,
    pageInfo: true,
    copyCode: true,
    imagePreview: true,
    editLink: true,
    editLinkText: 'Edit this page on GitHub',
    // Enable Waline or Giscus comments (optional)
    comment: {
      provider: 'waline',
      serverURL: 'https://your-waline-server.example.com',
      pageview: true,
      reaction: true,
    },
  }),
})
```

## Comments (Waline & Giscus)

Comments are mounted cleanly on the client side only (SSR-safe) and automatically follow the theme's light/dark toggle (`data-theme="night"`).

### Waline

```js
comment: {
  provider: 'waline',
  serverURL: 'https://your-waline-server.example.com',
  lang: 'en', // or 'zh-CN'
  dark: 'html[data-theme="night"]',
  pageview: false,
  reaction: false,
  // Optional custom CDN URLs
  // scriptUrl: 'https://unpkg.com/@waline/client@v3/dist/waline.js',
  // cssUrl: 'https://unpkg.com/@waline/client@v3/dist/waline.css',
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

Disable individual features on any single page via YAML frontmatter:

```yaml
---
breadcrumb: false
pageInfo: false
imagePreview: false
comment: false
editLink: false
author: Alex Chen
date: 2026-12-26
category: Guide
tags:
  - Release
---
```
