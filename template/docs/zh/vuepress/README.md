---
title: VuePress 主题
author: JINYIA UI
date: 2026-12-26
category: 主题
tags:
  - VuePress 2
  - Waline
  - Giscus
---

# VuePress 2 文档主题与后台页面

`@jinyia-ui/vuepress-theme-jinyia` 是基于 `@jinyia-ui/ui` 打造的即开即用 VuePress 2 **文档主题**，默认全局注册全部 64 个组件。同一套组件库也适用于**管理员后台管理页面**，可直接使用 `YAdminLayout` 搭配 `YStat`、图表组件（`YLineChart`、`YBarChart`、`YDonutChart`、`YGantt`）和 `YTable` 搭建控制台。

<YAlert tone="info" compact>开源于 <code>https://github.com/JINYIA-UI/ui</code>：<code>@jinyia-ui/ui</code> 源码与文档位于 <code>ui</code> 分支，<code>@jinyia-ui/vuepress-theme-jinyia</code> 主题维护在 <code>vuepress</code> 分支。</YAlert>

## 场景展示

<div class="jy-demo-grid">
<YCard title="文档主题" padding="md">
<YImage src="/preview-docs.png" alt="文档主题预览" width="100%" height="auto" fit="cover" previewable />
</YCard>
<YCard title="管理员后台管理页面" padding="md">
<YImage src="/preview-admin.png" alt="管理员后台预览" width="100%" height="auto" fit="cover" previewable />
</YCard>
</div>

## 安装与初始化

```bash
npm install vuepress@next @vuepress/bundler-vite@next vue @jinyia-ui/vuepress-theme-jinyia @jinyia-ui/ui
```

或使用脚手架一键生成中英双语文档项目：

```bash
npm create @jinyia-ui/docs my-docs
# 仅中文模板 + 预配置 Waline 评论 + 自动安装依赖
npm create @jinyia-ui/docs my-docs -- --lang zh --comment waline --waline-url https://comment.example.com --install
# 快速新增一篇文章页面
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs add guide/deploy
```

## 内置功能一览

| 功能 | 默认值 | 说明 |
| --- | --- | --- |
| 面包屑导航 | `true` | 文档顶部自动生成路径面包屑（基于 `YBreadcrumb`）。 |
| 页面信息栏 | `true` | 展示 `author`、`date`、`category`、`tags`、字数统计与预计阅读时间。 |
| 代码块一键复制 | `true` | 自动为 Markdown 所有代码块右上角添加复制按钮。 |
| 图片点击预览 | `true` | 原创灯箱，支持放大/缩小（`−` / `100%` / `+`）、下载（`↓`）与点击空白处关闭。 |
| 阅读进度条 | 默认开启 | 顶栏下方固定显示 `<YScrollbar mode="page" />`。 |
| 返回顶部 | 默认开启 | 页面右下角显示 `<YBackTop />`。 |
| 深色模式与多语言 | `true` | 顶栏内置深色切换与语言下拉（`/` 英文、`/zh/` 简体中文）。 |
| 前往 GitHub 编辑 | `true` | 文档底部自动生成对应 `.md` 文件的编辑链接。 |
| 评论服务 | `false` | 可选接入 **Waline** 或 **Giscus**，自动同步浅色/深色主题。 |

## 主题配置示例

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
    editLinkText: '前往 GitHub 编辑此页',
    // 可选开启评论服务（Waline 或 Giscus）
    comment: {
      provider: 'waline',
      serverURL: 'https://your-waline-server.example.com',
      pageview: true,
      reaction: true,
    },
  }),
})
```

## 评论配置（Waline / Giscus）

评论模块仅在浏览器端挂载（兼容 VuePress SSR），并自动跟随站点浅色/深色模式切换。

### Waline

```js
comment: {
  provider: 'waline',
  serverURL: 'https://your-waline-server.example.com',
  lang: 'zh-CN',
  dark: 'html[data-theme="night"]',
  pageview: false,
  reaction: false,
  // 如需自定义 CDN 地址，可按需配置：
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
  lang: 'zh-CN',
}
```

## 单页 Frontmatter 控制

可以在任意 Markdown 页面顶部按需关闭某项功能或补充元信息：

```yaml
---
breadcrumb: false
pageInfo: false
imagePreview: false
comment: false
editLink: false
author: Alex Chen
date: 2026-12-26
category: 指南
tags:
  - 发布
---
```
