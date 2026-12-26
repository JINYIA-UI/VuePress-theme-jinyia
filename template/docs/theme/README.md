<script setup>
import { useAppearance } from '@jinyia-ui/ui'

const { theme, toggleTheme } = useAppearance()

const lightSwatches = [
  { name: '主色', token: '--accent', hex: '#0052d9' },
  { name: '悬停', token: '--accent-hover', hex: '#366ef4' },
  { name: '浅底', token: '--accent-soft', hex: '#f2f3ff' },
  { name: '页面背景', token: '--bg', hex: '#f5f7fb' },
  { name: '卡片表面', token: '--surface', hex: '#ffffff' },
  { name: '主文字', token: '--text', hex: '#141926' },
  { name: '次文字', token: '--text-2', hex: '#4b5563' },
  { name: '边框', token: '--border', hex: '#e5e9f2' },
]

const darkSwatches = [
  { name: '主色', token: '--accent', hex: '#4582e6' },
  { name: '悬停', token: '--accent-hover', hex: '#699ef5' },
  { name: '浅底', token: '--accent-soft', hex: '#17274d' },
  { name: '页面背景', token: '--bg', hex: '#0f141e' },
  { name: '卡片表面', token: '--surface', hex: '#161e2e' },
  { name: '主文字', token: '--text', hex: '#f1f5f9' },
  { name: '次文字', token: '--text-2', hex: '#b2bfd2' },
  { name: '边框', token: '--border', hex: '#263247' },
]
</script>

# 颜色与圆角

主色采用腾讯蓝（浅色 `#0052D9`，深色 `#4582e6`），所有颜色和圆角通过 CSS 变量暴露，可在全局样式中直接覆盖。

## 外观切换

<div class="jy-demo">
<div class="jy-demo-row">
<YButton size="sm" @click="toggleTheme">{{ theme === 'paper' ? '切换到深色' : '切换到浅色' }}</YButton>
<YBadge tone="info" size="sm">当前：{{ theme === 'paper' ? '浅色 (paper)' : '深色 (night)' }}</YBadge>
</div>
</div>

## 浅色色板

<div class="jy-swatch-grid">
<div v-for="item in lightSwatches" :key="item.token" class="jy-swatch">
<div class="jy-swatch__chip" :style="{ background: item.hex }" />
<div class="jy-swatch__meta">
<strong>{{ item.name }}</strong>
<span>{{ item.token }}</span>
<span>{{ item.hex }}</span>
</div>
</div>
</div>

## 深色色板

<div class="jy-swatch-grid">
<div v-for="item in darkSwatches" :key="item.token" class="jy-swatch">
<div class="jy-swatch__chip" :style="{ background: item.hex }" />
<div class="jy-swatch__meta">
<strong>{{ item.name }}</strong>
<span>{{ item.token }}</span>
<span>{{ item.hex }}</span>
</div>
</div>
</div>

## 常用变量表

| 变量名 | 浅色默认值 | 深色默认值 | 说明 |
| --- | --- | --- | --- |
| `--accent` | `#0052d9` | `#4582e6` | 强调色、链接与激活指示器 |
| `--accent-hover` | `#366ef4` | `#699ef5` | 强调色悬停态 |
| `--accent-ink` | `#003cab` | `#8ab4f8` | 浅底上的文字强调色 |
| `--accent-soft` | `#f2f3ff` | `#17274d` | 选中背景、浅色标签底色 |
| `--button-primary` | `#0052d9` | `#4582e6` | 主按钮背景 |
| `--bg` | `#f5f7fb` | `#0f141e` | 页面背景 |
| `--surface` | `#ffffff` | `#161e2e` | 卡片与顶栏表面 |
| `--surface-2` | `#f2f4f8` | `#1e283b` | 代码块与次级背景 |
| `--text` | `#141926` | `#f1f5f9` | 主文字 |
| `--text-2` | `#4b5563` | `#b2bfd2` | 正文与说明文字 |
| `--border` | `#e5e9f2` | `#263247` | 常规边框 |

## 圆角预设

| 变量名 | 默认值 | 用途 |
| --- | --- | --- |
| `--radius-sm` | `10px` | 小标签、徽章与下拉项 |
| `--radius-md` | `14px` | 输入框、代码块与演示容器 |
| `--radius-lg` | `20px` | 卡片、弹窗与布局容器 |

## 覆盖示例

在 `@jinyia-ui/ui/style.css` 之后引入自定义样式文件：

```css
:root {
  --accent: #0052d9;
  --accent-hover: #366ef4;
  --button-primary: #0052d9;
  --button-primary-hover: #366ef4;
  --radius-md: 12px;
}

:root[data-theme="night"] {
  --accent: #4582e6;
  --accent-hover: #699ef5;
}
```
