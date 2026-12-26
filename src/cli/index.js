#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline/promises'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TEMPLATE_DIR = path.resolve(__dirname, '../../template')

const DEFAULT_DEV_DEPS = {
  '@jinyia-ui/ui': '^0.6.2',
  '@jinyia-ui/vuepress-theme-jinyia': '^0.1.3',
  '@vuepress/bundler-vite': '^2.0.0-rc.33',
  vue: '^3.5.0',
  vuepress: '^2.0.0-rc.33',
}

function detectPackageManager() {
  const ua = process.env.npm_config_user_agent || ''
  if (ua.startsWith('pnpm/')) return 'pnpm'
  if (ua.startsWith('yarn/')) return 'yarn'
  if (ua.startsWith('bun/')) return 'bun'
  return 'npm'
}

function isIncludedInMinimal(relPath) {
  const normalized = relPath.split(path.sep).join('/')
  if (normalized === '_gitignore') return true
  if (normalized === 'docs/README.md') return true
  if (normalized === 'docs/guide/README.md') return true
  if (normalized === 'docs/zh/README.md') return true
  if (normalized === 'docs/zh/guide/README.md') return true
  if (normalized === 'docs/.vuepress/config.js') return true
  if (normalized.startsWith('docs/.vuepress/public/')) return true
  return false
}

function copyTemplate(src, dest, { force, minimal, base }, created, skipped) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name)
    const relPath = path.relative(base, srcPath)
    if (entry.isDirectory()) {
      if (minimal && !['docs', 'docs/.vuepress', 'docs/.vuepress/public', 'docs/guide', 'docs/zh', 'docs/zh/guide'].includes(relPath.split(path.sep).join('/'))) {
        continue
      }
      copyTemplate(srcPath, path.join(dest, entry.name), { force, minimal, base }, created, skipped)
      continue
    }
    if (minimal && !isIncludedInMinimal(relPath)) {
      continue
    }
    const outName = entry.name === '_gitignore' ? '.gitignore' : entry.name
    const destPath = path.join(dest, outName)
    if (fs.existsSync(destPath) && !force) {
      skipped.push(destPath)
      continue
    }
    fs.copyFileSync(srcPath, destPath)
    created.push(destPath)
  }
}

function customizeGeneratedFiles(targetDir, { title, minimal }) {
  const configPath = path.join(targetDir, 'docs/.vuepress/config.js')
  if (!fs.existsSync(configPath)) return

  if (minimal) {
    const minimalConfig = `import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  locales: {
    '/': { lang: 'en-US', title: ${JSON.stringify(title)}, description: 'Documentation site built with VuePress 2 and JINYIA UI.' },
    '/zh/': { lang: 'zh-CN', title: ${JSON.stringify(title)}, description: '基于 VuePress 2 与 JINYIA UI 的文档站点。' },
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: ${JSON.stringify(title)},
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    locales: {
      '/': {
        selectLanguageName: 'English',
        selectLanguageShort: 'EN',
        navbar: [{ text: 'Guide', link: '/guide/' }],
        sidebar: { '/guide/': [{ text: 'Guide', children: [{ text: 'Getting Started', link: '/guide/' }] }] },
        tocTitle: 'On this page',
        filterPlaceholder: 'Filter docs...',
        footer: 'MIT · ${title.replace(/'/g, "\\'")}',
      },
      '/zh/': {
        selectLanguageName: '简体中文',
        selectLanguageShort: '中文',
        navbar: [{ text: '指南', link: '/zh/guide/' }],
        sidebar: { '/zh/guide/': [{ text: '指南', children: [{ text: '安装与上手', link: '/zh/guide/' }] }] },
        tocTitle: '本页目录',
        filterPlaceholder: '筛选文档...',
        footer: 'MIT · ${title.replace(/'/g, "\\'")}',
      },
    },
  }),
})
`
    fs.writeFileSync(configPath, minimalConfig, 'utf8')
    const homePath = path.join(targetDir, 'docs/README.md')
    if (fs.existsSync(homePath)) {
      let home = fs.readFileSync(homePath, 'utf8')
      home = home.replace(/^heroText:.*$/m, `heroText: ${JSON.stringify(title)}`)
      home = home.replace(/^heroAlt:.*$/m, `heroAlt: ${JSON.stringify(title)}`)
      home = home.replace(/  - text: 浏览组件\n    link: \/components\/\n    type: secondary\n/g, '')
      home = home.replace(/  - text: 主题配色\n    link: \/theme\/\n    type: secondary\n/g, '')
      fs.writeFileSync(homePath, home, 'utf8')
    }
    return
  }

  if (title !== 'JINYIA UI') {
    let config = fs.readFileSync(configPath, 'utf8')
    config = config.replace("title: 'JINYIA UI'", `title: ${JSON.stringify(title)}`)
    config = config.replace("brand: 'JINYIA UI'", `brand: ${JSON.stringify(title)}`)
    fs.writeFileSync(configPath, config, 'utf8')

    const homePath = path.join(targetDir, 'docs/README.md')
    if (fs.existsSync(homePath)) {
      let home = fs.readFileSync(homePath, 'utf8')
      home = home.replace(/^heroText:.*$/m, `heroText: ${JSON.stringify(title)}`)
      home = home.replace(/^heroAlt:.*$/m, `heroAlt: ${JSON.stringify(title)}`)
      fs.writeFileSync(homePath, home, 'utf8')
    }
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

async function main() {
  const args = process.argv.slice(2)
  const force = args.includes('--force')
  const yes = args.includes('--yes') || args.includes('-y')
  let minimal = args.includes('--minimal')
  const positional = args.filter((a) => !a.startsWith('-'))

  const sub = positional[0]
  if (sub === 'help' || args.includes('-h') || args.includes('--help')) {
    console.log('Usage: jinyia-docs init [dir] [--minimal] [--yes|-y] [--force]')
    return
  }

  let rawDir = sub === 'init' ? (positional[1] || '') : (positional[0] || '')
  let title = 'JINYIA UI'

  if (process.stdin.isTTY && !yes && !rawDir) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
    try {
      const dirAns = (await rl.question('Project directory (.): ')).trim()
      rawDir = dirAns || '.'
      const titleAns = (await rl.question('Site title (JINYIA UI): ')).trim()
      title = titleAns || 'JINYIA UI'
      if (!minimal) {
        const presetAns = (await rl.question('Template preset [full/minimal] (full): ')).trim().toLowerCase()
        minimal = presetAns === 'minimal' || presetAns === 'm'
      }
    } finally {
      rl.close()
    }
  }

  rawDir = rawDir || '.'
  const targetDir = path.resolve(process.cwd(), rawDir)

  fs.mkdirSync(targetDir, { recursive: true })
  const created = []
  const skipped = []
  copyTemplate(TEMPLATE_DIR, targetDir, { force, minimal, base: TEMPLATE_DIR }, created, skipped)
  customizeGeneratedFiles(targetDir, { title, minimal })
  mergePackageJson(targetDir)

  const pm = detectPackageManager()
  const installCmd = pm === 'yarn' ? 'yarn' : `${pm} install`
  const devCmd = pm === 'npm' ? 'npm run dev' : `${pm} dev`
  const rel = path.relative(process.cwd(), targetDir)

  console.log(`\nInitialized JINYIA Docs (${minimal ? 'minimal' : 'full'}) in ${targetDir}`)
  console.log(`  Created ${created.length} file(s)${skipped.length ? `, skipped ${skipped.length} existing` : ''}`)
  console.log('\nNext steps:')
  if (rel && rel !== '.') console.log(`  cd ${rel}`)
  console.log(`  ${installCmd}`)
  console.log(`  ${devCmd}\n`)
}

main()
