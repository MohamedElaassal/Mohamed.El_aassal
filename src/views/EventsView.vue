<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
    <div class="border-b border-portfolio-border dark:border-portfolio-border-dark pb-8 mb-8">
      <router-link to="/#events" class="section-link text-xs mb-6 inline-block">
        ← {{ languageStore.t('events.backToOverview') }}
      </router-link>
      <h1 class="section-heading mb-3">{{ languageStore.t('events.fullTitle') }}</h1>
      <p class="text-portfolio-muted max-w-2xl">{{ languageStore.t('events.subtitle') }}</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-16">
      <aside class="hidden lg:block">
        <p class="mono-label mb-4">{{ languageStore.t('events.eventIndex') }}</p>
        <nav class="relative pl-4 border-l border-portfolio-border dark:border-portfolio-border-dark">
          <button
            v-for="event in events"
            :key="event.id"
            @click="scrollToEvent(event.id)"
            class="relative block w-full text-left py-2 pl-4 text-sm transition-colors"
            :class="
              activeEvent === event.id
                ? 'text-portfolio-ink dark:text-portfolio-cream font-medium'
                : 'text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream'
            "
          >
            <span
              class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[17px] w-3 h-px bg-portfolio-border dark:bg-portfolio-border-dark"
              :class="activeEvent === event.id ? '!w-5 !bg-portfolio-accent dark:!bg-portfolio-accent-dark' : ''"
            ></span>
            <span class="underline underline-offset-2 decoration-portfolio-border dark:decoration-portfolio-border-dark">
              {{ event.name }}
            </span>
            <span class="block text-xs text-portfolio-muted mt-0.5 font-mono">
              ({{ event.date }})
            </span>
          </button>
        </nav>
      </aside>

      <div>
        <article
          v-for="event in events"
          :key="event.id"
          :id="`event-${event.id}`"
          class="timeline-entry scroll-mt-24"
        >
          <div class="timeline-date">{{ event.date }}</div>
          <div>
            <h2 class="timeline-title">{{ event.name }}</h2>
            <p class="timeline-category">{{ event.category }}</p>
            <ul class="mt-4 space-y-2">
              <li
                v-for="(point, i) in event.points"
                :key="i"
                class="flex items-start gap-2 text-sm text-portfolio-ink/80 dark:text-portfolio-cream/80 leading-relaxed"
              >
                <span class="w-1 h-1 rounded-full bg-portfolio-ink dark:bg-portfolio-cream mt-2 shrink-0"></span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const activeEvent = ref('')

type EventItem = {
  id: string
  date: string
  name: string
  category: string
  points: string[]
}

const events = computed(() => {
  const items = languageStore.lookup('events.items')
  if (typeof items === 'string') return [] as EventItem[]
  return items as EventItem[]
})

const scrollToEvent = (id: string) => {
  const el = document.getElementById(`event-${id}`)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  activeEvent.value = id
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (events.value.length) activeEvent.value = events.value[0].id

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeEvent.value = entry.target.id.replace('event-', '')
        }
      }
    },
    { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
  )

  events.value.forEach((event) => {
    const el = document.getElementById(`event-${event.id}`)
    if (el) observer!.observe(el)
  })
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
