<template>
  <section id="events" class="section-block px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl">
      <div class="section-header flex items-baseline justify-between gap-4">
        <h2 class="section-heading">{{ languageStore.t('events.snapshotTitle') }}</h2>
        <router-link to="/events" class="section-link">
          {{ languageStore.t('events.openFullEvents') }}
        </router-link>
      </div>

      <div>
        <article
          v-for="event in snapshotEvents"
          :key="event.id"
          class="timeline-entry"
        >
          <div class="timeline-date">{{ event.date }}</div>
          <div>
            <h3 class="timeline-title">{{ event.name }}</h3>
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
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const SNAPSHOT_COUNT = 3

type EventItem = {
  id: string
  date: string
  name: string
  category: string
  points: string[]
}

const allEvents = computed(() => {
  const items = languageStore.lookup('events.items')
  if (typeof items === 'string') return [] as EventItem[]
  return items as EventItem[]
})

const snapshotEvents = computed(() => allEvents.value.slice(0, SNAPSHOT_COUNT))
</script>
