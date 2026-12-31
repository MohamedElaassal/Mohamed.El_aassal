<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <button
      v-if="isVisible"
      type="button"
      class="fixed bottom-6 right-6 z-40 w-11 h-11 flex items-center justify-center border border-portfolio-border dark:border-portfolio-border-dark bg-portfolio-cream dark:bg-portfolio-surface-elevated text-portfolio-ink dark:text-portfolio-cream hover:border-portfolio-accent dark:hover:border-portfolio-accent-dark hover:text-portfolio-accent dark:hover:text-portfolio-accent-dark shadow-sm transition-colors"
      :aria-label="label"
      :title="label"
      @click="scrollToTop"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const isVisible = ref(false)
const SCROLL_THRESHOLD = 280

const label = computed(() => languageStore.t('footer.backToTop'))

const onScroll = () => {
  isVisible.value = window.scrollY > SCROLL_THRESHOLD
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
