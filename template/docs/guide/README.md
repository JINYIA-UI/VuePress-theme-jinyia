# Getting Started

This template uses VuePress 2 and `@jinyia-ui/vuepress-theme-jinyia`, defaulting to English (`/`) with Chinese (`/zh/`) available from the language dropdown in the header. Pass `--minimal` when scaffolding if you only want the home page and guide.

## Requirements

- Node.js `>= 18`
- Vue `^3.4.0`

## Install `@jinyia-ui/ui`

```bash
# npm
npm install @jinyia-ui/ui

# pnpm
pnpm add @jinyia-ui/ui

# yarn
yarn add @jinyia-ui/ui
```

## Global & On-demand Usage

### Global plugin

```js
// main.js
import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')
```

### On demand

```vue
<script setup>
import { ref } from 'vue'
import { YButton, YInput, YSwitch } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const name = ref('')
const alerts = ref(true)
</script>

<template>
  <YInput v-model="name" label="Name" clearable />
  <YSwitch v-model="alerts" label="Notifications" show-label />
  <YButton>Save</YButton>
</template>
```

## Toast Notifications

Mount `<YToastHost />` once at the root (already mounted by the VuePress theme), then call `pushToast()`:

```js
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: 'Saved',
  message: 'Changes are live.',
  tone: 'success',
})
```

## Theming & Dark Mode

```css
:root {
  --accent: #0052d9;
  --accent-hover: #366ef4;
  --button-primary: #0052d9;
  --button-primary-hover: #366ef4;
}
```

Use `useAppearance().toggleTheme()` or set `<html data-theme="night">`.

## Scaffold a New Docs Site

```bash
npm create @jinyia-ui/docs my-docs
# or
pnpm create @jinyia-ui/docs my-docs

cd my-docs
npm install
npm run dev
```

Inside an existing project:

```bash
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init
```

## Logo & Favicon

Replace these two files to use your own brand mark:

- `docs/.vuepress/public/mark.png`
- `docs/.vuepress/public/favicon.png`

## Build & Deploy

```bash
npm run dev
npm run build   # outputs static files to docs/.vuepress/dist
```
