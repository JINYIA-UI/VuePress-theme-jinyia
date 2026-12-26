<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vuepress/client'

defineOptions({ name: 'JinyiaComment' })

const props = defineProps({
  config: {
    type: Object,
    required: true,
  },
  lang: {
    type: String,
    default: 'en',
  },
})

const route = useRoute()
const hostRef = ref(null)
const mounted = ref(false)
const loadError = ref('')

let walineInstance = null
let themeObserver = null

const DEFAULT_WALINE_JS = 'https://unpkg.com/@waline/client@v3/dist/waline.js'
const DEFAULT_WALINE_CSS = 'https://unpkg.com/@waline/client@v3/dist/waline.css'

function ensureStylesheet(href, marker) {
  if (typeof document === 'undefined' || !href) return
  if (document.querySelector(`link[${marker}="1"]`)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  link.setAttribute(marker, '1')
  document.head.appendChild(link)
}

function getGiscusTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.getAttribute('data-theme') === 'night' ? 'dark_dimmed' : 'light'
}

function destroyWaline() {
  if (walineInstance && typeof walineInstance.destroy === 'function') {
    try {
      walineInstance.destroy()
    } catch {}
  }
  walineInstance = null
}

async function mountWaline() {
  const cfg = props.config
  if (!hostRef.value || !cfg?.serverURL) return
  loadError.value = ''
  const cssUrl = cfg.cssUrl || DEFAULT_WALINE_CSS
  const scriptUrl = cfg.scriptUrl || DEFAULT_WALINE_JS
  ensureStylesheet(cssUrl, 'data-jy-waline-css')

  try {
    const mod = await import(/* @vite-ignore */ scriptUrl)
    const init = mod?.init || mod?.default?.init
    if (typeof init !== 'function') {
      loadError.value = 'Waline client init() not found.'
      return
    }
    destroyWaline()
    hostRef.value.innerHTML = ''
    walineInstance = init({
      el: hostRef.value,
      serverURL: cfg.serverURL,
      path: route.path || '/',
      lang: cfg.lang || (props.lang === 'zh' ? 'zh-CN' : 'en'),
      dark: cfg.dark ?? 'html[data-theme="night"]',
      pageview: cfg.pageview ?? false,
      reaction: cfg.reaction ?? false,
    })
  } catch (err) {
    loadError.value = err?.message || 'Failed to load Waline comment client.'
  }
}

function mountGiscus() {
  const cfg = props.config
  if (!hostRef.value || !cfg?.repo || !cfg?.repoId || !cfg?.categoryId) return
  loadError.value = ''
  hostRef.value.innerHTML = ''
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.setAttribute('data-repo', cfg.repo)
  script.setAttribute('data-repo-id', cfg.repoId)
  script.setAttribute('data-category', cfg.category || 'Announcements')
  script.setAttribute('data-category-id', cfg.categoryId)
  script.setAttribute('data-mapping', cfg.mapping || 'pathname')
  script.setAttribute('data-strict', cfg.strict ?? '0')
  script.setAttribute('data-reactions-enabled', cfg.reactionsEnabled ?? '1')
  script.setAttribute('data-emit-metadata', '0')
  script.setAttribute('data-input-position', cfg.inputPosition || 'top')
  script.setAttribute('data-theme', cfg.theme || getGiscusTheme())
  script.setAttribute('data-lang', cfg.lang || (props.lang === 'zh' ? 'zh-CN' : 'en'))
  hostRef.value.appendChild(script)
}

function syncGiscusTheme() {
  if (props.config?.provider !== 'giscus' || !hostRef.value) return
  const iframe = hostRef.value.querySelector('iframe.giscus-frame')
  if (!iframe || !iframe.contentWindow) return
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { theme: props.config.theme || getGiscusTheme() } } },
    'https://giscus.app',
  )
}

function renderComment() {
  if (!mounted.value || !props.config) return
  if (props.config.provider === 'waline') {
    mountWaline()
  } else if (props.config.provider === 'giscus') {
    mountGiscus()
  }
}

watch(
  () => [route.path, props.lang],
  () => {
    if (!mounted.value || !props.config) return
    if (props.config.provider === 'waline' && walineInstance?.update) {
      walineInstance.update({
        path: route.path || '/',
        lang: props.config.lang || (props.lang === 'zh' ? 'zh-CN' : 'en'),
      })
    } else {
      renderComment()
    }
  },
)

onMounted(() => {
  mounted.value = true
  renderComment()
  if (typeof MutationObserver !== 'undefined') {
    themeObserver = new MutationObserver(syncGiscusTheme)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
  }
})

onBeforeUnmount(() => {
  destroyWaline()
  if (themeObserver) themeObserver.disconnect()
})
</script>

<template>
  <section class="jy-vp-comment" :aria-label="lang === 'zh' ? '评论区' : 'Comments'">
    <div ref="hostRef" class="jy-vp-comment__host"></div>
    <p v-if="loadError" class="jy-vp-comment__error">{{ loadError }}</p>
  </section>
</template>
