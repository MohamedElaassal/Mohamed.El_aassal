<template>
  <section id="experience" class="section-block px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl">
      <div class="section-header flex items-baseline justify-between gap-4">
        <h2 class="section-heading">{{ languageStore.t('experience.snapshotTitle') }}</h2>
        <router-link to="/experience" class="section-link">
          {{ languageStore.t('experience.openFullTimeline') }}
        </router-link>
      </div>

      <div>
        <article
          v-for="key in experienceOrder"
          :key="key"
          class="timeline-entry"
        >
          <div class="timeline-date">{{ formatPeriod(key) }}</div>
          <div>
            <h3 class="timeline-title">
              {{ languageStore.t(`experience.items.${key}.title`) }}
              <span class="text-portfolio-muted font-normal"> · </span>
              {{ languageStore.t(`experience.items.${key}.company`) }}
            </h3>
            <p class="timeline-category">
              {{ languageStore.t(`experience.items.${key}.type`) }}
            </p>
            <ul class="mt-4 space-y-2">
              <li
                v-for="(desc, i) in getDescription(key)"
                :key="i"
                class="flex items-start gap-2 text-sm text-portfolio-ink/80 dark:text-portfolio-cream/80 leading-relaxed"
              >
                <span class="w-1 h-1 rounded-full bg-portfolio-ink dark:bg-portfolio-cream mt-2 shrink-0"></span>
                <span>{{ desc }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const experienceOrder = ['orange', 'bigwall', 'tachy', 'solving']

const getDescription = (key: string): string[] => {
  const desc = languageStore.lookup(`experience.items.${key}.description`)
  return typeof desc === 'string' ? [] : (desc as string[])
}

const formatPeriod = (key: string): string => {
  return languageStore.t(`experience.items.${key}.period`).toUpperCase()
}
</script>
