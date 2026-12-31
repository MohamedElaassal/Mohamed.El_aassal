<template>
  <div
    id="portfolio"
    class="relative min-h-screen portfolio-grid transition-colors duration-300"
    :class="{ light: !themeStore.isDark }"
  >
    <PulseLoader v-if="showInitialLoader" :fullscreen="true" :overlay="true" label="Loading" />

    <CursorTrail :colors="cursorColors" />
    <BackToTop />

    <div class="relative z-10" :aria-busy="showInitialLoader ? 'true' : 'false'">
      <TheNavigation />

      <main>
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import TheNavigation from './components/TheNavigation.vue'
import { useThemeStore } from './stores/theme'
import { useLanguageStore } from '@/stores/language'
import PulseLoader from '@/components/PulseLoader.vue'
import CursorTrail from '@/components/CursorTrail.vue'
import BackToTop from '@/components/BackToTop.vue'

const themeStore = useThemeStore()
const languageStore = useLanguageStore()

const showInitialLoader = ref(true)

const cursorColors = computed(() =>
  themeStore.isDark
    ? ['#E8943A', '#C4782A', '#F5B563']
    : ['#6B7C3E', '#8B9A5A', '#A3B06E'],
)

onMounted(() => {
  themeStore.initTheme()
  languageStore.initLanguage()
  const persisted = localStorage.getItem('visited')
  const minSplashMs = 900
  const timer = setTimeout(() => {
    showInitialLoader.value = false
    if (!persisted) localStorage.setItem('visited', 'true')
  }, minSplashMs)
  window.addEventListener('beforeunload', () => clearTimeout(timer))
})
</script>
