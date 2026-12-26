# 安装与上手

本模板基于 VuePress 2 与 `@jinyia-ui/vuepress-theme-jinyia` 构建，默认语言为英文（`/`），右上角下拉框可切换到简体中文（`/zh/`）。加 `--minimal` 可生成仅含首页和指南的精简版。

## 环境要求

- Node.js `>= 18`
- Vue `^3.4.0`

## 安装组件库

```bash
# npm
npm install @jinyia-ui/ui

# pnpm
pnpm add @jinyia-ui/ui

# yarn
yarn add @jinyia-ui/ui
```

## 全量注册与按需引入

### 全量注册

```js
// main.js
import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')
```

### 按需引入

```vue
<script setup>
import { ref } from 'vue'
import { YButton, YInput, YSwitch } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const name = ref('')
const alerts = ref(true)
</script>

<template>
  <YInput v-model="name" label="名称" clearable />
  <YSwitch v-model="alerts" label="接收通知" show-label />
  <YButton>保存</YButton>
</template>
```

## 消息提示

VuePress 主题已默认挂载 `<YToastHost />`，直接调用 `pushToast()`：

```js
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: '已保存',
  message: '修改已生效。',
  tone: 'success',
})
```

## 主题与深色模式

```css
:root {
  --accent: #0052d9;
  --accent-hover: #366ef4;
  --button-primary: #0052d9;
  --button-primary-hover: #366ef4;
}
```

可通过 `useAppearance().toggleTheme()` 或设置 `<html data-theme="night">` 切换深色模式。

## 脚手架命令

```bash
npm create @jinyia-ui/docs my-docs
# 或
pnpm create @jinyia-ui/docs my-docs

cd my-docs
npm install
npm run dev
```

已有目录内初始化：

```bash
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init
```

## 站点 Logo 与 Favicon

直接替换以下两个文件即可更换品牌图标：

- `docs/.vuepress/public/mark.png`
- `docs/.vuepress/public/favicon.png`

## 本地开发与构建发布

```bash
npm run dev
npm run build   # 构建静态文件 -> docs/.vuepress/dist
```
