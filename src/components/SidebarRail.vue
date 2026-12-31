<template>
  <aside
    class="hidden xl:block w-52 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-portfolio-border dark:border-portfolio-border-dark px-6 py-10"
  >
    <p class="mono-label mb-5">{{ languageStore.t('nav.jumpRail') }}</p>
    <nav class="space-y-1">
      <button
        v-for="item in railItems"
        :key="item.id"
        @click="scrollTo(item.id)"
        class="rail-link w-full text-left"
        :class="{ 'rail-link-active': activeSection === item.id }"
      >
        <span class="text-portfolio-muted mr-1">—</span>{{ languageStore.t(item.label) }}
      </button>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const activeSection = ref('home')

const railItems = [
  { id: 'home', label: 'nav.home' },
  { id: 'about', label: 'nav.about' },
  { id: 'experience', label: 'nav.experience' },
  { id: 'projects', label: 'nav.projects' },
  { id: 'skills', label: 'nav.skills' },
  { id: 'events', label: 'nav.events' },
  { id: 'writing', label: 'nav.writing' },
  { id: 'contact', label: 'nav.contact' },
]

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id
        }
      }
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
  )
  railItems.forEach(({ id }) => {
    const el = document.getElementById(id)
    if (el) observer!.observe(el)
  })
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
