<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-portfolio-ink/60 dark:bg-black/70"
        @click.self="closeModal"
      >
        <Transition
          enter-active-class="transition-all duration-200 ease-out"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 translate-y-2"
        >
          <div
            v-if="isOpen"
            class="relative w-full max-w-3xl max-h-[90vh] bg-portfolio-cream dark:bg-portfolio-surface border border-portfolio-border dark:border-portfolio-border-dark overflow-hidden flex flex-col"
          >
            <!-- Header -->
            <div class="shrink-0 p-6 lg:p-8 border-b border-portfolio-border dark:border-portfolio-border-dark">
              <button
                @click="closeModal"
                class="absolute top-5 right-5 text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream text-xl leading-none transition-colors"
                :aria-label="t('projects.modal.close')"
              >
                ×
              </button>

              <h2 class="section-heading pr-10 mb-4">
                {{ project.title[currentLanguage] }}
              </h2>

              <div class="flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono uppercase tracking-wider text-portfolio-muted">
                <span>{{ project.date }}</span>
                <span>{{ project.role[currentLanguage] }}</span>
                <span>{{ project.type[currentLanguage] }}</span>
              </div>
            </div>

            <!-- Content -->
            <div class="overflow-y-auto flex-1 p-6 lg:p-8 space-y-8">
              <!-- Screenshots -->
              <div v-if="project.images?.length">
                <p class="mono-label mb-4">{{ t('projects.modal.screenshots') }}</p>
                <div class="grid grid-cols-2 gap-3">
                  <img
                    v-for="(image, index) in project.images"
                    :key="index"
                    :src="toPublic(image)"
                    :alt="`${project.title[currentLanguage]} — ${index + 1}`"
                    class="w-full h-28 object-cover border border-portfolio-border dark:border-portfolio-border-dark"
                    loading="lazy"
                    @error="handleImageError"
                  />
                </div>
              </div>

              <!-- Description -->
              <div>
                <p class="mono-label mb-3">{{ t('projects.modal.detailedDescription') }}</p>
                <p class="text-sm text-portfolio-ink/80 dark:text-portfolio-cream/80 leading-relaxed">
                  {{ project.detailedDescription[currentLanguage] }}
                </p>
              </div>

              <!-- Features -->
              <div>
                <p class="mono-label mb-3">{{ t('projects.modal.mainFeatures') }}</p>
                <ul class="space-y-2">
                  <li
                    v-for="feature in project.features[currentLanguage]"
                    :key="feature"
                    class="flex items-start gap-2 text-sm text-portfolio-ink/80 dark:text-portfolio-cream/80 leading-relaxed"
                  >
                    <span class="w-1 h-1 rounded-full bg-portfolio-accent dark:bg-portfolio-accent-dark mt-2 shrink-0"></span>
                    <span>{{ feature }}</span>
                  </li>
                </ul>
              </div>

              <!-- Technologies -->
              <div>
                <p class="mono-label mb-3">{{ t('projects.modal.technologiesUsed') }}</p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tech in project.technologies"
                    :key="tech"
                    class="skill-pill"
                    :style="getSkillStyle(tech)"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>

              <!-- Links -->
              <div class="flex flex-wrap gap-3 pt-2 border-t border-portfolio-border dark:border-portfolio-border-dark">
                <a
                  v-if="project.githubUrl && project.githubUrl !== '#'"
                  :href="project.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-minimal"
                >
                  {{ t('projects.viewCode') }}
                </a>
                <a
                  v-if="project.mediumUrl && project.mediumUrl !== '#'"
                  :href="project.mediumUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-minimal"
                >
                  {{ t('projects.readArticle') }}
                </a>
                <a
                  v-if="project.demoUrl && project.demoUrl !== '#'"
                  :href="project.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-submit !w-auto !px-5 !py-2"
                >
                  {{ t('projects.viewProject') }}
                </a>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useLanguageStore } from '@/stores/language'
import type { Project } from '@/data/projects'

interface Props {
  project: Project
  isOpen: boolean
}

defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

const { t, currentLanguage } = useLanguageStore()

const skillColors: Record<string, { border: string; text: string; bg: string }> = {
  GCP: { border: '#3B82F6', text: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  Terraform: { border: '#8B5CF6', text: '#8B5CF6', bg: 'rgba(139,92,246,0.08)' },
  'GitHub Actions': { border: '#6366F1', text: '#6366F1', bg: 'rgba(99,102,241,0.08)' },
  Docker: { border: '#3B82F6', text: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  'Docker Compose': { border: '#14B8A6', text: '#14B8A6', bg: 'rgba(20,184,166,0.08)' },
  MySQL: { border: '#F97316', text: '#F97316', bg: 'rgba(249,115,22,0.08)' },
  'Express.js': { border: '#22C55E', text: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
  React: { border: '#06B6D4', text: '#06B6D4', bg: 'rgba(6,182,212,0.08)' },
  Python: { border: '#EAB308', text: '#EAB308', bg: 'rgba(234,179,8,0.08)' },
  'Vue.js': { border: '#22C55E', text: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
  Laravel: { border: '#EF4444', text: '#EF4444', bg: 'rgba(239,68,68,0.08)' },
  Kubernetes: { border: '#3B82F6', text: '#3B82F6', bg: 'rgba(59,130,246,0.08)' },
  AWS: { border: '#F97316', text: '#F97316', bg: 'rgba(249,115,22,0.08)' },
}

const defaultSkillStyle = { border: '#6B7C3E', text: '#6B7C3E', bg: 'rgba(107,124,62,0.08)' }

const getSkillStyle = (skill: string) => {
  const c = skillColors[skill] || defaultSkillStyle
  return { borderColor: c.border, color: c.text, backgroundColor: c.bg }
}

const closeModal = () => emit('close')

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'favicon.ico'
}

const toPublic = (path: string) => (path?.startsWith('/') ? path.slice(1) : path)
</script>
