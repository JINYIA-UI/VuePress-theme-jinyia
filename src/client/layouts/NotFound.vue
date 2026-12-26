<script setup>
import { useRouter } from 'vuepress/client'
import { YAppShell, YButton, YEmpty } from '@jinyia-ui/ui'

const router = useRouter()
const themeOptions = typeof __JINYIA_THEME_OPTIONS__ !== 'undefined' ? __JINYIA_THEME_OPTIONS__ : {}
</script>

<template>
  <YAppShell
    :brand="themeOptions.brand || 'JINYIA UI'"
    :logo="themeOptions.logo"
    :show-theme-toggle="themeOptions.darkMode !== false"
  >
    <div class="jy-vp-not-found">
      <YEmpty
        title="404"
        :description="themeOptions.notFoundText || 'Page not found'"
      >
        <template #action>
          <YButton @click="router.push('/')">
            {{ themeOptions.backToHome || 'Back to home' }}
          </YButton>
        </template>
      </YEmpty>
    </div>
  </YAppShell>
</template>
