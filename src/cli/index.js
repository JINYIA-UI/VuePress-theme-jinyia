#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline/promises'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TEMPLATE_DIR = path.resolve(__dirname, '../../template')
const PKG_PATH = path.resolve(__dirname, '../../package.json')

const DEFAULT_DEV_DEPS = {
  '@jinyia-ui/ui': '^0.6.3',
  '@jinyia-ui/vuepress-theme-jinyia': '^0.1.4',
  '@vuepress/bundler-vite': '^2.0.0-rc.33',
  vue: '^3.5.0',
  vuepress: '^2.0.0-rc.33',
}

function getCliVersion() {
  try {
    return JSON.parse(fs.readFileSync(PKG_PATH, 'utf8')).version || '0.0.0'
  } catch {
    return '0.0.0'
  }
}

function detectPackageManager() {
  const ua = process.env.npm_config_user_agent || ''
  if (ua.startsWith('pnpm/')) return 'pnpm'
  if (ua.startsWith('yarn/')) return 'yarn'
  if (ua.startsWith('bun/')) return 'bun'
  return 'npm'
}

function parseCliArgs(argv) {
  const flags = {
    force: false,
    yes: false,
    minimal: false,
    install: false,
    help: false,
    version: false,
    title: '',
    lang: '',
    comment: '',
    walineUrl: '',
    repo: '',
  }
  const positional = []

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--force') flags.force = true
    else if (arg === '--yes' || arg === '-y') flags.yes = true
    else if (arg === '--minimal') flags.minimal = true
    else if (arg === '--install') flags.install = true
    else if (arg === '--help' || arg === '-h') flags.help = true
    else if (arg === '--version' || arg === '-v') flags.version = true
    else if (arg.startsWith('--title=')) flags.title = arg.slice(8)
    else if (arg === '--title' && argv[i + 1]) flags.title = argv[++i]
    else if (arg.startsWith('--lang=')) flags.lang = arg.slice(7)
    else if (arg === '--lang' && argv[i + 1]) flags.lang = argv[++i]
    else if (arg.startsWith('--comment=')) flags.comment = arg.slice(10)
    else if (arg === '--comment' && argv[i + 1]) flags.comment = argv[++i]
    else if (arg.startsWith('--waline-url=')) flags.walineUrl = arg.slice(13)
    else if (arg === '--waline-url' && argv[i + 1]) flags.walineUrl = argv[++i]
    else if (arg.startsWith('--repo=')) flags.repo = arg.slice(7)
    else if (arg === '--repo' && argv[i + 1]) flags.repo = argv[++i]
    else if (!arg.startsWith('-')) positional.push(arg)
  }

  return { flags, positional }
}

function printHelp() {
  console.log(`Usage:
  jinyia-docs init [dir] [options]
  jinyia-docs add <page> [--title <name>] [--force]

Options:
  --title <name>        Site title (default: JINYIA UI)
  --lang <both|en|zh>   Language template mode (default: both)
  --comment <mode>      Comment provider: none | waline | giscus (default: none)
  --waline-url <url>    Waline serverURL when --comment waline
  --repo <url>          GitHub repository URL
  --minimal             Minimal starter (home + guide only)
  --install             Run package manager install automatically
  --yes, -y             Skip interactive prompts
  --force               Overwrite existing files
  -v, --version         Show CLI version
  -h, --help            Show help`)
}

function isIncludedFile(relPath, { minimal, lang }) {
  const norm = relPath.split(path.sep).join('/')
  if (norm === '_gitignore') return true
  if (lang === 'en' && norm.startsWith('docs/zh/')) return false
  if (minimal) {
    if (norm === 'docs/README.md') return true
    if (norm === 'docs/guide/README.md') return true
    if (norm === 'docs/zh/README.md') return lang !== 'en'
    if (norm === 'docs/zh/guide/README.md') return lang !== 'en'
    if (norm === 'docs/.vuepress/config.js') return true
    if (norm === 'docs/.vuepress/public/mark.png') return true
    if (norm === 'docs/.vuepress/public/favicon.png') return true
    return false
  }
  return true
}

function shouldSkipDir(relPath, { minimal, lang }) {
  const norm = relPath.split(path.sep).join('/')
  if (lang === 'en' && (norm === 'docs/zh' || norm.startsWith('docs/zh/'))) return true
  if (minimal) {
    const allowed = ['docs', 'docs/.vuepress', 'docs/.vuepress/public', 'docs/guide', 'docs/zh', 'docs/zh/guide']
    if (!allowed.includes(norm)) return true
  }
  return false
}

function copyTemplate(src, dest, opts, created, skipped) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name)
    const relPath = path.relative(opts.base, srcPath)
    if (entry.isDirectory()) {
      if (shouldSkipDir(relPath, opts)) continue
      copyTemplate(srcPath, path.join(dest, entry.name), opts, created, skipped)
      continue
    }
    if (!isIncludedFile(relPath, opts)) continue
    const outName = entry.name === '_gitignore' ? '.gitignore' : entry.name
    const destPath = path.join(dest, outName)
    if (fs.existsSync(destPath) && !opts.force) {
      skipped.push(destPath)
      continue
    }
    fs.copyFileSync(srcPath, destPath)
    created.push(destPath)
  }
}

function promoteZhToRoot(targetDir) {
  const zhDir = path.join(targetDir, 'docs/zh')
  if (!fs.existsSync(zhDir)) return
  const entries = fs.readdirSync(zhDir, { withFileTypes: true })
  for (const entry of entries) {
    const src = path.join(zhDir, entry.name)
    const dst = path.join(targetDir, 'docs', entry.name)
    fs.rmSync(dst, { recursive: true, force: true })
    fs.cpSync(src, dst, { recursive: true })
  }
  fs.rmSync(zhDir, { recursive: true, force: true })
}

function buildCommentSnippet(comment, walineUrl, lang) {
  if (comment === 'waline') {
    const url = walineUrl || 'https://your-waline-server.example.com'
    return `\n    comment: {\n      provider: 'waline',\n      serverURL: ${JSON.stringify(url)},\n      lang: ${JSON.stringify(lang === 'zh' ? 'zh-CN' : 'en')},\n      dark: 'html[data-theme="night"]',\n    },`
  }
  if (comment === 'giscus') {
    return `\n    comment: {\n      provider: 'giscus',\n      repo: 'owner/repo',\n      repoId: 'R_kgDO...',\n      category: 'Announcements',\n      categoryId: 'DIC_kwDO...',\n      mapping: 'pathname',\n      lang: ${JSON.stringify(lang === 'zh' ? 'zh-CN' : 'en')},\n    },`
  }
  return ''
}

function stripDeadMinimalActions(md) {
  return md
    .replace(/  - text: Components\n    link: \/components\/\n    type: secondary\n/g, '')
    .replace(/  - text: 浏览组件\n    link: \/components\/\n    type: secondary\n/g, '')
    .replace(/  - text: Theme\n    link: \/theme\/\n    type: secondary\n/g, '')
    .replace(/  - text: 主题配色\n    link: \/theme\/\n    type: secondary\n/g, '')
}

function writeSingleOrMinimalConfig(targetDir, { title, minimal, lang, comment, walineUrl, repo }) {
  const configPath = path.join(targetDir, 'docs/.vuepress/config.js')
  const commentBlock = buildCommentSnippet(comment, walineUrl, lang === 'zh' ? 'zh' : 'en')
  const safeRepo = repo || 'https://github.com/JINYIA-UI/UI'
  const safeTitle = JSON.stringify(title)
  const footerStr = JSON.stringify(`MIT · ${title}`)

  if (lang === 'en') {
    const nav = minimal
      ? `[{ text: 'Guide', link: '/guide/' }]`
      : `[\n      { text: 'Guide', link: '/guide/' },\n      { text: 'Components', link: '/components/' },\n      { text: 'VuePress', link: '/vuepress/' },\n      { text: 'Theme', link: '/theme/' },\n    ]`
    const sidebar = minimal
      ? `{ '/guide/': [{ text: 'Guide', children: [{ text: 'Getting Started', link: '/guide/' }] }] }`
      : `{
      '/guide/': [{ text: 'Guide', children: [{ text: 'Getting Started', link: '/guide/' }, { text: 'Components (64)', link: '/components/' }, { text: 'Theme Tokens', link: '/theme/' }] }],
      '/components/': [
        { text: 'Overview', children: [{ text: 'All Components (64)', link: '/components/' }] },
        { text: 'Categories', children: [
          { text: 'Elements (8)', link: '/components/elements.html' },
          { text: 'Forms (17)', link: '/components/forms.html' },
          { text: 'Data Display (21)', link: '/components/data-display.html' },
          { text: 'Navigation (5)', link: '/components/navigation.html' },
          { text: 'Overlays (8)', link: '/components/overlays.html' },
          { text: 'Layouts (5)', link: '/components/layouts.html' },
        ] },
      ],
      '/vuepress/': [{ text: 'VuePress Theme', children: [{ text: 'Features & Comments', link: '/vuepress/' }, { text: 'Getting Started', link: '/guide/' }] }],
      '/theme/': [{ text: 'Theme', children: [{ text: 'Colors & Radius', link: '/theme/' }, { text: 'Getting Started', link: '/guide/' }] }],
    }`
    const content = `import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  lang: 'en-US',
  title: ${safeTitle},
  description: 'Documentation site built with VuePress 2 and JINYIA UI.',
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: ${safeTitle},
    logo: '/mark.png',
    repo: ${JSON.stringify(safeRepo)},${commentBlock}
    navbar: ${nav},
    sidebar: ${sidebar},
    tocTitle: 'On this page',
    filterPlaceholder: 'Filter docs...',
    editLinkText: 'Edit this page on GitHub',
    footer: ${footerStr},
  }),
})
`
    fs.writeFileSync(configPath, content, 'utf8')
    return
  }

  if (lang === 'zh') {
    const nav = minimal
      ? `[{ text: '指南', link: '/guide/' }]`
      : `[\n      { text: '指南', link: '/guide/' },\n      { text: '组件', link: '/components/' },\n      { text: 'VuePress 主题', link: '/vuepress/' },\n      { text: '主题', link: '/theme/' },\n    ]`
    const sidebar = minimal
      ? `{ '/guide/': [{ text: '指南', children: [{ text: '安装与上手', link: '/guide/' }] }] }`
      : `{
      '/guide/': [{ text: '指南', children: [{ text: '安装与上手', link: '/guide/' }, { text: '组件总览 (64)', link: '/components/' }, { text: '主题与变量', link: '/theme/' }] }],
      '/components/': [
        { text: '总览', children: [{ text: '全部组件 (64)', link: '/components/' }] },
        { text: '分类', children: [
          { text: '基础组件 (8)', link: '/components/elements.html' },
          { text: '表单组件 (17)', link: '/components/forms.html' },
          { text: '数据展示 (21)', link: '/components/data-display.html' },
          { text: '导航组件 (5)', link: '/components/navigation.html' },
          { text: '弹窗与提示 (8)', link: '/components/overlays.html' },
          { text: '页面布局 (5)', link: '/components/layouts.html' },
        ] },
      ],
      '/vuepress/': [{ text: 'VuePress 主题', children: [{ text: '功能与评论配置', link: '/vuepress/' }, { text: '安装与上手', link: '/guide/' }] }],
      '/theme/': [{ text: '主题', children: [{ text: '颜色与圆角', link: '/theme/' }, { text: '安装与上手', link: '/guide/' }] }],
    }`
    const content = `import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  lang: 'zh-CN',
  title: ${safeTitle},
  description: '基于 VuePress 2 与 JINYIA UI 的文档站点。',
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: ${safeTitle},
    logo: '/mark.png',
    repo: ${JSON.stringify(safeRepo)},${commentBlock}
    navbar: ${nav},
    sidebar: ${sidebar},
    tocTitle: '本页目录',
    filterPlaceholder: '筛选文档...',
    notFoundText: '页面不存在',
    backToHome: '返回首页',
    editLinkText: '前往 GitHub 编辑此页',
    footer: ${footerStr},
  }),
})
`
    fs.writeFileSync(configPath, content, 'utf8')
    return
  }

  // Bilingual minimal
  const content = `import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  locales: {
    '/': { lang: 'en-US', title: ${safeTitle}, description: 'Documentation site built with VuePress 2 and JINYIA UI.' },
    '/zh/': { lang: 'zh-CN', title: ${safeTitle}, description: '基于 VuePress 2 与 JINYIA UI 的文档站点。' },
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: ${safeTitle},
    logo: '/mark.png',
    repo: ${JSON.stringify(safeRepo)},${commentBlock}
    locales: {
      '/': {
        selectLanguageName: 'English',
        selectLanguageShort: 'EN',
        navbar: [{ text: 'Guide', link: '/guide/' }],
        sidebar: { '/guide/': [{ text: 'Guide', children: [{ text: 'Getting Started', link: '/guide/' }] }] },
        tocTitle: 'On this page',
        filterPlaceholder: 'Filter docs...',
        footer: ${footerStr},
      },
      '/zh/': {
        selectLanguageName: '简体中文',
        selectLanguageShort: '中文',
        navbar: [{ text: '指南', link: '/zh/guide/' }],
        sidebar: { '/zh/guide/': [{ text: '指南', children: [{ text: '安装与上手', link: '/zh/guide/' }] }] },
        tocTitle: '本页目录',
        filterPlaceholder: '筛选文档...',
        footer: ${footerStr},
      },
    },
  }),
})
`
  fs.writeFileSync(configPath, content, 'utf8')
}

function customizeGeneratedFiles(targetDir, opts) {
  const { title, minimal, lang, comment, walineUrl, repo } = opts
  const configPath = path.join(targetDir, 'docs/.vuepress/config.js')
  if (!fs.existsSync(configPath)) return

  if (lang === 'zh') {
    promoteZhToRoot(targetDir)
  }

  if (minimal || lang !== 'both') {
    writeSingleOrMinimalConfig(targetDir, opts)
  } else {
    let config = fs.readFileSync(configPath, 'utf8')
    if (title !== 'JINYIA UI') {
      config = config.replaceAll("title: 'JINYIA UI'", `title: ${JSON.stringify(title)}`)
      config = config.replaceAll("brand: 'JINYIA UI'", `brand: ${JSON.stringify(title)}`)
      config = config.replaceAll("footer: 'MIT · JINYIA UI'", `footer: ${JSON.stringify(`MIT · ${title}`)}`)
    }
    if (repo) {
      config = config.replaceAll("repo: 'https://github.com/JINYIA-UI/ui'", `repo: ${JSON.stringify(repo)}`)
      config = config.replaceAll("repo: 'https://github.com/JINYIA-UI/UI'", `repo: ${JSON.stringify(repo)}`)
    }
    const commentBlock = buildCommentSnippet(comment, walineUrl, 'en')
    if (commentBlock) {
      config = config.replace("logo: '/mark.png',", `logo: '/mark.png',${commentBlock}`)
    }
    fs.writeFileSync(configPath, config, 'utf8')
  }

  for (const rel of ['docs/README.md', 'docs/zh/README.md']) {
    const homePath = path.join(targetDir, rel)
    if (!fs.existsSync(homePath)) continue
    let home = fs.readFileSync(homePath, 'utf8')
    if (title !== 'JINYIA UI') {
      home = home.replace(/^heroText:.*$/m, `heroText: ${JSON.stringify(title)}`)
      home = home.replace(/^heroAlt:.*$/m, `heroAlt: ${JSON.stringify(title)}`)
    }
    if (minimal) {
      home = stripDeadMinimalActions(home)
    }
    if (lang === 'zh' && rel === 'docs/README.md') {
      home = home.replaceAll('/zh/guide/', '/guide/').replaceAll('/zh/vuepress/', '/vuepress/')
    }
    fs.writeFileSync(homePath, home, 'utf8')
  }
}

function mergePackageJson(targetDir) {
  const pkgPath = path.join(targetDir, 'package.json')
  const folderName = path.basename(targetDir) || 'jinyia-docs'
  let pkg = {
    name: folderName.toLowerCase().replace(/[^a-z0-9._-]+/g, '-'),
    private: true,
    version: '0.1.0',
    type: 'module',
    scripts: {},
    devDependencies: {},
  }

  if (fs.existsSync(pkgPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
      pkg = {
        ...existing,
        type: 'module',
        scripts: { ...(existing.scripts || {}) },
        devDependencies: { ...(existing.devDependencies || {}) },
      }
    } catch {
      console.warn('Warning: existing package.json could not be parsed, overwriting.')
    }
  }

  pkg.scripts.dev = pkg.scripts.dev || 'vuepress dev docs --host 0.0.0.0'
  pkg.scripts.build = pkg.scripts.build || 'vuepress build docs'
  for (const [name, version] of Object.entries(DEFAULT_DEV_DEPS)) {
    if (!pkg.devDependencies[name] && !(pkg.dependencies && pkg.dependencies[name])) {
      pkg.devDependencies[name] = version
    }
  }

  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
}

function handleAddCommand(pageArg, flags) {
  if (!pageArg) {
    console.error('Error: please specify a page path, e.g. `jinyia-docs add guide/deploy`')
    process.exit(1)
  }
  const clean = pageArg.replace(/^\/+/, '').replace(/\.md$/, '')
  const outRel = clean.endsWith('/') ? `docs/${clean}README.md` : `docs/${clean}.md`
  const outPath = path.resolve(process.cwd(), outRel)
  if (fs.existsSync(outPath) && !flags.force) {
    console.error(`Error: ${outRel} already exists. Pass --force to overwrite.`)
    process.exit(1)
  }
  const name = path.basename(clean) || 'New Page'
  const pageTitle = flags.title || name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  const today = new Date().toISOString().slice(0, 10)
  const content = `---
title: ${JSON.stringify(pageTitle)}
date: ${today}
author: JINYIA UI
tags:
  - Docs
---

# ${pageTitle}

Write your content here. You can use any of the 64 globally registered \`@jinyia-ui/ui\` components directly in Markdown.
`
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, content, 'utf8')
  console.log(`Created ${outRel}`)
}

async function main() {
  const { flags, positional } = parseCliArgs(process.argv.slice(2))

  if (flags.version) {
    console.log(getCliVersion())
    return
  }

  const sub = positional[0]
  if (flags.help || sub === 'help') {
    printHelp()
    return
  }

  if (sub === 'add') {
    handleAddCommand(positional[1], flags)
    return
  }

  let rawDir = sub === 'init' ? (positional[1] || '') : (positional[0] || '')
  let title = flags.title || 'JINYIA UI'
  let minimal = flags.minimal
  let lang = ['both', 'en', 'zh'].includes(flags.lang) ? flags.lang : ''
  let comment = ['none', 'waline', 'giscus'].includes(flags.comment) ? flags.comment : ''
  let walineUrl = flags.walineUrl || ''
  let repo = flags.repo || ''

  if (process.stdin.isTTY && !flags.yes && !rawDir) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    try {
      const dirAns = (await rl.question('Project directory (.): ')).trim()
      rawDir = dirAns || '.'
      if (!flags.title) {
        const titleAns = (await rl.question('Site title (JINYIA UI): ')).trim()
        title = titleAns || 'JINYIA UI'
      }
      if (!minimal) {
        const presetAns = (await rl.question('Template preset [full/minimal] (full): ')).trim().toLowerCase()
        minimal = presetAns === 'minimal' || presetAns === 'm'
      }
      if (!lang) {
        const langAns = (await rl.question('Languages [both/en/zh] (both): ')).trim().toLowerCase()
        lang = ['en', 'zh', 'both'].includes(langAns) ? langAns : 'both'
      }
      if (!comment) {
        const cAns = (await rl.question('Comments [none/waline/giscus] (none): ')).trim().toLowerCase()
        comment = ['waline', 'giscus', 'none'].includes(cAns) ? cAns : 'none'
      }
      if (comment === 'waline' && !walineUrl) {
        walineUrl = (await rl.question('Waline serverURL (optional): ')).trim()
      }
    } finally {
      rl.close()
    }
  }

  rawDir = rawDir || '.'
  lang = lang || 'both'
  comment = comment || 'none'
  const targetDir = path.resolve(process.cwd(), rawDir)

  fs.mkdirSync(targetDir, { recursive: true })
  const created = []
  const skipped = []
  copyTemplate(TEMPLATE_DIR, targetDir, { force: flags.force, minimal, lang, base: TEMPLATE_DIR }, created, skipped)
  customizeGeneratedFiles(targetDir, { title, minimal, lang, comment, walineUrl, repo })
  mergePackageJson(targetDir)

  const pm = detectPackageManager()
  const installCmd = pm === 'yarn' ? 'yarn' : `${pm} install`
  const devCmd = pm === 'npm' ? 'npm run dev' : `${pm} dev`
  const rel = path.relative(process.cwd(), targetDir)

  console.log(`\nInitialized JINYIA Docs (${minimal ? 'minimal' : 'full'}, lang: ${lang}${comment !== 'none' ? `, comment: ${comment}` : ''}) in ${targetDir}`)
  console.log(`  Created ${created.length} file(s)${skipped.length ? `, skipped ${skipped.length} existing` : ''}`)

  if (flags.install) {
    console.log(`\nRunning ${installCmd}...`)
    const res = spawnSync(pm, pm === 'yarn' ? [] : ['install'], { cwd: targetDir, stdio: 'inherit' })
    if (res.status !== 0) {
      console.warn(`Warning: ${installCmd} exited with code ${res.status}`)
    }
  }

  console.log('\nNext steps:')
  if (rel && rel !== '.') console.log(`  cd ${rel}`)
  if (!flags.install) console.log(`  ${installCmd}`)
  console.log(`  ${devCmd}\n`)
}

main()
