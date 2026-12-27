import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  locales: {
    '/': {
      lang: 'en-US',
      title: 'JINYIA UI',
      description: 'Jinyia UI — A Modern Vue 3 Component Library.',
    },
    '/zh/': {
      lang: 'zh-CN',
      title: 'JINYIA UI',
      description: 'Vue 3 组件库与 VuePress 2 主题，默认主色 #0052D9。',
    },
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: 'JINYIA UI',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    locales: {
      '/': {
        selectLanguageName: 'English',
        selectLanguageShort: 'EN',
        navbar: [
          { text: 'Guide', link: '/guide/' },
          { text: 'Components', link: '/components/' },
          { text: 'VuePress', link: '/vuepress/' },
          { text: 'Theme', link: '/theme/' },
        ],
        sidebar: {
          '/guide/': [
            {
              text: 'Guide',
              children: [
                { text: 'Getting Started', link: '/guide/' },
                { text: 'Components (64)', link: '/components/' },
                { text: 'Theme Tokens', link: '/theme/' },
              ],
            },
          ],
          '/components/': [
            {
              text: 'Overview',
              children: [{ text: 'All Components (64)', link: '/components/' }],
            },
            {
              text: 'Categories',
              children: [
                { text: 'Elements (8)', link: '/components/elements.html' },
                { text: 'Forms (17)', link: '/components/forms.html' },
                { text: 'Data Display (21)', link: '/components/data-display.html' },
                { text: 'Navigation (5)', link: '/components/navigation.html' },
                { text: 'Overlays (8)', link: '/components/overlays.html' },
                { text: 'Layouts (5)', link: '/components/layouts.html' },
              ],
            },
          ],
          '/theme/': [
            {
              text: 'Theme',
              children: [
                { text: 'Colors & Radius', link: '/theme/' },
                { text: 'VuePress Theme', link: '/vuepress/' },
                { text: 'Getting Started', link: '/guide/' },
                { text: 'All Components (64)', link: '/components/' },
              ],
            },
          ],
          '/vuepress/': [
            {
              text: 'VuePress Theme',
              children: [
                { text: 'Features & Comments', link: '/vuepress/' },
                { text: 'Getting Started', link: '/guide/' },
                { text: 'Colors & Radius', link: '/theme/' },
                { text: 'All Components (64)', link: '/components/' },
              ],
            },
          ],
        },
        tocTitle: 'On this page',
        filterPlaceholder: 'Filter docs...',
        notFoundText: 'Page not found',
        backToHome: 'Back to home',
        editLinkText: 'Edit this page on GitHub',
        footer: 'MIT · JINYIA UI',
      },
      '/zh/': {
        selectLanguageName: '简体中文',
        selectLanguageShort: '中文',
        navbar: [
          { text: '指南', link: '/zh/guide/' },
          { text: '组件', link: '/components/' },
          { text: 'VuePress 主题', link: '/zh/vuepress/' },
          { text: '主题', link: '/theme/' },
        ],
        sidebar: {
          '/zh/guide/': [
            {
              text: '指南',
              children: [
                { text: '安装与上手', link: '/zh/guide/' },
                { text: 'VuePress 主题', link: '/zh/vuepress/' },
                { text: '组件总览 (64)', link: '/components/' },
                { text: '主题与变量', link: '/theme/' },
              ],
            },
          ],
          '/zh/vuepress/': [
            {
              text: 'VuePress 主题',
              children: [
                { text: '功能与评论配置', link: '/zh/vuepress/' },
                { text: '安装与上手', link: '/zh/guide/' },
                { text: '主题与变量', link: '/theme/' },
              ],
            },
          ],
        },
        tocTitle: '本页目录',
        filterPlaceholder: '筛选文档...',
        notFoundText: '页面不存在',
        backToHome: '返回首页',
        editLinkText: '前往 GitHub 编辑此页',
        footer: 'MIT · JINYIA UI',
      },
    },
  }),
})
