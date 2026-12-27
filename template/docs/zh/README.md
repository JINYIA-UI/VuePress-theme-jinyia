---
home: true
heroImage: /mark.png
heroAlt: JINYIA UI
heroBadge: v0.6.3 · 64 Components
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
  - text: 开始使用
    link: /zh/guide/
  - text: 浏览组件
    link: /components/
    type: secondary
features:
  - title: 64 个 Vue 3 组件
    details: 包含表单、穿梭框、级联选择、日历面板、分段控制器、原生折线/条形/环形/雷达/甘特图、水印容器、滚动条与浮层组件。
  - title: CSS 变量主题
    details: 直接覆盖间距、圆角、背景与主色等 CSS 变量，内置深色模式。
  - title: VuePress 2 主题
    details: 内置站点 Logo、下拉语言切换、阅读进度条、GitHub 链接、侧栏筛选、目录高亮与 Markdown 演示。
---

<script setup>
import { ref } from 'vue'
import { pushToast } from '@jinyia-ui/ui'

const activeTab = ref('form')
const tabItems = [
  { value: 'form', label: '表单' },
  { value: 'status', label: '状态' },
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
  { key: 'name', label: '组件名', mono: true, sortable: true },
  { key: 'group', label: '分类', sortable: true },
  { key: 'status', label: '状态' },
]
const tableRows = [
  { id: 1, name: 'YDatePicker', group: '表单', status: '稳定' },
  { id: 2, name: 'YTable', group: '数据', status: '稳定' },
  { id: 3, name: 'YContextMenu', group: '浮层', status: '稳定' },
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
  { badge: '01', title: '64 个组件', description: '覆盖 6 大常用分类。' },
  { badge: '02', title: 'SSR 友好', description: '弹窗 Teleports 与 useId() 已做保护。' },
]
const snippet = `import { YDatePicker, YTable } from '@jinyia-ui/ui'\nimport '@jinyia-ui/ui/style.css'`
const menuItems = [
  { key: 'open', label: '打开文档', note: 'G' },
  { key: 'copy', label: '复制安装命令' },
]
const cmdOpen = ref(false)
const cmdGroups = [
  {
    title: '导航',
    items: [
      { id: 'guide', label: '安装与上手', shortcut: 'G' },
      { id: 'components', label: '全部 64 个组件', shortcut: 'C' },
      { id: 'theme', label: '主题变量', shortcut: 'T' },
    ],
  },
]
function onMenuSelect(item) {
  pushToast({ title: item.label, tone: 'info', duration: 2000 })
}
</script>

## 组件预览

<div class="jy-demo-grid--preview">
<YCard title="按钮与标签" subtitle="YButton / YBadge" padding="md">
<div class="jy-demo-stack">
<div class="jy-demo-row">
<YButton size="sm">主按钮</YButton>
<YButton variant="outline" size="sm">描边</YButton>
<YButton variant="paper" size="sm">次级</YButton>
</div>
<div class="jy-demo-row">
<YBadge tone="info" size="sm">进行中</YBadge>
<YBadge tone="success" size="sm">已完成</YBadge>
<YBadge tone="warning" size="sm">待检查</YBadge>
</div>
</div>
</YCard>
<YCard title="切换与表单" subtitle="YTabs / YInput / YSwitch" padding="md">
<div class="jy-demo-stack">
<YTabs v-model="activeTab" :items="tabItems" label="首页预览切换" />
<div v-if="activeTab === 'form'" class="jy-demo-stack">
<YInput v-model="projectName" label="项目名称" size="sm" clearable />
<YSwitch v-model="enabled" label="启用深色模式支持" show-label size="sm" />
</div>
<div v-else class="jy-demo-stack">
<YProgress v-model:value="progress" label="构建进度" />
<YAlert tone="info" compact>可拖动上方进度条直接调整数值。</YAlert>
</div>
</div>
</YCard>
<YCard title="选择器" subtitle="YDatePicker / YTimePicker / YColorPicker" padding="md">
<div class="jy-demo-stack">
<YDatePicker v-model="releaseDate" label="发布日期" size="sm" clearable />
<YTimePicker v-model="releaseTime" label="发布时间" clearable />
<YColorPicker v-model="accentColor" label="主题色" size="sm" />
</div>
</YCard>
<YCard title="滑块与标签" subtitle="YSlider / YTagInput" padding="md">
<div class="jy-demo-stack">
<YSlider v-model="sliderVal" :min="0" :max="100" label="阈值" />
<YTagInput v-model="tags" label="关键词" :max="6" />
</div>
</YCard>
<YCard title="表格" subtitle="YTable（支持排序与勾选）" padding="md">
<div class="jy-demo-stack">
<YTable v-model:selected-keys="selectedRows" :columns="tableCols" :rows="tableRows" selectable compact striped />
<p class="jy-demo-note">已选行数：{{ selectedRows.length }}</p>
</div>
</YCard>
<YCard title="树形与轮播" subtitle="YTree / YCarousel" padding="md">
<div class="jy-demo-stack">
<YTree v-model="selectedNode" :nodes="treeNodes" :default-expanded-ids="['docs']" />
<YCarousel v-model="slideIndex" :items="slides" height="170px" />
</div>
</YCard>
<YCard title="代码块与结果" subtitle="YCodeBlock / YResult" padding="md">
<div class="jy-demo-stack">
<YCodeBlock filename="demo.js" :code="snippet" show-line-numbers />
<YResult tone="success" title="构建成功" description="全部 13 个页面已完成渲染。" />
</div>
</YCard>
<YCard title="滚动条与浮层" subtitle="YScrollbar / YContextMenu / YCommandPalette" padding="md">
<div class="jy-demo-stack">
<YScrollbar height="120px" always>
<div style="padding: 10px 12px; display: flex; flex-direction: column; gap: 8px;">
<p class="jy-demo-note">第 1 行：支持拖动滑块或点击轨道跳转。</p>
<p class="jy-demo-note">第 2 行：顶栏下方已挂载页面阅读进度条。</p>
<p class="jy-demo-note">第 3 行：示例内容用于触发滚动高度。</p>
<p class="jy-demo-note">第 4 行：示例内容用于触发滚动高度。</p>
<p class="jy-demo-note">第 5 行：示例内容用于触发滚动高度。</p>
</div>
</YScrollbar>
<YContextMenu :items="menuItems" @select="onMenuSelect">
<div style="padding: 12px; text-align: center; border: 1px dashed var(--border-strong); border-radius: 10px; color: var(--text-2); font-size: 12.5px;">在此区域点击鼠标右键</div>
</YContextMenu>
<YButton variant="outline" size="sm" @click="cmdOpen = true">打开命令面板</YButton>
<YCommandPalette v-model="cmdOpen" :groups="cmdGroups" :shortcut="false" />
</div>
</YCard>
<YCard title="快速导航" subtitle="中英双语模板" padding="md">
<div class="jy-demo-stack">
<p class="jy-demo-note">默认打开英文首页（/），右上角下拉框可切换到简体中文（/zh/），包含 64 个组件文档。支持 --lang、--comment、--minimal 与 --install。</p>
<div class="jy-demo-row">
<YBadge tone="neutral" size="sm">docs/.vuepress/public/mark.png</YBadge>
<YBadge tone="neutral" size="sm">docs/.vuepress/dist</YBadge>
</div>
</div>
</YCard>
</div>
