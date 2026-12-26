import { onMounted } from 'vue'
import { defineClientConfig } from 'vuepress/client'
import JinyiaUI, { YToastHost, initAppearance } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import './styles/index.css'
import Layout from './layouts/Layout.vue'
import NotFound from './layouts/NotFound.vue'

function getThemeOptions() {
  if (typeof __JINYIA_THEME_OPTIONS__ !== 'undefined') {
    return __JINYIA_THEME_OPTIONS__
  }
  return {}
}

export default defineClientConfig({
  enhance({ app }) {
    const options = getThemeOptions()
    if (options.registerComponents !== false) {
      app.use(JinyiaUI)
    }
  },
  setup() {
    onMounted(() => {
      const options = getThemeOptions()
      initAppearance()

      if (options.accentColor) {
        const root = document.documentElement.style
        root.setProperty('--accent', options.accentColor)
        root.setProperty('--button-primary', options.accentColor)
        root.setProperty('--focus', options.accentColor)
      }
    })
  },
  layouts: {
    Layout,
    NotFound,
  },
  rootComponents: [YToastHost],
})
