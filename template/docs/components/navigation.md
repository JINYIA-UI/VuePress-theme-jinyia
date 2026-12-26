<script setup>
import { ref } from 'vue'

const breadcrumbs = [
  { label: '首页', to: '/' },
  { label: '组件', to: '/components/' },
  { label: '导航组件' },
]

const page = ref(2)
const currentStep = ref(2)
const demoLocale = ref('en')
const steps = [
  { title: '安装依赖', description: 'npm install' },
  { title: '编写文档', description: 'docs/*.md' },
  { title: '构建发布', description: 'npm run build' },
]
</script>

# 导航组件

包含 `YBreadcrumb`、`YPagination`、`YSteps`、`YBackTop` 与 `YLocaleSwitch` 共 5 个导航组件。

## YBreadcrumb 面包屑

<div class="jy-demo">
<YBreadcrumb :items="breadcrumbs" separator="/" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ label, to?, href?, disabled? }>` | `[]` | 层级路径 |
| `separator` | `string` | `'/'` | 分隔符 |

## YPagination 分页

<div class="jy-demo">
<div class="jy-demo-stack">
<YPagination v-model="page" :total="120" :page-size="10" />
<p class="jy-demo-note">当前第 {{ page }} 页</p>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `1` | 当前页码（`v-model`） |
| `total` | `number` | `0` | 总条数 |
| `pageSize` | `number` | `10` | 每页条数 |
| `siblingCount` | `number` | `1` | 当前页两侧页码数 |

## YSteps 步骤条

<div class="jy-demo">
<div class="jy-demo-stack">
<YSteps v-model:current="currentStep" :items="steps" clickable />
<div class="jy-demo-row">
<YButton variant="outline" size="sm" @click="currentStep = Math.max(1, currentStep - 1)">上一步</YButton>
<YButton size="sm" @click="currentStep = Math.min(3, currentStep + 1)">下一步</YButton>
</div>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `current` | `number` | `1` | 当前步骤（从 1 开始） |
| `items` | `Array<{ title, description?, value? }>` | `[]` | 步骤配置 |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向 |
| `clickable` | `boolean` | `false` | 允许点击切换 |

## YBackTop 回到顶部

<div class="jy-demo">
<YBackTop contained label="Top" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visibilityHeight` | `number` | `280` | 触发显示的滚动高度（px） |
| `label` | `string` | `'Top'` | 按钮文案 |
| `contained` | `boolean` | `false` | 内嵌预览模式 |

## YLocaleSwitch 语言切换

<div class="jy-demo">
<div class="jy-demo-row">
<YLocaleSwitch v-model="demoLocale" size="sm" />
<span class="jy-demo-note">当前：{{ demoLocale }}</span>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `'en'` | 当前语言值（`v-model`） |
| `locales` | `Array<{ value, label, short? }>` | `[en, zh]` | 语言选项列表 |
| `size` | `'sm' \| 'md'` | `'sm'` | 按钮高度 |
