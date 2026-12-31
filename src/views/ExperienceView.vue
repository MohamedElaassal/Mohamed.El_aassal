<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
    <!-- Header -->
    <div class="border-b border-portfolio-border dark:border-portfolio-border-dark pb-8 mb-8">
      <router-link to="/" class="section-link text-xs mb-6 inline-block">
        ← {{ languageStore.t('experience.backToOverview') }}
      </router-link>
      <h1 class="section-heading mb-3">{{ languageStore.t('experience.fullTitle') }}</h1>
      <p class="text-portfolio-muted max-w-2xl">{{ languageStore.t('experience.subtitle') }}</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-16">
      <!-- Role Index -->
      <aside class="hidden lg:block">
        <p class="mono-label mb-4">{{ languageStore.t('experience.roleIndex') }}</p>
        <nav class="relative pl-4 border-l border-portfolio-border dark:border-portfolio-border-dark">
          <button
            v-for="key in experienceOrder"
            :key="key"
            @click="scrollToRole(key)"
            class="relative block w-full text-left py-2 pl-4 text-sm transition-colors"
            :class="
              activeRole === key
                ? 'text-portfolio-ink dark:text-portfolio-cream font-medium'
                : 'text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream'
            "
          >
            <span
              class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[17px] w-3 h-px bg-portfolio-border dark:bg-portfolio-border-dark"
              :class="activeRole === key ? '!w-5 !bg-portfolio-accent dark:!bg-portfolio-accent-dark' : ''"
            ></span>
            <span class="underline underline-offset-2 decoration-portfolio-border dark:decoration-portfolio-border-dark">
              {{ languageStore.t(`experience.items.${key}.company`) }}
            </span>
            <span class="block text-xs text-portfolio-muted mt-0.5 font-mono">
              ({{ languageStore.t(`experience.items.${key}.period`) }})
            </span>
          </button>
        </nav>
      </aside>

      <!-- Full Timeline -->
      <div>
        <article
          v-for="key in experienceOrder"
          :key="key"
          :id="`role-${key}`"
          class="timeline-entry scroll-mt-24"
        >
          <div class="timeline-date">
            {{ formatPeriod(key) }}
          </div>
          <div>
            <h2 class="timeline-title">
              {{ languageStore.t(`experience.items.${key}.title`) }}
              <span class="text-portfolio-muted font-normal"> · </span>
              {{ languageStore.t(`experience.items.${key}.company`) }}
            </h2>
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
            <div v-if="getSkills(key).length" class="flex flex-wrap gap-2 mt-5">
              <span
                v-for="(skill, i) in getSkills(key)"
                :key="i"
                class="skill-pill"
                :style="getSkillStyle(skill)"
              >
                {{ skill }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const experienceOrder = ['orange', 'bigwall', 'tachy', 'solving']
const activeRole = ref('orange')

const skillColors: Record<string, { border: string; text: string; bg: string }> = {
  'Spring Boot': { border: '#22C55E', text: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
  Kafka: { border: '#6366F1', text: '#6366F1', bg: 'rgba(99,102,241,0.08)' },
  PostgreSQL: { border: '#3B82F6', text: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  React: { border: '#06B6D4', text: '#06B6D4', bg: 'rgba(6,182,212,0.08)' },
  TypeScript: { border: '#3B82F6', text: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  'GitHub Actions': { border: '#6366F1', text: '#6366F1', bg: 'rgba(99,102,241,0.08)' },
  'GitLab CI': { border: '#FC6D26', text: '#FC6D26', bg: 'rgba(252,109,38,0.08)' },
  AWS: { border: '#F97316', text: '#F97316', bg: 'rgba(249,115,22,0.08)' },
  Terraform: { border: '#7B42BC', text: '#7B42BC', bg: 'rgba(123,66,188,0.08)' },
  Angular: { border: '#DD0031', text: '#DD0031', bg: 'rgba(221,0,49,0.08)' },
  Laravel: { border: '#EF4444', text: '#EF4444', bg: 'rgba(239,68,68,0.08)' },
  'Vue.js': { border: '#22C55E', text: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
  'Inertia.js': { border: '#9553E9', text: '#9553E9', bg: 'rgba(149,83,233,0.08)' },
  Docker: { border: '#3B82F6', text: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  'CI/CD': { border: '#8B5CF6', text: '#8B5CF6', bg: 'rgba(139,92,246,0.08)' },
  PHP: { border: '#6366F1', text: '#6366F1', bg: 'rgba(99,102,241,0.08)' },
  MySQL: { border: '#F97316', text: '#F97316', bg: 'rgba(249,115,22,0.08)' },
  JavaScript: { border: '#EAB308', text: '#EAB308', bg: 'rgba(234,179,8,0.08)' },
  jQuery: { border: '#0769AD', text: '#0769AD', bg: 'rgba(7,105,173,0.08)' },
  Ajax: { border: '#14B8A6', text: '#14B8A6', bg: 'rgba(20,184,166,0.08)' },
  HTML: { border: '#E34F26', text: '#E34F26', bg: 'rgba(227,79,38,0.08)' },
  CSS: { border: '#1572B6', text: '#1572B6', bg: 'rgba(21,114,182,0.08)' },
  'REST API': { border: '#14B8A6', text: '#14B8A6', bg: 'rgba(20,184,166,0.08)' },
  n8n: { border: '#F97316', text: '#F97316', bg: 'rgba(249,115,22,0.08)' },
  Git: { border: '#F05032', text: '#F05032', bg: 'rgba(240,80,50,0.08)' },
  'Cloud Computing': { border: '#3B82F6', text: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  Workshops: { border: '#8B5CF6', text: '#8B5CF6', bg: 'rgba(139,92,246,0.08)' },
  Mentoring: { border: '#14B8A6', text: '#14B8A6', bg: 'rgba(20,184,166,0.08)' },
}

const defaultSkillStyle = { border: '#6B7C3E', text: '#6B7C3E', bg: 'rgba(107,124,62,0.08)' }

const getDescription = (key: string): string[] => {
  const desc = languageStore.lookup(`experience.items.${key}.description`)
  return typeof desc === 'string' ? [] : (desc as string[])
}

const getSkills = (key: string): string[] => {
  const skills = languageStore.lookup(`experience.items.${key}.skills`)
  return typeof skills === 'string' ? [] : (skills as string[])
}

const formatPeriod = (key: string): string => {
  return languageStore.t(`experience.items.${key}.period`).toUpperCase()
}

const getSkillStyle = (skill: string) => {
  const c = skillColors[skill] || defaultSkillStyle
  return {
    borderColor: c.border,
    color: c.text,
    backgroundColor: c.bg,
  }
}

const scrollToRole = (key: string) => {
  const el = document.getElementById(`role-${key}`)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  activeRole.value = key
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeRole.value = entry.target.id.replace('role-', '')
        }
      }
    },
    { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
  )
  experienceOrder.forEach((key) => {
    const el = document.getElementById(`role-${key}`)
    if (el) observer!.observe(el)
  })
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>
