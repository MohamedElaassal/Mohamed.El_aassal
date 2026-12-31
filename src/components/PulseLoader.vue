<template>
  <div
    v-if="fullscreen"
    class="fixed inset-0 z-[100] flex items-center justify-center portfolio-grid"
    :class="{ light: !isDark }"
  >
    <div
      v-if="overlay"
      class="absolute inset-0 bg-portfolio-cream/95 dark:bg-portfolio-surface/95"
    ></div>

    <div class="relative z-10 flex flex-col items-center gap-6 px-6" role="status" aria-live="polite">
      <p
        class="text-xs font-bold uppercase tracking-[0.25em] text-portfolio-ink dark:text-portfolio-cream border-b border-portfolio-muted-light dark:border-portfolio-accent-dark pb-2"
      >
        Mohamed El Aassal
      </p>

      <div class="w-40 h-px bg-portfolio-border dark:bg-portfolio-border-dark relative overflow-hidden">
        <div class="loader-bar absolute inset-y-0 bg-portfolio-accent dark:bg-portfolio-accent-dark"></div>
      </div>

      <p v-if="label" class="mono-label">{{ label }}</p>
    </div>
  </div>

  <div
    v-else
    class="inline-flex items-center gap-3"
    role="status"
    aria-live="polite"
    aria-label="Loading"
  >
    <div class="w-16 h-px bg-portfolio-border dark:bg-portfolio-border-dark relative overflow-hidden">
      <div class="loader-bar absolute inset-y-0 bg-portfolio-accent dark:bg-portfolio-accent-dark"></div>
    </div>
    <span v-if="label" class="mono-label">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useThemeStore } from '@/stores/theme'

defineProps({
  label: { type: String, default: 'Loading' },
  fullscreen: { type: Boolean, default: false },
  overlay: { type: Boolean, default: true },
})

const themeStore = useThemeStore()
const { isDark } = storeToRefs(themeStore)
</script>

<style scoped>
.loader-bar {
  width: 40%;
  animation: loader-slide 1.2s ease-in-out infinite;
}

@keyframes loader-slide {
  0% {
    left: -40%;
  }
  100% {
    left: 100%;
  }
}
</style>
