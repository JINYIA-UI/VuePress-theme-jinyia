<script setup>
import { ref } from 'vue'
import { pushToast } from '@jinyia-ui/ui'

const dialogOpen = ref(false)
const drawerOpen = ref(false)
const cmdOpen = ref(false)
const cmdGroups = [
  {
    title: '导航',
    items: [
      { id: 'guide', label: '安装与上手', shortcut: 'G' },
      { id: 'theme', label: '颜色与圆角', shortcut: 'T' },
    ],
  },
]

const menuItems = [
  { key: 'edit', label: '编辑配置', note: 'E' },
  { key: 'dup', label: '复制链接' },
  { key: 'sep', divider: true },
  { key: 'del', label: '删除', danger: true },
]

function onMenuSelect(item) {
  pushToast({ title: `已点击：${item.label}`, tone: item.danger ? 'warning' : 'info', duration: 2200 })
}

function triggerToast(tone) {
  const titles = {
    success: '已保存修改',
    info: '同步提示',
    warning: '请检查参数',
  }
  pushToast({ title: titles[tone], message: '悬停通知时暂停倒计时。', tone })
}
</script>

# 弹窗与提示

包含 `YDialog`、`YDrawer`、`YPopover`、`YDropdown`、`YTooltip`、`YToastHost`、`YCommandPalette` 与 `YContextMenu` 共 8 个浮层与通知组件。

## YDialog 弹窗

<div class="jy-demo">
<YButton size="sm" @click="dialogOpen = true">打开弹窗</YButton>
<ClientOnly>
<YDialog v-model="dialogOpen" title="确认发布" eyebrow="发布" size="sm">
<p class="jy-demo-note">构建完成后会将 docs/.vuepress/dist 作为静态目录输出。</p>
<template #footer>
<YButton variant="outline" size="sm" @click="dialogOpen = false">取消</YButton>
<YButton size="sm" @click="dialogOpen = false">确认</YButton>
</template>
</YDialog>
</ClientOnly>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | 显示状态（`v-model`） |
| `title / eyebrow` | `string` | `''` | 标题与顶部标签 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 400 / 520 / 680px |
| `closeOnOverlay / closeOnEsc` | `boolean` | `true` | 点击遮罩或 Esc 关闭 |

## YDrawer 抽屉

<div class="jy-demo">
<YButton variant="outline" size="sm" @click="drawerOpen = true">打开右侧抽屉</YButton>
<ClientOnly>
<YDrawer v-model="drawerOpen" title="站点配置" side="right" size="sm">
<p class="jy-demo-note">可以在抽屉内放置筛选表单、详情面板或移动端导航。</p>
<template #footer>
<YButton size="sm" @click="drawerOpen = false">关闭</YButton>
</template>
</YDrawer>
</ClientOnly>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | 显示状态（`v-model`） |
| `side` | `'right' \| 'left'` | `'right'` | 展开方向 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 340 / 440 / 600px |

## YPopover 气泡卡片

<div class="jy-demo">
<ClientOnly>
<YPopover title="快捷说明" placement="bottom">
<YButton variant="outline" size="sm">点击弹出</YButton>
<template #content="{ close }">
<div class="jy-demo-stack">
<p class="jy-demo-note">靠近视口边缘时自动调整弹出方向。</p>
<YButton size="sm" @click="close">知道了</YButton>
</div>
</template>
</YPopover>
</ClientOnly>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | 首选方向 |
| `width` | `string` | `'260px'` | 卡片宽度 |

## YDropdown 操作菜单

<div class="jy-demo">
<ClientOnly>
<YDropdown :items="menuItems" @select="onMenuSelect">
<YButton variant="paper" size="sm">更多操作</YButton>
</YDropdown>
</ClientOnly>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ key, label, note?, danger?, disabled?, divider? }>` | `[]` | 菜单项数组 |
| `placement` | `'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end'` | `'bottom-start'` | 对齐方向 |

## YTooltip 文字提示

<div class="jy-demo">
<div class="jy-demo-row">
<YTooltip text="显示在上方" placement="top">
<YButton variant="outline" size="sm">悬停查看</YButton>
</YTooltip>
<YTooltip text="显示在右侧" placement="right">
<YButton variant="outline" size="sm">右侧提示</YButton>
</YTooltip>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `text` | `string` | `''` | 提示内容 |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 方向 |

## YToastHost 消息提示

VuePress 主题已默认挂载 `<YToastHost />`，直接调用 `pushToast()` 即可弹出通知：

<div class="jy-demo">
<div class="jy-demo-row">
<YButton size="sm" @click="triggerToast('success')">成功提示</YButton>
<YButton variant="outline" size="sm" @click="triggerToast('info')">信息提示</YButton>
<YButton variant="outline" size="sm" @click="triggerToast('warning')">警告提示</YButton>
</div>
</div>

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | `'Notice'` | 标题 |
| `message` | `string` | `''` | 正文 |
| `tone` | `'ink' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'ink'` | 色调 |
| `duration` | `number` | `4200` | 自动关闭延迟（ms，`0` 常驻） |

## YCommandPalette 命令面板

<div class="jy-demo">
<YButton variant="outline" size="sm" @click="cmdOpen = true">打开命令面板</YButton>
<YCommandPalette v-model="cmdOpen" :groups="cmdGroups" :shortcut="false" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | 打开状态（`v-model`） |
| `groups` | `Array<{ title?, items }>` | `[]` | 分组命令列表 |
| `shortcut` | `boolean` | `true` | 是否绑定全局 `Cmd/Ctrl + K` |

## YContextMenu 右键菜单

<div class="jy-demo">
<YContextMenu :items="menuItems" @select="onMenuSelect">
<div style="padding: 24px; text-align: center; border: 1px dashed var(--border-strong); border-radius: 12px; color: var(--text-2);">在此区域点击鼠标右键</div>
</YContextMenu>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ key, label, note?, danger?, disabled?, divider? }>` | `[]` | 菜单项数组 |
| `disabled` | `boolean` | `false` | 禁用右键菜单 |
