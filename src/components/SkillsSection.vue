<template>
  <section id="skills" class="section-block px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl">
      <!-- Section Header -->
      <div class="section-header">
        <h2 class="section-heading mb-3">{{ languageStore.t('skills.title') }}</h2>
        <p class="text-portfolio-muted text-sm max-w-2xl leading-relaxed">
          {{ languageStore.t('skills.desc') }}
        </p>
      </div>

      <!-- Skills Navigation & Content -->
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Left Navigation Panel -->
        <div class="lg:w-1/3">
          <div class="space-y-1">
            <button
              v-for="category in skillCategories"
              :key="category.id"
              @click="activeCategory = category.id"
              class="w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-colors border-l-2"
              :class="
                activeCategory === category.id
                  ? 'border-l-portfolio-accent dark:border-l-portfolio-accent-dark text-portfolio-ink dark:text-portfolio-cream font-medium bg-portfolio-cream-dark/50 dark:bg-portfolio-surface-elevated/50'
                  : 'border-l-transparent text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream'
              "
            >
              <span>{{ category.name }}</span>
            </button>
          </div>
        </div>

        <!-- Right Content Panel -->
        <div class="lg:w-2/3">
          <div v-for="category in skillCategories" :key="category.id">
            <div v-if="activeCategory === category.id" class="space-y-6">
              <p class="text-sm text-portfolio-muted leading-relaxed">
                {{ languageStore.t(`skills.descriptions.${category.id}`) }}
              </p>

              <div>
                <p class="mono-label mb-4">Technologies & Tools</p>
                <div class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3">
                  <div
                    v-for="tech in category.technologies"
                    :key="tech.name"
                    class="group relative flex items-center justify-center p-3 border border-portfolio-border dark:border-portfolio-border-dark rounded hover:border-portfolio-accent dark:hover:border-portfolio-accent-dark transition-colors"
                  >
                    <img
                      :src="tech.logo"
                      :alt="tech.name"
                      class="w-7 h-7 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                      @error="handleImageError"
                    />
                    <div
                      class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-portfolio-ink dark:bg-portfolio-cream text-portfolio-cream dark:text-portfolio-ink text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10"
                    >
                      {{ tech.name }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()
const activeCategory = ref('cloudDevOps')

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.style.display = 'none'
}

const skillCategories = [
  {
    id: 'cloudDevOps',
    name: languageStore.t('skills.categories.cloudDevOps'),
    iconPath:
      'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
    technologies: [
      {
        name: 'AWS',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
      },
      {
        name: 'GCP',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg',
      },
      {
        name: 'Terraform',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg',
      },
      {
        name: 'Ansible',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg',
      },
      {
        name: 'Kubernetes',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg',
      },
      {
        name: 'Jenkins',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg',
      },
      {
        name: 'Helm',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/helm/helm-original.svg',
      },
      {
        name: 'Prometheus',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg',
      },
      {
        name: 'Grafana',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg',
      },
      {
        name: 'SonarQube',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sonarqube/sonarqube-original.svg',
      },
      {
        name: 'Git',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      },
      {
        name: 'Docker',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      },
      {
        name: 'Linux',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
      },
      {
        name: 'Bash',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg',
      },
      {
        name: 'GitHub Actions',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      },
      {
        name: 'ArgoCD',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/argocd/argocd-original.svg',
      },
    ],
  },
  {
    id: 'backend',
    name: languageStore.t('skills.categories.backend'),
    iconPath: 'M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z',
    technologies: [
      {
        name: 'PHP',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
      },
      {
        name: 'Java',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      },
      {
        name: 'Spring Boot',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
      },
      {
        name: 'Kafka',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg',
      },
      {
        name: 'Python',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      },
      {
        name: 'FastAPI',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
      },
      { name: 'Go', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg' },
      {
        name: 'Laravel',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
      },
      {
        name: 'Livewire',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/livewire/livewire-original.svg',
      },
      {
        name: 'Filament',
        logo: 'https://cdn.simpleicons.org/filament/FDAE4B',
      },
      {
        name: 'Express',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
      },
      {
        name: 'Prisma',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
      },
      {
        name: 'Node.js',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      },
    ],
  },
  {
    id: 'database',
    name: languageStore.t('skills.categories.database'),
    iconPath:
      'M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4zM4 9c0 2.21 3.58 4 8 4s8-1.79 8-4v3c0 2.21-3.58 4-8 4s-8-1.79-8-4V9zm0 5c0 2.21 3.58 4 8 4s8-1.79 8-4v3c0 2.21-3.58 4-8 4s-8-1.79-8-4v-3z',
    technologies: [
      {
        name: 'MySQL',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      },
      {
        name: 'PostgreSQL',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'Oracle',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg',
      },
      {
        name: 'SQLite',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg',
      },
      {
        name: 'Firebase',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg',
      },
    ],
  },
  {
    id: 'frontend',
    name: languageStore.t('skills.categories.frontend'),
    iconPath: 'M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2zm0 4h18v2H3v-2z',
    technologies: [
      {
        name: 'JavaScript',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      },
      {
        name: 'TypeScript',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      },
      {
        name: 'Alpine.js',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/alpinejs/alpinejs-original.svg',
      },
      {
        name: 'Vue.js',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
      },
      {
        name: 'React.js',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      },
      {
        name: 'Next.js',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
      },
      {
        name: 'Tailwind',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        name: 'Bootstrap',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      },
      {
        name: 'CSS',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      },
      {
        name: 'HTML',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      },
    ],
  },
]
</script>

<style scoped>
/* Custom animations and effects */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

/* Smooth transitions for category switching */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
