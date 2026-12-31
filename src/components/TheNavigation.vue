<template>
  <nav
    class="sticky top-0 z-50 border-b border-portfolio-border dark:border-portfolio-border-dark bg-portfolio-cream/90 dark:bg-portfolio-surface/90 backdrop-blur-sm"
  >
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Name -->
        <router-link
          to="/"
          class="text-sm font-bold uppercase tracking-widest text-portfolio-ink dark:text-portfolio-cream border-b border-portfolio-muted-light dark:border-transparent hover:text-portfolio-accent dark:hover:text-portfolio-accent-dark transition-colors pb-0.5"
        >
          Mohamed El Aassal
        </router-link>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-6 lg:gap-8">
          <button
            @click="toggleTheme"
            class="btn-minimal text-xs uppercase tracking-wider !py-1.5 !px-3"
          >
            {{ isDark ? 'Light' : 'Dark' }}
          </button>

          <router-link
            v-for="item in navItems"
            :key="item.label"
            :to="item.to"
            class="nav-link"
            :class="{ 'nav-link-active': isActive(item) }"
          >
            {{ t(item.label) }}
          </router-link>

          <button
            @click="toggleLanguage"
            class="text-xs font-mono uppercase text-portfolio-muted hover:text-portfolio-ink dark:hover:text-portfolio-cream transition-colors"
          >
            {{ currentLanguage }}
          </button>
        </div>

        <!-- Mobile toggle -->
        <button
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden p-2 text-portfolio-ink dark:text-portfolio-cream"
        >
          <Bars3Icon v-if="!isMenuOpen" class="h-5 w-5" />
          <XMarkIcon v-else class="h-5 w-5" />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div
        v-if="isMenuOpen"
        class="md:hidden border-t border-portfolio-border dark:border-portfolio-border-dark px-4 py-4 space-y-3 bg-portfolio-cream dark:bg-portfolio-surface"
      >
        <router-link
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          @click="isMenuOpen = false"
          class="block nav-link py-1"
          :class="{ 'nav-link-active': isActive(item) }"
        >
          {{ t(item.label) }}
        </router-link>
        <div class="flex items-center gap-4 pt-3 border-t border-portfolio-border dark:border-portfolio-border-dark">
          <button @click="toggleTheme" class="btn-minimal text-xs">
            {{ isDark ? 'Light' : 'Dark' }}
          </button>
          <button @click="toggleLanguage" class="text-xs font-mono uppercase text-portfolio-muted">
            {{ currentLanguage }}
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import { useThemeStore } from '@/stores/theme'
import { useLanguageStore } from '@/stores/language'
import { storeToRefs } from 'pinia'

const themeStore = useThemeStore()
const languageStore = useLanguageStore()
const route = useRoute()
const { isDark } = storeToRefs(themeStore)
const { currentLanguage } = storeToRefs(languageStore)
const { t } = languageStore

const isMenuOpen = ref(false)

const navItems = [
  { to: { path: '/' }, label: 'nav.overview' },
  { to: { path: '/experience' }, label: 'nav.experience' },
  { to: { path: '/events' }, label: 'nav.events' },
  { to: { path: '/', hash: '#projects' }, label: 'nav.projects' },
  { to: { path: '/', hash: '#about' }, label: 'nav.about' },
]

const isActive = (item: { to: { path: string; hash?: string } }) => {
  if (item.to.path === '/experience') return route.path === '/experience'
  if (item.to.path === '/events') return route.path === '/events'
  if (item.to.hash) return route.path === '/' && route.hash === item.to.hash
  return route.path === '/' && !route.hash
}

const toggleTheme = () => themeStore.toggleTheme()

const toggleLanguage = () => {
  const newLang = currentLanguage.value === 'en' ? 'fr' : 'en'
  languageStore.setLanguage(newLang)
}
</script>
