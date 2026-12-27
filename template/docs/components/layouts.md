<script setup>
import { ref } from 'vue'

const adminCollapsed = ref(false)
const shellNav = [
  { label: '文档', active: true },
  { label: '组件' },
  { label: '主题' },
]
const docsSidebar = [
  {
    title: '指南',
    items: [
      { label: '安装', active: true },
      { label: '主题变量' },
    ],
  },
]
const adminGroups = [
  {
    title: '工作台',
    items: [
      { key: 'overview', label: '概览', active: true },
      { key: 'logs', label: '构建记录' },
    ],
  },
]
</script>

# 页面布局

包含 `YAppShell`、`YDocsLayout`、`YAdminLayout`、`YScrollbar` 与 `YWatermark` 共 5 个布局组件，前三个支持 `contained` 内嵌预览。

## YAppShell 站点外壳

<div class="jy-demo" style="padding: 12px;">
<YAppShell brand="JINYIA UI" logo="/mark.png" :nav="shellNav" :show-theme-toggle="false" contained>
<p class="jy-demo-note">站点主体区域，可组合首页 Banner 或 YDocsLayout 使用。</p>
<template #footer>
<span class="jy-demo-note">页脚区域</span>
</template>
</YAppShell>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `brand / logo` | `string` | `'JINYIA UI' / ''` | 顶栏品牌名与 Logo 地址 |
| `nav` | `Array<{ label, to?, href?, active? }>` | `[]` | 顶栏导航 |
| `showThemeToggle` | `boolean` | `true` | 显示深色切换按钮 |
| `contained` | `boolean` | `false` | 内嵌预览模式 |

## YDocsLayout 文档布局

<div class="jy-demo" style="padding: 12px;">
<YDocsLayout :sidebar="docsSidebar" :toc="[{ id: 'intro', text: '简介' }]" filterable contained>
<h3 style="margin-top: 0;">三栏文档区域</h3>
<p class="jy-demo-note">左侧支持筛选，右侧目录会跟随滚动高亮。</p>
</YDocsLayout>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `sidebar` | `Array<{ title?, items }>` | `[]` | 左侧分组菜单 |
| `toc` | `Array<{ id, text, level? }>` | `[]` | 右侧目录 |
| `filterable` | `boolean` | `false` | 开启左侧筛选框 |
| `prev / next` | `{ label, to?, href? }` | `null` | 上下篇链接 |

## YAdminLayout 后台布局

<div class="jy-demo" style="padding: 12px;">
<YAdminLayout v-model:collapsed="adminCollapsed" brand="JINYIA Admin" logo="/mark.png" title="控制台" :nav-groups="adminGroups" contained>
<div class="jy-demo-row">
<YButton variant="outline" size="sm" @click="adminCollapsed = !adminCollapsed">{{ adminCollapsed ? '展开侧栏' : '收起侧栏' }}</YButton>
<span class="jy-demo-note">工作区内容</span>
</div>
</YAdminLayout>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `brand / logo / title` | `string` | `'JINYIA Admin' / '' / ''` | 品牌名、Logo 地址与顶栏标题 |
| `navGroups` | `Array<{ title?, items }>` | `[]` | 分组导航 |
| `collapsed` | `boolean` | `false` | 折叠状态（`v-model:collapsed`） |
| `contained` | `boolean` | `false` | 内嵌预览模式 |

## YScrollbar 滚动条

<div class="jy-demo" style="padding: 0; overflow: hidden;">
<YScrollbar height="160px" always>
<div style="padding: 14px 18px; display: flex; flex-direction: column; gap: 10px;">
<p class="jy-demo-note">第 1 行：支持鼠标悬停显示与拖动滑块。</p>
<p class="jy-demo-note">第 2 行：点击轨道空白处可直接跳转。</p>
<p class="jy-demo-note">第 3 行：设 mode="page" 可作为顶栏下方的页面阅读进度条。</p>
<p class="jy-demo-note">第 4 行：示例内容用于触发滚动高度。</p>
<p class="jy-demo-note">第 5 行：示例内容用于触发滚动高度。</p>
<p class="jy-demo-note">第 6 行：示例内容用于触发滚动高度。</p>
<p class="jy-demo-note">第 7 行：示例内容用于触发滚动高度。</p>
</div>
</YScrollbar>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mode` | `'container' \| 'page'` | `'container'` | 容器滚动条或页面进度条 |
| `height / maxHeight` | `string` | `''` | 容器滚动高度 |
| `always` | `boolean` | `false` | 始终显示滑块 |

## YWatermark 水印容器

<div class="jy-demo" style="padding: 0; overflow: hidden;">
<YWatermark text="JINYIA UI">
<div style="padding: 40px 24px; color: var(--text-2); font-size: 13.5px;">原生 Canvas 平铺水印，自动适配浅色与深色模式。</div>
</YWatermark>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `'JINYIA UI'` | 水印文案 |
| `fontSize / rotate` | `number` | `14 / -22` | 字号与旋转角度 |
| `gap` | `[number, number]` | `[120, 88]` | 横纵向间距 |
| `opacity / zIndex` | `number` | `0.08 / 9` | 透明度与层级 |
