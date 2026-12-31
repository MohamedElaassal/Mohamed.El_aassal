<template>
  <footer class="border-t border-portfolio-border dark:border-portfolio-border-dark px-4 sm:px-6 lg:px-8">
    <div class="max-w-5xl py-12 lg:py-14">
      <!-- Main Footer -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pb-10 border-b border-portfolio-border dark:border-portfolio-border-dark">
        <!-- Brand -->
        <div>
          <p class="text-sm font-bold uppercase tracking-widest text-portfolio-accent dark:text-portfolio-accent-dark mb-3">
            Mohamed El Aassal
          </p>
          <p class="text-sm text-portfolio-muted leading-relaxed mb-5 max-w-xs">
            {{ t('footer.brandDescription') }}
          </p>
          <div class="flex flex-wrap gap-x-4 gap-y-2">
            <a
              href="https://github.com/MohamedElaassal"
              target="_blank"
              rel="noopener noreferrer"
              class="text-xs font-mono uppercase tracking-wider text-portfolio-muted hover:text-portfolio-accent dark:hover:text-portfolio-accent-dark transition-colors underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mohamed-el-aassal-910486267/"
              target="_blank"
              rel="noopener noreferrer"
              class="text-xs font-mono uppercase tracking-wider text-portfolio-muted hover:text-portfolio-accent dark:hover:text-portfolio-accent-dark transition-colors underline underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              href="mailto:mohamedelaassal42@gmail.com"
              class="text-xs font-mono uppercase tracking-wider text-portfolio-muted hover:text-portfolio-accent dark:hover:text-portfolio-accent-dark transition-colors underline underline-offset-4"
            >
              Email
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <p class="mono-label mb-4">{{ t('footer.quickLinks') }}</p>
          <ul class="space-y-2">
            <li v-for="link in quickLinks" :key="link.id">
              <button
                @click="scrollToSection(link.id)"
                class="text-sm text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream transition-colors text-left"
              >
                <span class="text-portfolio-muted mr-1">—</span>{{ t(link.label) }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <p class="mono-label mb-4">{{ t('footer.contact') }}</p>
          <ul class="space-y-2 text-sm">
            <li>
              <span class="text-portfolio-muted font-mono text-xs uppercase tracking-wider block mb-0.5">
                Email
              </span>
              <span class="text-portfolio-accent dark:text-portfolio-accent-dark">
                {{ t('contact.cards.email.address') }}
              </span>
            </li>
            <li>
              <span class="text-portfolio-muted font-mono text-xs uppercase tracking-wider block mb-0.5">
                Location
              </span>
              <span class="text-portfolio-ink dark:text-portfolio-cream">
                {{ t('contact.cards.location.city') }}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p class="text-xs font-mono text-portfolio-muted">
          © {{ currentYear }} Mohamed El Aassal. {{ t('footer.copyright') }}
        </p>
        <div class="flex items-center gap-4 text-xs font-mono text-portfolio-muted">
          <span>{{ t('footer.builtWith') }}</span>
          <button
            @click="scrollToTop"
            class="underline underline-offset-4 hover:text-portfolio-accent dark:hover:text-portfolio-accent-dark transition-colors"
          >
            {{ t('footer.backToTop') }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const { t } = useLanguageStore()

const currentYear = computed(() => new Date().getFullYear())

const quickLinks = [
  { id: 'home', label: 'nav.home' },
  { id: 'about', label: 'nav.about' },
  { id: 'experience', label: 'nav.experience' },
  { id: 'projects', label: 'nav.projects' },
  { id: 'skills', label: 'nav.skills' },
  { id: 'events', label: 'nav.events' },
  { id: 'writing', label: 'nav.writing' },
  { id: 'contact', label: 'nav.contact' },
]

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>
