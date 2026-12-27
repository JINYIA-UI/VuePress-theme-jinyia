<script setup>
import { ref } from 'vue'

const text = ref('JINYIA UI')
const desc = ref('')
const count = ref(12)
const pin = ref('1234')
const rating = ref(4)
const files = ref([])
const framework = ref('vue3')
const frameworkOptions = [
  { value: 'vue3', label: 'Vue 3' },
  { value: 'vuepress', label: 'VuePress 2' },
  { value: 'vite', label: 'Vite' },
]
const switched = ref(true)
const checked = ref(true)
const env = ref('prod')
const date = ref('2026-12-26')
const color = ref('#0052d9')
const timeVal = ref('14:30')
const sliderVal = ref(42)
const tagValues = ref(['Vue 3', 'UI'])
const transferVal = ref(['docs'])
const transferItems = [
  { key: 'btn', label: 'YButton', description: '基础组件' },
  { key: 'docs', label: 'YDocsLayout', description: '布局组件' },
  { key: 'cal', label: 'YCalendar', description: '数据展示' },
]
const cascaderVal = ref(['cn', 'sh', 'pd'])
const cascaderOpts = [
  {
    value: 'cn',
    label: '中国',
    children: [
      { value: 'sh', label: '上海', children: [{ value: 'pd', label: '浦东' }, { value: 'ja', label: '静安' }] },
      { value: 'sz', label: '深圳', children: [{ value: 'ns', label: '南山' }] },
    ],
  },
]
const envOptions = [
  { value: 'dev', label: '开发环境', note: '本地热更新' },
  { value: 'prod', label: '生产环境', note: '静态构建发布' },
]
</script>

# 表单组件

包含 `YInput`、`YTextarea`、`YInputNumber`、`YPinInput`、`YRate`、`YFileDrop`、`YSelect`、`YSwitch`、`YCheckbox`、`YRadioGroup`、`YDatePicker`、`YColorPicker`、`YTimePicker`、`YSlider`、`YTagInput`、`YTransfer` 与 `YCascader` 共 17 个表单组件。

## YInput 输入框

<div class="jy-demo">
<div class="jy-demo-stack" style="max-width: 380px;">
<YInput v-model="text" label="项目名称" placeholder="请输入名称" maxlength="24" clearable show-count />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 当前值（`v-model`） |
| `label` | `string` | `''` | 字段标签 |
| `clearable` | `boolean` | `false` | 显示清空按钮 |
| `showCount` | `boolean` | `false` | 显示字数统计 |
| `error` | `string` | `''` | 报错文案 |

## YTextarea 多行文本

<div class="jy-demo">
<div class="jy-demo-stack" style="max-width: 420px;">
<YTextarea v-model="desc" label="备注说明" placeholder="填写补充信息..." maxlength="120" show-count />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 当前文本（`v-model`） |
| `rows` | `number` | `3` | 默认行数 |
| `maxlength` | `number \| string` | `undefined` | 最大字数 |
| `showCount` | `boolean` | `false` | 显示字数 |

## YInputNumber 数字输入框

<div class="jy-demo">
<div class="jy-demo-stack" style="max-width: 240px;">
<YInputNumber v-model="count" label="并发数" :min="1" :max="64" suffix="线程" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `0` | 数值（`v-model`） |
| `min / max` | `number` | `-Infinity / Infinity` | 范围限制 |
| `step` | `number` | `1` | 步长 |
| `prefix / suffix` | `string` | `''` | 前后缀单位 |

## YPinInput 验证码输入

<div class="jy-demo">
<YPinInput v-model="pin" label="6 位验证码" :length="6" hint="支持粘贴整串数字。" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 完整字符串（`v-model`） |
| `length` | `number` | `6` | 格数（2–10） |
| `mask` | `boolean` | `false` | 掩码显示 |
| `error` | `string` | `''` | 错误提示与抖动 |

## YRate 评分

<div class="jy-demo">
<div class="jy-demo-row">
<YRate v-model="rating" :texts="['较差', '一般', '还行', '不错', '推荐']" />
<span class="jy-demo-note">{{ rating }} / 5</span>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `0` | 当前分值（`v-model`） |
| `count` | `number` | `5` | 星星数量 |
| `allowClear` | `boolean` | `true` | 再点一次清零 |

## YFileDrop 文件拖拽上传

<div class="jy-demo">
<YFileDrop v-model="files" label="拖入或点击选择文件" hint="单文件不超过 10 MB" :max-size="10" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `File[]` | `[]` | 文件列表（`v-model`） |
| `accept` | `string` | `''` | 文件类型过滤 |
| `multiple` | `boolean` | `true` | 允许多选 |
| `maxSize` | `number` | `0` | 单文件上限（MB，0 不限） |

## YSelect 下拉选择

<div class="jy-demo">
<div class="jy-demo-stack" style="max-width: 280px;">
<ClientOnly>
<YSelect v-model="framework" label="技术栈" :options="frameworkOptions" />
</ClientOnly>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `''` | 当前值（`v-model`） |
| `options` | `Array<{ value, label, note?, disabled? }>` | `[]` | 选项数组 |
| `size` | `'sm' \| 'md'` | `'md'` | 高度预设 |

## YSwitch 开关

<div class="jy-demo">
<div class="jy-demo-row">
<YSwitch v-model="switched" label="开启邮件提醒" show-label />
<YSwitch v-model="switched" label="小号开关" show-label size="sm" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | 状态（`v-model`） |
| `showLabel` | `boolean` | `false` | 显示右侧文字 |
| `size` | `'sm' \| 'md'` | `'md'` | 尺寸 |

## YCheckbox 复选框

<div class="jy-demo">
<YCheckbox v-model="checked" label="保留构建产物" description="构建完成后保留 docs/.vuepress/dist 目录。" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | 勾选状态（`v-model`） |
| `label` | `string` | `''` | 主标题 |
| `description` | `string` | `''` | 辅助说明 |

## YRadioGroup 单选框组

<div class="jy-demo">
<YRadioGroup v-model="env" label="目标环境" :options="envOptions" direction="horizontal" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `''` | 当前值（`v-model`） |
| `options` | `Array<{ value, label, note?, disabled? }>` | `[]` | 选项列表 |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | 排列方向 |

## YDatePicker 日期选择

<div class="jy-demo">
<div class="jy-demo-stack" style="max-width: 260px;">
<YDatePicker v-model="date" label="发布日期" clearable />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 日期（`YYYY-MM-DD`） |
| `clearable` | `boolean` | `false` | 显示清空按钮 |
| `size` | `'sm' \| 'md'` | `'md'` | 高度预设 |
| `disabled` | `boolean` | `false` | 禁用选择 |

## YColorPicker 颜色选择

<div class="jy-demo">
<YColorPicker v-model="color" label="主题色" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `'#0052d9'` | Hex 颜色值（`v-model`） |
| `presets` | `string[]` | 12 色 | 预设色板数组 |
| `size` | `'sm' \| 'md'` | `'md'` | 高度预设 |

## YTimePicker 时间选择

<div class="jy-demo">
<div style="max-width: 220px;">
<YTimePicker v-model="timeVal" label="选择时间" clearable />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | 时间字符串（`HH:mm` / `HH:mm:ss`） |
| `showSeconds` | `boolean` | `false` | 显示秒列 |
| `clearable` | `boolean` | `false` | 显示清空按钮 |

## YSlider 滑块

<div class="jy-demo">
<div style="max-width: 320px;">
<YSlider v-model="sliderVal" :min="0" :max="100" label="数值" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | `0` | 当前值 |
| `min / max / step` | `number` | `0 / 100 / 1` | 范围与步长 |

## YTagInput 标签输入

<div class="jy-demo">
<div style="max-width: 360px;">
<YTagInput v-model="tagValues" label="关键词" :max="6" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string[]` | `[]` | 标签数组 |
| `max` | `number` | `0` | 最大数量（0 不限） |

## YTransfer 穿梭框

<div class="jy-demo">
<YTransfer v-model="transferVal" :items="transferItems" :titles="['可选', '已选']" filterable />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `Array<string \| number>` | `[]` | 右侧已选键数组 |
| `items` | `Array<{ key, label, description?, disabled? }>` | `[]` | 数据源列表 |
| `titles` | `[string, string]` | `['Available', 'Selected']` | 左右两栏标题 |
| `filterable` | `boolean` | `false` | 显示搜索框 |

## YCascader 级联选择

<div class="jy-demo">
<div style="max-width: 280px;">
<YCascader v-model="cascaderVal" :options="cascaderOpts" label="所在地区" clearable />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `Array<string \| number>` | `[]` | 选中值路径 |
| `options` | `Array<{ value, label, disabled?, children? }>` | `[]` | 多级树形选项 |
| `separator` | `string` | `' / '` | 路径分隔符 |
| `clearable / disabled` | `boolean` | `false` | 清空按钮与禁用 |
