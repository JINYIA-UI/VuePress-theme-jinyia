<script setup>
import { ref } from 'vue'

const activeTab = ref('overview')
const tabItems = [
  { value: 'overview', label: '概览' },
  { value: 'api', label: 'API' },
  { value: 'changelog', label: '更新记录' },
]

const tags = ref(['Vue 3', 'Tencent Blue', 'CSS Vars'])
function removeTag(index) {
  tags.value.splice(index, 1)
}
const period = ref('week')
const periodOpts = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
]
</script>

# 基础组件

包含 `YButton`、`YTabs`、`YBadge`、`YTag`、`YAvatar`、`YDivider`、`YKbd` 与 `YSegmented` 共 8 个基础组件。

## YButton 按钮

<div class="jy-demo">
<div class="jy-demo-row">
<YButton>主按钮</YButton>
<YButton variant="outline">描边</YButton>
<YButton variant="paper">次级</YButton>
<YButton variant="quiet">文本</YButton>
<YButton variant="danger">危险</YButton>
<YButton loading>加载中</YButton>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'ink' \| 'outline' \| 'paper' \| 'quiet' \| 'danger'` | `'ink'` | 按钮样式 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸 |
| `loading` | `boolean` | `false` | 加载态并禁止点击 |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `block` | `boolean` | `false` | 宽度撑满容器 |

## YTabs 分段标签

<div class="jy-demo">
<div class="jy-demo-stack">
<YTabs v-model="activeTab" :items="tabItems" label="示例切换" />
<p class="jy-demo-note">当前选中：{{ activeTab }}</p>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `—` | 当前值（`v-model`） |
| `items` | `Array<{ value, label, meta?, disabled? }>` | `—` | 选项卡列表 |
| `label` | `string` | `'Tabs'` | 无障碍标签 |

## YBadge 状态标签

<div class="jy-demo">
<div class="jy-demo-row">
<YBadge tone="neutral">默认</YBadge>
<YBadge tone="info">进行中</YBadge>
<YBadge tone="success">已完成</YBadge>
<YBadge tone="warning">待确认</YBadge>
<YBadge tone="danger">异常</YBadge>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tone` | `'ink' \| 'cinnabar' \| 'moss' \| 'ochre' \| 'indigo'` | `'ink'` | 配色（兼容 `neutral`/`danger`/`success`/`warning`/`info`） |
| `size` | `'sm' \| 'md'` | `'md'` | 尺寸 |

## YTag 标签芯片

<div class="jy-demo">
<div class="jy-demo-row">
<YTag v-for="(tag, idx) in tags" :key="tag" tone="info" closable @close="removeTag(idx)">{{ tag }}</YTag>
<YButton v-if="tags.length < 3" variant="outline" size="sm" @click="tags = ['Vue 3', 'Tencent Blue', 'CSS Vars']">重置标签</YButton>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'info'` | 配色 |
| `size` | `'sm' \| 'md'` | `'md'` | 尺寸 |
| `closable` | `boolean` | `false` | 显示关闭按钮 |

## YAvatar 头像

<div class="jy-demo">
<div class="jy-demo-row">
<YAvatar name="Lin Wei" size="sm" />
<YAvatar name="Chen Yu" size="md" />
<YAvatar name="Jinyia UI" size="lg" shape="rounded" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | `''` | 图片地址 |
| `name` | `string` | `''` | 无图时生成首字母 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32px / 40px / 48px |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | 圆形或圆角矩形 |

## YDivider 分割线

<div class="jy-demo">
<div class="jy-demo-stack">
<YDivider label="分组说明" />
<div class="jy-demo-row">
<span>文本 A</span>
<YDivider direction="vertical" />
<span>文本 B</span>
</div>
<YDivider dashed align="left" label="虚线分割" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` | 方向 |
| `label` | `string` | `''` | 水平分割线文字 |
| `align` | `'left' \| 'center' \| 'right'` | `'center'` | 文字位置 |
| `dashed` | `boolean` | `false` | 虚线样式 |

## YKbd 快捷键

<div class="jy-demo">
<div class="jy-demo-row">
<YKbd>Ctrl</YKbd>
<span>+</span>
<YKbd>K</YKbd>
<YDivider direction="vertical" />
<YKbd size="sm">Esc</YKbd>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md'` | `'md'` | 按键尺寸 |

## YSegmented 分段控制器

<div class="jy-demo">
<YSegmented v-model="period" :options="periodOpts" label="周期切换" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `''` | 当前选中值 |
| `options` | `Array<string \| { value, label, disabled? }>` | `[]` | 选项列表 |
| `size` | `'sm' \| 'md'` | `'md'` | 高度预设 |
| `block / disabled` | `boolean` | `false` | 撑满宽度或禁用 |
