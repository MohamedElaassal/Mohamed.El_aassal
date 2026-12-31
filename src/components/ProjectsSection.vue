<template>
  <section id="projects" class="section-block px-4 sm:px-6 lg:px-8">
    <div class="max-w-6xl">
      <!-- Section Header -->
      <div class="section-header">
        <h2 class="section-heading mb-3">{{ t('projects.title') }}</h2>
        <p class="text-sm text-portfolio-muted leading-relaxed max-w-2xl">
          {{ t('projects.subtitle') }}
        </p>
      </div>

      <!-- Filters -->
      <div class="flex flex-wrap gap-3 mb-10">
        <button
          v-for="f in filters"
          :key="f.key"
          @click="activeFilter = f.key"
          class="px-4 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors"
          :class="
            activeFilter === f.key
              ? 'border-portfolio-ink dark:border-portfolio-cream text-portfolio-ink dark:text-portfolio-cream bg-white dark:bg-portfolio-surface-elevated'
              : 'border-portfolio-border dark:border-portfolio-border-dark text-portfolio-muted hover:border-portfolio-ink dark:hover:border-portfolio-cream hover:text-portfolio-ink dark:hover:text-portfolio-cream'
          "
        >
          {{ f.label }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" :key="currentLanguage">
        <article
          v-for="project in filteredProjects"
          :key="`${project.id}-${currentLanguage}`"
          class="group flex flex-col border border-portfolio-border dark:border-portfolio-border-dark bg-white dark:bg-portfolio-surface-elevated overflow-hidden transition-colors hover:border-portfolio-muted dark:hover:border-portfolio-muted"
        >
          <!-- Project Image -->
          <div class="relative h-44 overflow-hidden bg-portfolio-cream-dark dark:bg-portfolio-surface border-b border-portfolio-border dark:border-portfolio-border-dark">
            <img
              :src="toPublic(project.image)"
              :alt="project.reactiveTitle"
              width="640"
              height="360"
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
              @error="handleImageError"
            />
          </div>

          <!-- Project Content -->
          <div class="flex flex-col flex-1 p-5 space-y-3">
            <h3 class="text-base font-semibold text-portfolio-ink dark:text-portfolio-cream leading-snug">
              {{ project.reactiveTitle }}
            </h3>

            <p class="mono-label">{{ project.date }}</p>

            <p class="text-sm text-portfolio-muted leading-relaxed line-clamp-3 flex-1">
              {{ project.reactiveDescription }}
            </p>

            <!-- Technologies : colored tags only -->
            <div class="flex flex-wrap gap-1.5 pt-1">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="skill-pill cursor-default transition-opacity hover:opacity-70"
                :style="getSkillStyle(tech)"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Actions -->
            <div class="flex flex-wrap gap-3 pt-3 border-t border-portfolio-border dark:border-portfolio-border-dark">
              <button
                @click="openModal(project)"
                class="text-xs font-mono uppercase tracking-wider text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream underline underline-offset-4 transition-colors"
              >
                {{ getDetailsLabel }}
              </button>
              <a
                v-if="project.githubUrl && project.githubUrl !== '#'"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-mono uppercase tracking-wider text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream underline underline-offset-4 transition-colors"
              >
                {{ getCodeLabel }}
              </a>
              <span
                v-else
                class="text-xs font-mono uppercase tracking-wider text-portfolio-muted/50"
              >
                {{ getPrivateLabel }}
              </span>
              <a
                v-if="project.mediumUrl && project.mediumUrl !== '#'"
                :href="project.mediumUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-mono uppercase tracking-wider text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream underline underline-offset-4 transition-colors"
              >
                {{ getDemoLabel }}
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Project Modal -->
    <ProjectModal
      v-if="selectedProject"
      :project="selectedProject"
      :is-open="isModalOpen"
      @close="closeModal"
    />
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useLanguageStore } from '@/stores/language'
import { storeToRefs } from 'pinia'
import ProjectModal from './ProjectModal.vue'
import { projects, type Project } from '@/data/projects'

const languageStore = useLanguageStore()
const { currentLanguage } = storeToRefs(languageStore)
const { t } = languageStore

// Create reactive translation functions that will update when language changes
const getDetailsLabel = computed(() => t('projects.details'))
const getCodeLabel = computed(() => t('projects.code'))
const getPrivateLabel = computed(() => t('projects.private'))
const getDemoLabel = computed(() => t('projects.demo'))

const skillColors: Record<string, { border: string; text: string; bg: string }> = {
  'Next.js': { border: '#1A1A1A', text: '#1A1A1A', bg: 'transparent' },
  Prisma: { border: '#6366F1', text: '#6366F1', bg: 'transparent' },
  PostgreSQL: { border: '#3B82F6', text: '#3B82F6', bg: 'transparent' },
  Stripe: { border: '#8B5CF6', text: '#8B5CF6', bg: 'transparent' },
  Coolify: { border: '#14B8A6', text: '#14B8A6', bg: 'transparent' },
  'AWS S3': { border: '#F97316', text: '#F97316', bg: 'transparent' },
  ElevenLabs: { border: '#EC4899', text: '#EC4899', bg: 'transparent' },
  'Google Auth': { border: '#EF4444', text: '#EF4444', bg: 'transparent' },
  'YouTube API': { border: '#EF4444', text: '#EF4444', bg: 'transparent' },
  'Docker Compose': { border: '#3B82F6', text: '#3B82F6', bg: 'transparent' },
  'CI/CD Pipeline': { border: '#22C55E', text: '#22C55E', bg: 'transparent' },
  GCP: { border: '#3B82F6', text: '#3B82F6', bg: 'transparent' },
  Terraform: { border: '#8B5CF6', text: '#8B5CF6', bg: 'transparent' },
  'GitHub Actions': { border: '#6366F1', text: '#6366F1', bg: 'transparent' },
  Docker: { border: '#3B82F6', text: '#3B82F6', bg: 'transparent' },
  MySQL: { border: '#F97316', text: '#F97316', bg: 'transparent' },
  'Express.js': { border: '#22C55E', text: '#22C55E', bg: 'transparent' },
  React: { border: '#06B6D4', text: '#06B6D4', bg: 'transparent' },
  Python: { border: '#EAB308', text: '#EAB308', bg: 'transparent' },
  'Vue.js': { border: '#22C55E', text: '#22C55E', bg: 'transparent' },
  Laravel: { border: '#EF4444', text: '#EF4444', bg: 'transparent' },
  Kubernetes: { border: '#3B82F6', text: '#3B82F6', bg: 'transparent' },
  AWS: { border: '#F97316', text: '#F97316', bg: 'transparent' },
  Java: { border: '#EF4444', text: '#EF4444', bg: 'transparent' },
  'Spring Boot': { border: '#22C55E', text: '#22C55E', bg: 'transparent' },
  PHP: { border: '#6366F1', text: '#6366F1', bg: 'transparent' },
  JavaScript: { border: '#EAB308', text: '#EAB308', bg: 'transparent' },
  TypeScript: { border: '#3B82F6', text: '#3B82F6', bg: 'transparent' },
  n8n: { border: '#F97316', text: '#F97316', bg: 'transparent' },
  'REST API': { border: '#14B8A6', text: '#14B8A6', bg: 'transparent' },
  Ansible: { border: '#EF4444', text: '#EF4444', bg: 'transparent' },
  Jenkins: { border: '#F97316', text: '#F97316', bg: 'transparent' },
  Helm: { border: '#8B5CF6', text: '#8B5CF6', bg: 'transparent' },
  Prometheus: { border: '#EF4444', text: '#EF4444', bg: 'transparent' },
  Grafana: { border: '#F97316', text: '#F97316', bg: 'transparent' },
  FastAPI: { border: '#14B8A6', text: '#14B8A6', bg: 'transparent' },
  Go: { border: '#06B6D4', text: '#06B6D4', bg: 'transparent' },
  'Node.js': { border: '#22C55E', text: '#22C55E', bg: 'transparent' },
  Firebase: { border: '#F97316', text: '#F97316', bg: 'transparent' },
  Tailwind: { border: '#06B6D4', text: '#06B6D4', bg: 'transparent' },
}

const defaultSkillStyle = { border: '#757575', text: '#757575', bg: 'transparent' }

const getSkillStyle = (skill: string) => {
  const c = skillColors[skill] || defaultSkillStyle
  return { borderColor: c.border, color: c.text, backgroundColor: c.bg }
}

// Filters
type FilterKey = 'all' | 'web' | 'cloudDevOps'
const filters = computed((): { key: FilterKey; label: string }[] => [
  { key: 'all', label: t('projects.filters.all') },
  { key: 'web', label: t('projects.filters.web') },
  { key: 'cloudDevOps', label: t('projects.filters.cloudDevOps') },
])
const activeFilter = ref<FilterKey>('all')

// Create reactive project data that updates when language changes
const reactiveProjects = computed(() => {
  const lang = currentLanguage.value
  return projects.map((project) => ({
    ...project,
    reactiveTitle: project.title[lang],
    reactiveDescription: project.description[lang],
  }))
})

// Filtered list
const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') return reactiveProjects.value
  return reactiveProjects.value.filter((p) => p.category === activeFilter.value)
})

const selectedProject = ref<Project | null>(null)
const isModalOpen = ref(false)

const openModal = (project: Project) => {
  selectedProject.value = project
  isModalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  isModalOpen.value = false
  selectedProject.value = null
  document.body.style.overflow = 'auto'
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'favicon.ico'
}

// Use relative paths by stripping any leading slash so it works under GitHub Pages subpath
const toPublic = (path: string) => (path?.startsWith('/') ? path.slice(1) : path)
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
