<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  usePageData,
  usePageFrontmatter,
  useRoute,
  useRouter,
  useSiteLocaleData,
  withBase,
} from 'vuepress/client'
import {
  YAppShell,
  YBackTop,
  YBreadcrumb,
  YButton,
  YDocsLayout,
  YLocaleSwitch,
  YScrollbar,
  YTag,
  pushToast,
} from '@jinyia-ui/ui'
import JinyiaComment from '../components/JinyiaComment.vue'

const pageData = usePageData()
const frontmatter = usePageFrontmatter()
const siteLocale = useSiteLocaleData()
const route = useRoute()
const router = useRouter()

const themeOptions = typeof __JINYIA_THEME_OPTIONS__ !== 'undefined' ? __JINYIA_THEME_OPTIONS__ : {}

const currentLocalePrefix = computed(() => {
  const locales = themeOptions.locales
  if (!locales || typeof locales !== 'object') return '/'
  const keys = Object.keys(locales).sort((a, b) => b.length - a.length)
  return keys.find((prefix) => route.path.startsWith(prefix)) || '/'
})

const activeThemeLocale = computed(() => {
  const locales = themeOptions.locales
  if (locales && typeof locales === 'object' && locales[currentLocalePrefix.value]) {
    return { ...themeOptions, ...locales[currentLocalePrefix.value] }
  }
  return themeOptions
})

const localeOptions = computed(() => {
  const locales = themeOptions.locales
  if (!locales || typeof locales !== 'object') return []
  return Object.entries(locales).map(([prefix, cfg]) => ({
    value: prefix,
    label: cfg.selectLanguageName || (prefix === '/zh/' ? '简体中文' : 'English'),
    short: cfg.selectLanguageShort || (prefix === '/zh/' ? '中文' : 'EN'),
  }))
})

function onLocaleChange(targetPrefix) {
  const from = currentLocalePrefix.value
  if (!targetPrefix || targetPrefix === from) return
  const rel = route.path.startsWith(from) ? route.path.slice(from.length) : route.path.replace(/^\//, '')
  const candidate = `${targetPrefix}${rel}`.replace(/\/{2,}/g, '/')
  const matched = router.getRoutes?.().some((r) => r.path === candidate || r.aliasOf?.path === candidate)
  router.push(matched ? candidate : targetPrefix)
}

const brand = computed(() => activeThemeLocale.value.brand || siteLocale.value?.title || 'JINYIA UI')
const logoUrl = computed(() => (themeOptions.logo ? withBase(themeOptions.logo) : ''))
const heroImageUrl = computed(() =>
  frontmatter.value.heroImage ? withBase(frontmatter.value.heroImage) : '',
)

const navItems = computed(() => {
  const list = Array.isArray(activeThemeLocale.value.navbar) ? activeThemeLocale.value.navbar : []
  return list.map((item) => {
    const to = item.link || item.to
    const isExternal = Boolean(to && /^https?:\/\//.test(to))
    return {
      label: item.text || item.label || '',
      to: isExternal ? undefined : to,
      href: isExternal ? to : undefined,
      active: !isExternal && to ? route.path === to || (to !== '/' && to !== '/zh/' && route.path.startsWith(to)) : false,
    }
  })
})

function resolveSidebarGroups(sidebarConfig, currentPath) {
  if (!sidebarConfig) return []
  let rawGroups = []
  if (Array.isArray(sidebarConfig)) {
    rawGroups = sidebarConfig
  } else if (typeof sidebarConfig === 'object') {
    const keys = Object.keys(sidebarConfig).sort((a, b) => b.length - a.length)
    const match = keys.find((prefix) => currentPath.startsWith(prefix))
    rawGroups = match ? sidebarConfig[match] : []
  }

  return rawGroups.map((group) => {
    if (typeof group === 'string') {
      return {
        items: [{ label: group, to: group, active: currentPath === group }],
      }
    }
    if (Array.isArray(group.children) || Array.isArray(group.items)) {
      const items = (group.children || group.items || []).map((child) => {
        if (typeof child === 'string') {
          return { label: child, to: child, active: currentPath === child }
        }
        const to = child.link || child.to
        const isExternal = Boolean(to && /^https?:\/\//.test(to))
        return {
          label: child.text || child.label || '',
          to: isExternal ? undefined : to,
          href: isExternal ? to : undefined,
          badge: child.badge,
          active: !isExternal && to ? currentPath === to : false,
        }
      })
      return {
        title: group.text || group.title || '',
        items,
      }
    }
    const to = group.link || group.to
    return {
      items: [{ label: group.text || group.label || '', to, active: currentPath === to }],
    }
  })
}

const sidebarGroups = computed(() => resolveSidebarGroups(activeThemeLocale.value.sidebar, route.path))

const flatSidebarItems = computed(() =>
  sidebarGroups.value.flatMap((group) => group.items.filter((item) => item.to)),
)

const currentIndex = computed(() =>
  flatSidebarItems.value.findIndex((item) => item.to === route.path),
)

const prevItem = computed(() => {
  if (!themeOptions.prevNext || currentIndex.value <= 0) return null
  return flatSidebarItems.value[currentIndex.value - 1]
})

const nextItem = computed(() => {
  if (!themeOptions.prevNext || currentIndex.value === -1) return null
  return flatSidebarItems.value[currentIndex.value + 1] || null
})

const scannedToc = ref([])
const mounted = ref(false)
const proseRef = ref(null)
const wordCount = ref(0)
const readingMinutes = ref(0)

/* Original image preview lightbox state */
const imgPreviewOpen = ref(false)
const imgPreviewSrc = ref('')
const imgPreviewAlt = ref('')
const imgPreviewScale = ref(1)

const isZh = computed(() => currentLocalePrefix.value === '/zh/')

const breadcrumbItems = computed(() => {
  if (themeOptions.breadcrumb === false || frontmatter.value.breadcrumb === false) return []
  const homeLabel = isZh.value ? '首页' : 'Home'
  const homeTo = isZh.value ? '/zh/' : '/'
  const items = [{ label: homeLabel, to: homeTo }]
  const parts = (route.path || '/').replace(/\.html$/, '').split('/').filter(Boolean)
  if (parts[0] === 'zh') parts.shift()
  const sectionMap = {
    guide: isZh.value ? '指南' : 'Guide',
    components: isZh.value ? '组件' : 'Components',
    theme: isZh.value ? '主题' : 'Theme',
    vuepress: isZh.value ? 'VuePress 主题' : 'VuePress',
  }
  if (parts.length > 1) {
    const sec = parts[0]
    items.push({
      label: sectionMap[sec] || sec,
      to: isZh.value && sec === 'guide' ? `/zh/${sec}/` : `/${sec}/`,
    })
  }
  const title = pageData.value?.title || frontmatter.value.title || sectionMap[parts[0]] || parts[parts.length - 1] || homeLabel
  if (title && title !== homeLabel) {
    items.push({ label: title })
  }
  return items.length > 1 ? items : []
})

const pageTags = computed(() => {
  const tags = frontmatter.value.tags || frontmatter.value.tag
  if (!tags) return []
  return Array.isArray(tags) ? tags : [String(tags)]
})

const displayDate = computed(() => {
  const raw = frontmatter.value.date
  if (!raw) return ''
  const str = typeof raw === 'string' ? raw : raw instanceof Date ? raw.toISOString() : String(raw)
  return /^\d{4}-\d{2}-\d{2}/.test(str) ? str.slice(0, 10) : str
})

const showPageMeta = computed(() => {
  if (themeOptions.pageInfo === false || frontmatter.value.pageInfo === false) return false
  return Boolean(
    frontmatter.value.author ||
    frontmatter.value.date ||
    frontmatter.value.category ||
    pageTags.value.length ||
    (mounted.value && wordCount.value > 0),
  )
})

const commentConfig = computed(() => {
  if (frontmatter.value.comment === false) return null
  const cfg = themeOptions.comment
  if (!cfg || typeof cfg !== 'object' || !cfg.provider) return null
  return cfg
})

function computeReadingStats() {
  if (typeof document === 'undefined' || !proseRef.value) return
  const text = (proseRef.value.textContent || '').replace(/\s+/g, ' ').trim()
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const words = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length
  const total = cjk + words
  wordCount.value = total
  readingMinutes.value = total > 0 ? Math.max(1, Math.ceil(cjk / 350 + words / 200)) : 0
}

function attachCodeCopyButtons() {
  if (typeof document === 'undefined' || themeOptions.copyCode === false || !proseRef.value) return
  const pres = proseRef.value.querySelectorAll('pre')
  const copyLabel = isZh.value ? '复制' : 'Copy'
  const copiedLabel = isZh.value ? '已复制' : 'Copied'
  for (const pre of pres) {
    if (pre.querySelector('.jy-vp-code-copy')) continue
    pre.classList.add('has-jy-copy')
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'jy-vp-code-copy'
    btn.textContent = copyLabel
    btn.addEventListener('click', async (ev) => {
      ev.stopPropagation()
      const codeEl = pre.querySelector('code')
      const content = codeEl ? codeEl.textContent || '' : pre.textContent || ''
      try {
        await navigator.clipboard.writeText(content)
        btn.textContent = copiedLabel
        btn.classList.add('is-copied')
        setTimeout(() => {
          btn.textContent = copyLabel
          btn.classList.remove('is-copied')
        }, 1600)
      } catch {
        pushToast({ title: isZh.value ? '复制失败' : 'Copy failed', tone: 'warning', duration: 1800 })
      }
    })
    pre.appendChild(btn)
  }
}

function onProseClick(e) {
  if (themeOptions.imagePreview === false || frontmatter.value.imagePreview === false) return
  const target = e.target
  if (!target || target.tagName !== 'IMG') return
  if (target.closest('.y-image')) return
  const src = target.getAttribute('src')
  if (!src) return
  imgPreviewSrc.value = src
  imgPreviewAlt.value = target.getAttribute('alt') || ''
  imgPreviewScale.value = 1
  imgPreviewOpen.value = true
}

function closeImgPreview() {
  imgPreviewOpen.value = false
  imgPreviewScale.value = 1
}

function zoomImg(delta) {
  imgPreviewScale.value = Math.min(4, Math.max(0.25, Math.round((imgPreviewScale.value + delta) * 100) / 100))
}

function onImgWheel(e) {
  if (!imgPreviewOpen.value) return
  zoomImg(e.deltaY < 0 ? 0.25 : -0.25)
}

function downloadPreviewImg() {
  if (typeof document === 'undefined' || !imgPreviewSrc.value) return
  const a = document.createElement('a')
  a.href = imgPreviewSrc.value
  const clean = imgPreviewSrc.value.split('?')[0].split('#')[0]
  a.download = clean.split('/').pop() || 'image.png'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

function onGlobalKey(e) {
  if (!imgPreviewOpen.value) return
  if (e.key === 'Escape') closeImgPreview()
  else if (e.key === '+' || e.key === '=') zoomImg(0.25)
  else if (e.key === '-') zoomImg(-0.25)
  else if (e.key === '0') imgPreviewScale.value = 1
}

function onBreadcrumbSelect(item) {
  if (item?.to) router.push(item.to)
}

function scanDomHeaders() {
  if (typeof document === 'undefined') return
  const nodes = Array.from(document.querySelectorAll('.jy-vp-prose h2[id], .jy-vp-prose h3[id]'))
  scannedToc.value = nodes.map((el) => ({
    id: el.id,
    text: (el.textContent || '').replace(/^#\s*/, '').trim(),
    level: el.tagName === 'H3' ? 3 : 2,
  }))
}

function enhanceDocPage() {
  nextTick(() => {
    scanDomHeaders()
    computeReadingStats()
    attachCodeCopyButtons()
  })
}

onMounted(() => {
  mounted.value = true
  enhanceDocPage()
  window.addEventListener('keydown', onGlobalKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKey)
})

watch(
  () => route.path,
  () => {
    scannedToc.value = []
    wordCount.value = 0
    readingMinutes.value = 0
    enhanceDocPage()
  },
)

const tocItems = computed(() => {
  if (!themeOptions.toc || frontmatter.value.toc === false) return []
  const headers = pageData.value?.headers || []
  if (headers.length > 0) {
    const out = []
    for (const h of headers) {
      out.push({ id: h.slug, text: h.title, level: h.level })
      if (Array.isArray(h.children)) {
        for (const child of h.children) {
          out.push({ id: child.slug, text: child.title, level: child.level })
        }
      }
    }
    return out
  }
  return scannedToc.value
})

const isHome = computed(() => frontmatter.value.home === true)

const editUrl = computed(() => {
  if (activeThemeLocale.value.editLink === false || frontmatter.value.editLink === false) return ''
  const repo = (activeThemeLocale.value.docsRepo || themeOptions.repo || '').replace(/\/+$/, '')
  if (!repo || !/^https?:\/\/github\.com\//.test(repo)) return ''
  const branch = activeThemeLocale.value.docsBranch || themeOptions.docsBranch || 'main'
  const docsDir = (activeThemeLocale.value.docsDir ?? themeOptions.docsDir ?? 'docs').replace(/^\/+|\/+$/g, '')
  let rel = pageData.value?.filePathRelative || ''
  if (!rel) {
    const p = route.path || '/'
    if (p.endsWith('/')) rel = `${p.slice(1)}README.md`
    else rel = `${p.slice(1).replace(/\.html$/, '')}.md`
  }
  const fullPath = docsDir ? `${docsDir}/${rel.replace(/^\/+/, '')}` : rel.replace(/^\/+/, '')
  return `${repo}/edit/${branch}/${fullPath}`
})

function onNavigate(item) {
  if (item?.to) {
    router.push(item.to)
  }
}

function onActionClick(action) {
  const link = action?.link || '/'
  if (/^https?:\/\//.test(link)) {
    if (typeof window !== 'undefined') window.open(link, '_blank', 'noopener,noreferrer')
    return
  }
  router.push(link)
}

async function copyInstall(cmd, label = 'Copied') {
  if (!cmd || typeof navigator === 'undefined') return
  try {
    await navigator.clipboard.writeText(cmd)
    pushToast({ title: label, message: cmd.split('\n')[0], tone: 'success', duration: 2000 })
  } catch {
    pushToast({ title: 'Copy failed', tone: 'warning', duration: 2000 })
  }
}
</script>

<template>
  <YAppShell
    :brand="brand"
    :logo="logoUrl"
    :nav="navItems"
    :show-theme-toggle="themeOptions.darkMode !== false"
    :full-bleed-body="isHome"
    @navigate="onNavigate"
  >
    <template v-if="themeOptions.repo || localeOptions.length > 1" #actions>
      <a
        v-if="themeOptions.repo"
        :href="themeOptions.repo"
        target="_blank"
        rel="noopener noreferrer"
        class="jy-vp-repo"
      >
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
        <span>{{ themeOptions.repoLabel || 'GitHub' }}</span>
      </a>
      <YLocaleSwitch
        v-if="localeOptions.length > 1"
        :model-value="currentLocalePrefix"
        :locales="localeOptions"
        size="sm"
        @update:model-value="onLocaleChange"
      />
    </template>

    <YScrollbar mode="page" />

    <!-- Home Layout -->
    <div v-if="isHome" class="jy-vp-home">
      <section class="jy-vp-hero">
        <div class="jy-vp-hero__grid" :class="{ 'has-code': Boolean(frontmatter.heroCode) }">
          <div class="jy-vp-hero__left">
            <div v-if="heroImageUrl || frontmatter.heroBadge" class="jy-vp-hero__meta">
              <img
                v-if="heroImageUrl"
                :src="heroImageUrl"
                :alt="frontmatter.heroAlt || brand"
                class="jy-vp-hero__logo"
                width="28"
                height="28"
              />
              <span v-if="frontmatter.heroBadge" class="jy-vp-hero__version">
                {{ frontmatter.heroBadge }}
              </span>
            </div>

            <h1 class="jy-vp-hero__title">
              {{ frontmatter.heroText || brand }}
            </h1>
            <p v-if="frontmatter.tagline" class="jy-vp-hero__tagline">
              {{ frontmatter.tagline }}
            </p>

            <div class="jy-vp-hero__row">
              <div v-if="Array.isArray(frontmatter.actions) && frontmatter.actions.length" class="jy-vp-hero__actions">
                <YButton
                  v-for="action in frontmatter.actions"
                  :key="action.text"
                  :variant="action.type === 'secondary' ? 'outline' : 'ink'"
                  size="lg"
                  @click="onActionClick(action)"
                >
                  {{ action.text }}
                </YButton>
              </div>

              <button
                v-if="frontmatter.installCommand"
                type="button"
                class="jy-vp-install"
                @click="copyInstall(frontmatter.installCommand)"
              >
                <code>{{ frontmatter.installCommand }}</code>
                <span>Copy</span>
              </button>
            </div>
          </div>

          <div v-if="frontmatter.heroCode" class="jy-vp-hero__code">
            <div class="jy-vp-hero__code-head">
              <span>{{ frontmatter.heroCodeTitle || 'main.js' }}</span>
              <button
                type="button"
                class="jy-vp-hero__code-copy"
                @click="copyInstall(frontmatter.heroCode, 'Code copied')"
              >
                Copy
              </button>
            </div>
            <pre><code>{{ frontmatter.heroCode }}</code></pre>
          </div>
        </div>
      </section>

      <section
        v-if="Array.isArray(frontmatter.features) && frontmatter.features.length"
        class="jy-vp-features"
      >
        <div
          v-for="feat in frontmatter.features"
          :key="feat.title"
          class="jy-vp-feature"
        >
          <h2>{{ feat.title }}</h2>
          <p>{{ feat.details }}</p>
        </div>
      </section>

      <section class="jy-vp-home-content jy-vp-prose">
        <Content />
      </section>
    </div>

    <!-- Docs Layout -->
    <YDocsLayout
      v-else
      :sidebar="sidebarGroups"
      :toc="tocItems"
      :prev="prevItem"
      :next="nextItem"
      :toc-title="activeThemeLocale.tocTitle || 'On this page'"
      :filter-placeholder="activeThemeLocale.filterPlaceholder || 'Filter...'"
      filterable
      @navigate="onNavigate"
    >
      <div v-if="breadcrumbItems.length" class="jy-vp-breadcrumb">
        <YBreadcrumb :items="breadcrumbItems" @select="onBreadcrumbSelect" />
      </div>

      <div v-if="showPageMeta" class="jy-vp-meta">
        <span v-if="frontmatter.author">{{ frontmatter.author }}</span>
        <span v-if="displayDate">{{ displayDate }}</span>
        <span v-if="frontmatter.category">{{ frontmatter.category }}</span>
        <span v-if="mounted && wordCount > 0">
          {{ isZh ? `约 ${wordCount} 字` : `${wordCount} words` }}
        </span>
        <span v-if="mounted && readingMinutes > 0">
          {{ isZh ? `阅读约 ${readingMinutes} 分钟` : `${readingMinutes} min read` }}
        </span>
        <YTag v-for="tag in pageTags" :key="tag" size="sm" tone="info">{{ tag }}</YTag>
      </div>

      <div ref="proseRef" class="jy-vp-prose" @click="onProseClick">
        <Content />
      </div>

      <template v-if="editUrl || commentConfig" #footer>
        <div v-if="editUrl" class="jy-vp-edit-wrap">
          <a
            :href="editUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="jy-vp-edit-link"
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span>{{ activeThemeLocale.editLinkText || 'Edit this page on GitHub' }}</span>
          </a>
        </div>
        <JinyiaComment v-if="commentConfig" :config="commentConfig" :lang="isZh ? 'zh' : 'en'" />
      </template>
    </YDocsLayout>

    <YBackTop :label="currentLocalePrefix === '/zh/' ? '顶部' : 'Top'" />

    <Teleport v-if="mounted" to="body">
      <div
        v-if="imgPreviewOpen"
        class="jy-vp-img-lightbox"
        role="dialog"
        aria-modal="true"
        @click.self="closeImgPreview"
        @wheel.prevent="onImgWheel"
      >
        <button type="button" class="jy-vp-img-close" aria-label="Close preview" @click.stop="closeImgPreview">×</button>
        <div class="jy-vp-img-stage" @click.self="closeImgPreview">
          <img
            :src="imgPreviewSrc"
            :alt="imgPreviewAlt"
            :style="{ transform: `scale(${imgPreviewScale})` }"
            @click.stop
          />
        </div>
        <div class="jy-vp-img-toolbar" @click.stop>
          <button type="button" aria-label="Zoom out" :disabled="imgPreviewScale <= 0.25" @click="zoomImg(-0.25)">−</button>
          <button type="button" class="is-pct" aria-label="Reset zoom" @click="imgPreviewScale = 1">{{ Math.round(imgPreviewScale * 100) }}%</button>
          <button type="button" aria-label="Zoom in" :disabled="imgPreviewScale >= 4" @click="zoomImg(0.25)">+</button>
          <span class="is-sep" aria-hidden="true"></span>
          <button type="button" aria-label="Download image" @click="downloadPreviewImg">↓</button>
        </div>
      </div>
    </Teleport>

    <template v-if="activeThemeLocale.footer" #footer>
      <p class="jy-vp-footer">{{ activeThemeLocale.footer }}</p>
    </template>
  </YAppShell>
</template>
