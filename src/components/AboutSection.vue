<template>
  <section id="about" class="section-block px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl">
      <!-- Section Header -->
      <div class="section-header">
        <h2 class="section-heading mb-3">{{ languageStore.t('about.title') }}</h2>
        <p class="text-sm text-portfolio-muted leading-relaxed max-w-2xl">
          {{ languageStore.t('about.description') }}
        </p>
      </div>

      <!-- Tab Navigation : text only, no icons -->
      <div class="flex flex-wrap gap-x-6 gap-y-2 mb-10 border-b border-portfolio-border dark:border-portfolio-border-dark pb-4">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="text-sm font-medium uppercase tracking-wide transition-colors pb-1 border-b-2 -mb-[17px]"
          :class="
            activeTab === tab.id
              ? 'text-portfolio-accent dark:text-portfolio-accent-dark border-portfolio-accent dark:border-portfolio-accent-dark'
              : 'text-portfolio-muted border-transparent hover:text-portfolio-ink dark:hover:text-portfolio-cream'
          "
        >
          {{ languageStore.t(`about.tabs.${tab.id}`) }}
        </button>
      </div>

      <!-- Tab Content -->
      <div class="min-h-[200px]">
        <!-- Who I Am -->
        <div v-if="activeTab === 'whoIAm'">
          <h3 class="subsection-heading">{{ languageStore.t('about.whoIAm.title') }}</h3>
          <p class="text-sm text-portfolio-ink/80 dark:text-portfolio-cream/80 leading-relaxed">
            {{ languageStore.t('about.whoIAm.description') }}
          </p>
        </div>

        <!-- Education -->
        <div v-else-if="activeTab === 'education'">
          <article
            v-for="key in educationOrder"
            :key="key"
            class="timeline-entry"
          >
            <div class="timeline-date">
              {{ formatYear(key) }}
            </div>
            <div>
              <h4 class="timeline-title">
                {{ languageStore.t(`about.education.items.${key}.title`) }}
              </h4>
              <p class="timeline-category">
                {{ languageStore.t(`about.education.items.${key}.school`) }}
              </p>
            </div>
          </article>
        </div>

        <!-- Interests -->
        <div v-else-if="activeTab === 'interests'">
          <h3 class="subsection-heading">{{ languageStore.t('about.interests.title') }}</h3>
          <ul class="space-y-2">
            <li
              v-for="(interest, index) in interests"
              :key="index"
              class="flex items-start gap-2 text-sm text-portfolio-ink/80 dark:text-portfolio-cream/80"
            >
              <span class="text-portfolio-muted font-mono">—</span>
              <span>{{ interest }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()

const tabs = [
  { id: 'whoIAm' },
  { id: 'education' },
  { id: 'interests' },
]

const activeTab = ref('whoIAm')
const educationOrder = ['current', 'previous', 'bachelor']

const formatYear = (key: string): string => {
  return languageStore.t(`about.education.items.${key}.year`).toUpperCase()
}

const interests = computed<string[]>(() => {
  const raw = languageStore.lookup('about.interests.list')
  if (raw === 'about.interests.list') return []
  if (Array.isArray(raw)) return raw as unknown as string[]
  return (raw as string).split(',').map((s) => s.trim()).filter(Boolean)
})
</script>
