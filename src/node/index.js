import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const DEFAULT_OPTIONS = {
  brand: '',
  logo: '',
  navbar: [],
  sidebar: {},
  repo: '',
  repoLabel: 'GitHub',
  docsRepo: '',
  docsBranch: 'ui',
  docsDir: 'docs',
  editLink: true,
  editLinkText: 'Edit this page on GitHub',
  footer: '',
  darkMode: true,
  toc: true,
  prevNext: true,
  breadcrumb: true,
  pageInfo: true,
  copyCode: true,
  imagePreview: true,
  comment: false,
  accentColor: '',
  accentColor: '',
  registerComponents: true,
  tocTitle: 'On this page',
  filterPlaceholder: 'Filter...',
  notFoundText: 'Page not found',
  backToHome: 'Back to home',
}

export function jinyiaTheme(options = {}) {
  const resolved = {
    ...DEFAULT_OPTIONS,
    ...options,
  }

  return {
    name: '@jinyia-ui/vuepress-theme-jinyia',
    clientConfigFile: path.resolve(__dirname, '../client/config.js'),
    define: {
      __JINYIA_THEME_OPTIONS__: resolved,
    },
  }
}

export default jinyiaTheme
