---
home: true
heroImage: /mark.png
heroAlt: JINYIA UI
heroBadge: v0.6.2 · 64 Components
heroText: JINYIA UI
tagline: "Jinyia UI — A Modern Vue 3 Component Library."
installCommand: npm install @jinyia-ui/ui
heroCodeTitle: main.js
heroCode: |
  import { createApp } from 'vue'
  import JinyiaUI from '@jinyia-ui/ui'
  import '@jinyia-ui/ui/style.css'
  import App from './App.vue'

  createApp(App).use(JinyiaUI).mount('#app')
actions:
  - text: Get started
    link: /guide/
  - text: Components
    link: /components/
    type: secondary
features:
  - title: 64 Vue 3 Components
    details: Forms, transfer, cascader, calendar, segmented control, native line/bar/donut/radar/Gantt charts, watermark, scrollbar, and overlays.
  - title: CSS Variable Tokens
    details: Override spacing, radius, surface, and accent tokens directly in CSS with built-in dark mode.
  - title: VuePress 2 Theme
    details: Built-in logo, language dropdown, page scroll bar, GitHub links, sidebar filter, TOC spy, and Markdown demos.
---

<script setup>
import { ref } from 'vue'
import { pushToast } from '@jinyia-ui/ui'

const activeTab = ref('form')
const tabItems = [
  { value: 'form', label: 'Form' },
  { value: 'status', label: 'Status' },
]
const projectName = ref('jinyia-docs')
const enabled = ref(true)
const progress = ref(68)
const releaseDate = ref('2026-12-26')
const releaseTime = ref('14:30')
const accentColor = ref('#0052d9')
const sliderVal = ref(42)
const tags = ref(['Vue 3', 'VuePress'])
const selectedRows = ref([1])
const tableCols = [
  { key: 'name', label: 'Component', mono: true, sortable: true },
  { key: 'group', label: 'Group', sortable: true },
  { key: 'status', label: 'Status' },
]
const tableRows = [
  { id: 1, name: 'YDatePicker', group: 'Forms', status: 'Ready' },
  { id: 2, name: 'YTable', group: 'Data', status: 'Ready' },
  { id: 3, name: 'YContextMenu', group: 'Overlays', status: 'Ready' },
]
const selectedNode = ref('forms')
const treeNodes = [
  {
    id: 'docs',
    label: 'docs/',
    children: [
      { id: 'guide', label: 'guide/README.md' },
      { id: 'forms', label: 'components/forms.md', note: '15' },
    ],
  },
  { id: 'theme', label: 'theme/README.md' },
]
const slideIndex = ref(0)
const slides = [
  { badge: '01', title: '64 Components', description: 'Six categories built for Vue 3 apps and docs.' },
  { badge: '02', title: 'SSR Ready', description: 'Guarded Teleports and useId() across overlays.' },
]
const snippet = `import { YDatePicker, YTable } from '@jinyia-ui/ui'\nimport '@jinyia-ui/ui/style.css'`
const menuItems = [
  { key: 'open', label: 'Open docs', note: 'G' },
  { key: 'copy', label: 'Copy install command' },
]
const cmdOpen = ref(false)
const cmdGroups = [
  {
    title: 'Navigation',
    items: [
      { id: 'guide', label: 'Getting Started', shortcut: 'G' },
      { id: 'components', label: 'All 64 Components', shortcut: 'C' },
      { id: 'theme', label: 'Theme Tokens', shortcut: 'T' },
    ],
  },
]
function onMenuSelect(item) {
  pushToast({ title: item.label, tone: 'info', duration: 2000 })
}
</script>

## Preview

<div class="jy-demo-grid--preview">
<YCard title="Buttons & Badges" subtitle="YButton / YBadge" padding="md">
<div class="jy-demo-stack">
<div class="jy-demo-row">
<YButton size="sm">Primary</YButton>
<YButton variant="outline" size="sm">Outline</YButton>
<YButton variant="paper" size="sm">Paper</YButton>
</div>
<div class="jy-demo-row">
<YBadge tone="info" size="sm">In progress</YBadge>
<YBadge tone="success" size="sm">Done</YBadge>
<YBadge tone="warning" size="sm">Review</YBadge>
</div>
</div>
</YCard>
<YCard title="Controls" subtitle="YTabs / YInput / YSwitch" padding="md">
<div class="jy-demo-stack">
<YTabs v-model="activeTab" :items="tabItems" label="Home preview tabs" />
<div v-if="activeTab === 'form'" class="jy-demo-stack">
<YInput v-model="projectName" label="Project name" size="sm" clearable />
<YSwitch v-model="enabled" label="Dark mode support" show-label size="sm" />
</div>
<div v-else class="jy-demo-stack">
<YProgress v-model:value="progress" label="Build progress" />
<YAlert tone="info" compact>Drag the bar above to adjust the value.</YAlert>
</div>
</div>
</YCard>
<YCard title="Pickers" subtitle="YDatePicker / YTimePicker / YColorPicker" padding="md">
<div class="jy-demo-stack">
<YDatePicker v-model="releaseDate" label="Release date" locale="en" size="sm" clearable />
<YTimePicker v-model="releaseTime" label="Release time" clearable />
<YColorPicker v-model="accentColor" label="Accent color" size="sm" />
</div>
</YCard>
<YCard title="Slider & Tags" subtitle="YSlider / YTagInput" padding="md">
<div class="jy-demo-stack">
<YSlider v-model="sliderVal" :min="0" :max="100" label="Threshold" />
<YTagInput v-model="tags" label="Keywords" :max="6" />
</div>
</YCard>
<YCard title="Table" subtitle="YTable (sortable & selectable)" padding="md">
<div class="jy-demo-stack">
<YTable v-model:selected-keys="selectedRows" :columns="tableCols" :rows="tableRows" selectable compact striped />
<p class="jy-demo-note">Selected rows: {{ selectedRows.length }}</p>
</div>
</YCard>
<YCard title="Tree & Carousel" subtitle="YTree / YCarousel" padding="md">
<div class="jy-demo-stack">
<YTree v-model="selectedNode" :nodes="treeNodes" :default-expanded-ids="['docs']" />
<YCarousel v-model="slideIndex" :items="slides" height="170px" />
</div>
</YCard>
<YCard title="Code & Result" subtitle="YCodeBlock / YResult" padding="md">
<div class="jy-demo-stack">
<YCodeBlock filename="demo.js" :code="snippet" show-line-numbers />
<YResult tone="success" title="Build passed" description="All 13 pages rendered cleanly." />
</div>
</YCard>
<YCard title="Scrollbar & Overlays" subtitle="YScrollbar / YContextMenu / YCommandPalette" padding="md">
<div class="jy-demo-stack">
<YScrollbar height="120px" always>
<div style="padding: 10px 12px; display: flex; flex-direction: column; gap: 8px;">
<p class="jy-demo-note">Line 1: drag the thumb or click the track.</p>
<p class="jy-demo-note">Line 2: fixed page scroll bar runs at the top.</p>
<p class="jy-demo-note">Line 3: sample content to enable overflow.</p>
<p class="jy-demo-note">Line 4: sample content to enable overflow.</p>
<p class="jy-demo-note">Line 5: sample content to enable overflow.</p>
</div>
</YScrollbar>
<YContextMenu :items="menuItems" @select="onMenuSelect">
<div style="padding: 12px; text-align: center; border: 1px dashed var(--border-strong); border-radius: 10px; color: var(--text-2); font-size: 12.5px;">Right-click here for menu</div>
</YContextMenu>
<YButton variant="outline" size="sm" @click="cmdOpen = true">Open command palette</YButton>
<YCommandPalette v-model="cmdOpen" :groups="cmdGroups" :shortcut="false" />
</div>
</YCard>
<YCard title="Starter Template" subtitle="English + Chinese" padding="md">
<div class="jy-demo-stack">
<p class="jy-demo-note">Generated by @jinyia-ui/create-docs with mark.png, favicon.png, English default (/), Chinese (/zh/), and docs for 64 components. Supports --lang, --comment, --minimal, and --install.</p>
<div class="jy-demo-row">
<YBadge tone="neutral" size="sm">docs/.vuepress/public/mark.png</YBadge>
<YBadge tone="neutral" size="sm">docs/.vuepress/dist</YBadge>
</div>
</div>
</YCard>
</div>
