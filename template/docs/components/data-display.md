<script setup>
import { ref } from 'vue'

const progress = ref(64)
const openAcc = ref('install')
const accItems = [
  { value: 'install', title: '安装方式', content: '执行 npm install @jinyia-ui/ui，并在入口文件引入 @jinyia-ui/ui/style.css。' },
  { value: 'theme', title: '如何自定义主题色', content: '在全局样式中覆盖 --accent 与 --button-primary 变量。' },
]

const columns = [
  { key: 'name', label: '组件名', mono: true },
  { key: 'group', label: '分类' },
  { key: 'status', label: '状态' },
]
const rows = [
  { id: 1, name: 'YButton', group: '基础组件', status: '稳定' },
  { id: 2, name: 'YSelect', group: '表单组件', status: '稳定' },
  { id: 3, name: 'YDocsLayout', group: '页面布局', status: '稳定' },
]

const descItems = [
  { key: 'pkg', label: '包名', value: '@jinyia-ui/ui' },
  { key: 'version', label: '版本', value: '0.6.3' },
  { key: 'color', label: '主色', value: '#0052D9' },
  { key: 'license', label: '协议', value: 'MIT' },
]

const selectedNode = ref('forms')
const slideIndex = ref(0)
const slides = [
  { badge: '01', title: '腾讯蓝', description: '默认主色 #0052d9。' },
  { badge: '02', title: 'CSS 变量', description: '引入 style.css 后直接覆盖。' },
]
const sampleCode = `import { createApp } from 'vue'\nimport JinyiaUI from '@jinyia-ui/ui'\nimport '@jinyia-ui/ui/style.css'\nimport App from './App.vue'\n\ncreateApp(App).use(JinyiaUI).mount('#app')`
const treeNodes = [
  {
    id: 'docs',
    label: 'docs/',
    children: [
      { id: 'guide', label: 'guide/README.md' },
      { id: 'forms', label: 'components/forms.md', note: '11' },
    ],
  },
  { id: 'theme', label: 'theme/README.md' },
]

const timelineItems = [
  { id: 1, title: '发布 @jinyia-ui/ui 0.6.2', time: '2026-12', tone: 'success', description: '扩展至 58 个原创组件并补齐 SSR 保护。' },
  { id: 2, title: '发布 VuePress 主题 0.1.3', time: '2026-12', tone: 'info', description: '内置站点 Logo、阅读进度条与返回顶部按钮。' },
]

const chartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const lineSeries = [
  { name: '访问量', data: [320, 480, 410, 620, 580, 740, 810], color: '#0052d9' },
  { name: '安装量', data: [120, 190, 210, 280, 310, 390, 460], color: '#2ba471' },
]
const barItems = [
  { label: '基础', value: 7 },
  { label: '表单', value: 15 },
  { label: '数据', value: 19 },
  { label: '导航', value: 5 },
  { label: '浮层', value: 8 },
  { label: '布局', value: 4 },
]
const ganttTasks = [
  { id: 1, title: '设计变量', assignee: 'Lin', start: '2026-12-01', end: '2026-12-06', progress: 100, tone: 'success' },
  { id: 2, title: '表单组件', assignee: 'Wu', start: '2026-12-05', end: '2026-12-15', progress: 82, tone: 'accent' },
  { id: 3, title: '图表组件', assignee: 'Chen', start: '2026-12-12', end: '2026-12-24', progress: 65, tone: 'warning' },
  { id: 4, title: '文档与发布', assignee: 'Team', start: '2026-12-20', end: '2026-12-28', progress: 40, tone: 'accent' },
]
const donutItems = [
  { label: '表单', value: 17 },
  { label: '数据展示', value: 21 },
  { label: '浮层', value: 8 },
  { label: '其他', value: 18 },
]
const calDate = ref('2026-12-27')
const calEvents = [
  { date: '2026-12-26', title: 'v0.6.2 发布', tone: 'success' },
  { date: '2026-12-27', title: '脚手架升级', tone: 'info' },
]
const radarIndicators = [
  { name: '表单', max: 20 },
  { name: '图表', max: 8 },
  { name: '浮层', max: 10 },
  { name: '布局', max: 8 },
  { name: '基础', max: 10 },
]
const radarSeries = [
  { name: 'v0.6.2', values: [15, 4, 8, 4, 7], color: '#2ba471' },
  { name: '当前', values: [17, 5, 8, 5, 8], color: '#0052d9' },
]
</script>

# 数据展示

包含 `YProgress`、`YAlert`、`YCard`、`YAccordion`、`YStat`、`YTable`、`YDescriptions`、`YTimeline`、`YSkeleton`、`YEmpty`、`YTree`、`YCarousel`、`YCodeBlock`、`YImage`、`YResult`、`YLineChart`、`YBarChart`、`YGantt`、`YDonutChart`、`YCalendar` 与 `YRadarChart` 共 21 个组件。

## YProgress 进度条

<div class="jy-demo">
<div class="jy-demo-grid" style="align-items: center;">
<YProgress v-model:value="progress" label="可拖动进度条" />
<div class="jy-demo-row">
<YProgress :value="progress" variant="ring" sublabel="完成度" />
</div>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number` | `0` | 进度（0–100） |
| `variant` | `'bar' \| 'ring'` | `'bar'` | 横条或圆环 |
| `tone` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | 色调 |
| `interactive` | `boolean` | `true` | 横条模式下允许拖动 |

## YAlert 提示条

<div class="jy-demo">
<div class="jy-demo-stack">
<YAlert tone="info" title="提示">静态产物输出至 docs/.vuepress/dist。</YAlert>
<YAlert tone="success" compact>构建完成，无报错。</YAlert>
<YAlert tone="warning" compact>请先检查配置文件中的路径设置。</YAlert>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'info'` | 语义色调 |
| `title` | `string` | `''` | 可选标题 |
| `compact` | `boolean` | `false` | 紧凑内边距 |
| `closable` | `boolean` | `false` | 允许关闭 |

## YCard 卡片

<div class="jy-demo">
<YCard title="构建概览" subtitle="最新一次发布" hoverable>
<p class="jy-demo-note">所有静态资源已完成压缩并输出。</p>
</YCard>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title / subtitle` | `string` | `''` | 标题与副标题 |
| `padding` | `'sm' \| 'md' \| 'lg'` | `'md'` | 内边距 |
| `hoverable` | `boolean` | `false` | 悬停高亮边框 |

## YAccordion 折叠面板

<div class="jy-demo">
<YAccordion v-model="openAcc" :items="accItems" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| string[]` | `''` | 展开项 |
| `items` | `Array<{ value, title, content }>` | `[]` | 面板数据 |
| `multiple` | `boolean` | `false` | 允许同时展开多项 |

## YStat 指标卡

<div class="jy-demo">
<div class="jy-demo-grid">
<YStat label="组件数量" :value="58" delta="+4" delta-tone="up" note="覆盖 6 大分类" />
<YStat label="主题主色" value="#0052D9" note="腾讯蓝默认变量" tone="none" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label / value` | `string \| number` | `''` | 指标名称与主数值 |
| `delta` | `string` | `''` | 变化幅度 |
| `deltaTone` | `'up' \| 'down' \| 'neutral'` | `'neutral'` | 变化色调 |

## YTable 表格

<div class="jy-demo">
<YTable :columns="columns" :rows="rows" striped />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns` | `Array<{ key, label, align?, width?, mono? }>` | `[]` | 列配置 |
| `rows` | `Array<Record<string, any>>` | `[]` | 行数据 |
| `striped / compact` | `boolean` | `false` | 斑马纹与紧凑模式 |

## YDescriptions 描述列表

<div class="jy-demo">
<YDescriptions title="包信息" :items="descItems" :columns="2" bordered />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ key?, label, value, span? }>` | `[]` | 条目列表 |
| `columns` | `number` | `2` | 每行列数（1–4） |
| `bordered` | `boolean` | `false` | 网格边框 |

## YTimeline 时间线

<div class="jy-demo">
<YTimeline :items="timelineItems" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ id?, title, time?, description?, tone? }>` | `[]` | 事件列表 |

## YSkeleton 骨架屏

<div class="jy-demo">
<div class="jy-demo-stack">
<YSkeleton :lines="3" />
<YSkeleton variant="rect" width="100%" height="40px" radius="10px" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'rect' \| 'circle'` | `'text'` | 占位形状 |
| `lines` | `number` | `1` | 文本行数 |
| `animated` | `boolean` | `true` | 流光动画 |

## YEmpty 空状态

<div class="jy-demo">
<YEmpty title="暂无记录" description="创建第一条配置后会显示在这里。" compact>
<template #action>
<YButton size="sm">新建配置</YButton>
</template>
</YEmpty>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title / description` | `string` | `'暂无内容' / ''` | 标题与说明 |
| `compact` | `boolean` | `false` | 紧凑间距 |

## YTree 树形控件

<div class="jy-demo">
<YTree v-model="selectedNode" :nodes="treeNodes" :default-expanded-ids="['docs']" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `''` | 当前选中节点 id |
| `nodes` | `Array<{ id, label, note?, children?, disabled? }>` | `[]` | 节点列表 |
| `defaultExpandedIds` | `Array<string \| number>` | `[]` | 默认展开节点 id |

## YCarousel 轮播

<div class="jy-demo">
<YCarousel v-model="slideIndex" :items="slides" height="170px" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `0` | 当前索引 |
| `items` | `Array<{ title?, description?, badge?, bg? }>` | `[]` | 轮播数据 |
| `autoplay` | `boolean` | `false` | 自动播放 |

## YCodeBlock 代码块

<div class="jy-demo">
<YCodeBlock filename="main.js" :code="sampleCode" show-line-numbers />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `code` | `string` | `''` | 代码文本 |
| `filename` | `string` | `''` | 文件名栏 |
| `showLineNumbers` | `boolean` | `false` | 显示行号 |
| `copyable` | `boolean` | `true` | 显示复制按钮 |

## YImage 图片

<div class="jy-demo">
<YImage src="/mark.png" alt="JINYIA UI" width="96px" height="96px" fit="contain" previewable />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src / alt` | `string` | `''` | 图片地址与替代文本 |
| `fit` | `'cover' \| 'contain' \| 'fill' \| 'none'` | `'cover'` | 裁剪模式 |
| `previewable` | `boolean` | `false` | 点击放大预览 |

## YResult 结果页

<div class="jy-demo">
<YResult tone="success" title="操作成功" description="配置已保存并生效。" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tone` | `'success' \| 'info' \| 'warning' \| 'danger'` | `'info'` | 状态色调 |
| `title / description` | `string` | `''` | 标题与说明 |

## YLineChart 折线图

基于原生 Canvas 绘制，零第三方依赖，支持平滑曲线、面积渐变填充、悬停提示与图例显隐切换。

<div class="jy-demo">
<YLineChart :labels="chartLabels" :series="lineSeries" :height="220" smooth area />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `series` | `Array<{ name, data, color? }>` | `[]` | 数据系列 |
| `labels` | `string[]` | `[]` | 横轴标签 |
| `height` | `number` | `220` | 图表高度（px） |
| `smooth / area` | `boolean` | `true` | 平滑曲线与面积填充 |
| `showGrid / showDots / showLegend` | `boolean` | `true` | 网格、数据点与图例开关 |

## YBarChart 条形图

纯 HTML/CSS 绘制，支持纵向柱状与横向排行条形两种方向。

<div class="jy-demo">
<div class="jy-demo-grid">
<YBarChart :items="barItems" :height="200" />
<YBarChart :items="barItems" direction="horizontal" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ label, value, color?, note? }>` | `[]` | 条形数据 |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | 纵向或横向 |
| `height` | `number` | `200` | 纵向模式高度（px） |
| `showValues / showGrid` | `boolean` | `true` | 数值与网格线开关 |
| `clickable` | `boolean` | `false` | 开启点击事件 `select` |

## YGantt 甘特图

纯 HTML/CSS 绘制的项目时间轴，支持固定任务列、进度填充、今日参考线与悬停提示。

<div class="jy-demo">
<YGantt :tasks="ganttTasks" today="2026-12-20" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tasks` | `Array<{ id, title, start, end, progress?, tone?, assignee? }>` | `[]` | 任务列表（`YYYY-MM-DD`） |
| `startDate / endDate` | `string` | `''` | 可选起止日期 |
| `showToday / today` | `boolean / string` | `true / ''` | 显示今日参考线 |
| `rowHeight` | `number` | `40` | 行高（px） |

## YDonutChart 环形图

基于 CSS `conic-gradient` 绘制的环形占比图，悬停图例高亮对应扇区并更新中心数值。

<div class="jy-demo">
<div style="max-width: 260px;">
<YDonutChart :items="donutItems" center-label="组件数" :center-value="64" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ label, value, color? }>` | `[]` | 扇区数据 |
| `size / thickness` | `number` | `156 / 22` | 直径与环宽（px） |
| `centerLabel / centerValue` | `string / number` | `''` | 默认中心标题与数值 |
| `showLegend` | `boolean` | `true` | 显示可交互图例 |

## YCalendar 日历面板

<div class="jy-demo">
<YCalendar v-model="calDate" :events="calEvents" compact />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 选中日期（`YYYY-MM-DD`） |
| `events` | `Array<{ date, title, tone? }>` | `[]` | 日期事件列表 |
| `locale` | `'zh' \| 'en'` | `'zh'` | 语言 |
| `compact` | `boolean` | `false` | 紧凑高度 |

## YRadarChart 雷达图

<div class="jy-demo">
<YRadarChart :indicators="radarIndicators" :series="radarSeries" :size="250" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `indicators` | `Array<{ name, max }>` | `[]` | 维度列表 |
| `series` | `Array<{ name, values, color? }>` | `[]` | 数据系列 |
| `size / levels` | `number` | `250 / 4` | 画布直径与网格圈数 |
| `showLegend` | `boolean` | `true` | 显示图例 |
