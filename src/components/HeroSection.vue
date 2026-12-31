<template>
  <section
    id="home"
    class="relative min-h-[85vh] md:min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
  >
    <!-- Content -->
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
        <!-- Left Content -->
        <div class="space-y-6 md:space-y-8 text-left">
          <!-- Name with Greeting in One Line -->
          <div class="hero-name relative">
            <h1 class="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
              <span
                class="text-portfolio-accent dark:text-portfolio-accent-dark animate-pulse"
              >
                {{ languageStore.t('hero.greeting') }}
              </span>
              <span
                class="text-portfolio-accent dark:text-portfolio-accent-dark animate-pulse"
              >
                {{ languageStore.t('hero.name') }}
              </span>
            </h1>
          </div>

          <!-- Title -->
          <div class="hero-title relative overflow-hidden">
            <h2 class="text-xl md:text-3xl lg:text-4xl font-semibold tracking-wide relative">
              <span class="morphing-text text-gray-900/90 dark:text-white/90">
                {{ languageStore.t('hero.title') }}
              </span>
              <span class="morphing-cursor ml-1">|</span>
            </h2>
          </div>

          <!-- Subtitle -->
          <div class="hero-subtitle">
            <p
              class="text-base md:text-xl text-gray-700 dark:text-white/70 leading-relaxed max-w-sm sm:max-w-lg"
            >
              {{ languageStore.t('hero.subtitle') }}
            </p>
          </div>

          <!-- CTA Buttons -->
          <div
            class="hero-cta w-full flex flex-col sm:flex-row items-stretch sm:items-start gap-3 mt-4"
          >
            <button
              @click="scrollToSection('projects')"
              class="group relative w-full sm:w-56 h-11 md:h-12 bg-portfolio-accent dark:bg-portfolio-accent-dark rounded-xl font-semibold text-white text-sm shadow-lg transform hover:scale-[1.02] transition-all duration-300 overflow-hidden"
            >
              <!-- Button Glow -->
              <div
                class="absolute inset-0 bg-portfolio-accent dark:bg-portfolio-accent-dark/50 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"
              ></div>

              <!-- Button Content -->
              <div class="relative flex items-center justify-center space-x-2">
                <span>{{ languageStore.t('hero.cta') }}</span>
                <svg
                  class="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>

              <!-- Shine Effect -->
              <div
                class="absolute inset-0 -top-1 -left-1 bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-12 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"
              ></div>
            </button>

            <button
              @click="scrollToSection('contact')"
              class="group relative w-full sm:w-56 h-11 md:h-12 border-2 border-portfolio-accent dark:border-portfolio-accent-dark/60 rounded-xl font-semibold text-gray-800 dark:text-white text-sm hover:border-portfolio-accent dark:border-portfolio-accent-dark transition-all duration-300 backdrop-blur-sm"
            >
              <div class="flex items-center justify-center space-x-2">
                <span>{{ languageStore.t('contact.title') }}</span>
                <ChatBubbleLeftIcon class="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </div>
            </button>

            <div ref="cvMenuRef" class="relative w-full sm:w-56">
              <button
                type="button"
                class="group relative w-full h-11 md:h-12 border-2 border-portfolio-accent dark:border-portfolio-accent-dark/60 rounded-xl font-semibold text-gray-800 dark:text-white text-sm hover:border-portfolio-accent dark:border-portfolio-accent-dark transition-all duration-300 backdrop-blur-sm"
                :aria-expanded="isCvMenuOpen"
                aria-haspopup="menu"
                @click="toggleCvMenu"
              >
                <div class="relative flex items-center justify-center w-full h-full">
                  <span class="text-center">{{ languageStore.t('hero.downloadCV') }}</span>
                </div>
              </button>
              <div
                v-if="isCvMenuOpen"
                class="absolute z-10 mt-2 w-full border border-portfolio-border dark:border-portfolio-border-dark bg-white dark:bg-portfolio-surface-elevated overflow-hidden"
                role="menu"
              >
                <a
                  v-for="cv in cvDownloads"
                  :key="cv.id"
                  :href="getCvUrl(cv.fileName)"
                  :download="cv.fileName"
                  class="block px-4 py-2.5 text-sm text-portfolio-ink dark:text-portfolio-cream hover:bg-portfolio-cream-dark dark:hover:bg-portfolio-surface border-b border-portfolio-border dark:border-portfolio-border-dark last:border-b-0 transition-colors"
                  role="menuitem"
                  @click="closeCvMenu"
                >
                  {{ languageStore.t(cv.labelKey) }}
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side - Photo -->
        <div class="hero-avatar flex flex-col items-center lg:items-end space-y-6 md:space-y-8">
          <div class="relative group">
            <!-- Animated Border Ring -->
            <div
              class="absolute inset-0 bg-portfolio-accent dark:bg-portfolio-accent-dark rounded-full blur-sm opacity-60 md:opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow hidden sm:block"
            ></div>

            <!-- Outer Border -->
            <div
              class="relative w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 bg-portfolio-accent dark:bg-portfolio-accent-dark rounded-full p-1 transform group-hover:scale-105 transition-all duration-500"
            >
              <!-- Inner Border -->
              <div
                class="w-full h-full bg-gradient-to-br from-white via-gray-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-full p-2 border-2 border-gray-200/50 dark:border-gray-700/50"
              >
                <!-- Image Container -->
                <div
                  class="w-full h-full rounded-full overflow-hidden shadow-2xl bg-portfolio-accent dark:bg-portfolio-accent-dark/10"
                >
                  <img
                    :src="heroImgUrl"
                    alt="Mohamed El Aassal - Software/DevOps engineer"
                    width="320"
                    height="320"
                    decoding="async"
                    fetchpriority="high"
                    class="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700"
                    @error="handleImageError"
                    :style="{ display: imageLoaded ? 'block' : 'none' }"
                  />
                  <!-- Fallback Content -->
                  <div
                    v-if="!imageLoaded"
                    class="w-full h-full flex items-center justify-center text-6xl lg:text-8xl font-bold"
                  >
                    <span
                      class="text-portfolio-accent dark:text-portfolio-accent-dark"
                    >
                      M.E
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Status Indicator -->
            <div
              class="absolute -bottom-2 -right-2 w-10 h-10 sm:w-14 sm:h-14 bg-green-500 rounded-full border-4 border-white dark:border-gray-900 flex items-center justify-center animate-pulse shadow-xl"
            >
              <div class="w-4 h-4 sm:w-6 sm:h-6 bg-green-400 rounded-full animate-ping"></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-2 h-2 sm:w-3 sm:h-3 bg-green-300 rounded-full"></div>
              </div>
            </div>

            <!-- Decorative Elements -->
            <div
              class="absolute -top-4 -left-4 w-6 h-6 sm:w-8 sm:h-8 bg-portfolio-accent dark:bg-portfolio-accent-dark/50 rounded-full blur-sm opacity-50 sm:opacity-60 animate-float-slow hidden xs:block"
            ></div>
            <div
              class="absolute -bottom-4 -left-8 w-4 h-4 sm:w-6 sm:h-6 bg-portfolio-accent dark:bg-portfolio-accent-dark/40 rounded-full blur-sm opacity-30 sm:opacity-40 animate-float-reverse hidden xs:block"
            ></div>
          </div>

          <!-- Social Media Icons -->
          <div class="flex items-center justify-center space-x-3 sm:space-x-4 mt-6 md:mt-8">
            <!-- GitHub -->
            <a
              href="https://github.com/MohamedElaassal"
              target="_blank"
              rel="noopener noreferrer"
              class="group relative w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-white border border-gray-200 dark:border-gray-700 hover:border-gray-800 dark:hover:border-gray-600 transition-all duration-300 hover:scale-110 hover:bg-gray-800 dark:hover:bg-gray-700"
            >
              <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                />
              </svg>
              <div
                class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                GitHub
              </div>
            </a>

            <!-- LinkedIn -->
            <a
              href="https://www.linkedin.com/in/mohamed-el-aassal-910486267/"
              target="_blank"
              rel="noopener noreferrer"
              class="group relative w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-white border border-gray-200 dark:border-gray-700 hover:border-blue-600 transition-all duration-300 hover:scale-110 hover:bg-blue-600"
            >
              <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                />
              </svg>
              <div
                class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                LinkedIn
              </div>
            </a>

            <!-- X (Twitter) -->
            <a
              href="https://x.com/Lzz_gottalent"
              target="_blank"
              rel="noopener noreferrer"
              class="group relative w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-white border border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white transition-all duration-300 hover:scale-110 hover:bg-black dark:hover:bg-white dark:hover:text-black"
            >
              <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                />
              </svg>
              <div
                class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                X
              </div>
            </a>

            <!-- Medium -->
            <a
              href="https://medium.com/@mohamedelaassal42"
              target="_blank"
              rel="noopener noreferrer"
              class="group relative w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-white border border-gray-200 dark:border-gray-700 hover:border-green-600 transition-all duration-300 hover:scale-110 hover:bg-green-600"
            >
              <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"
                />
              </svg>
              <div
                class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Medium
              </div>
            </a>

            <!-- Gmail -->
            <a
              href="mailto:mohamedelaassal42@gmail.com"
              class="group relative w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-white border border-gray-200 dark:border-gray-700 hover:border-red-500 transition-all duration-300 hover:scale-110 hover:bg-red-500"
            >
              <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
                />
              </svg>
              <div
                class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Email
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Floating Elements -->
    <div
      class="absolute top-10 left-6 w-12 h-12 sm:w-20 sm:h-20 bg-portfolio-accent dark:bg-portfolio-accent-dark/20 rounded-full blur-xl animate-float-slow hidden sm:block"
    ></div>
    <div
      class="absolute bottom-12 right-6 w-10 h-10 sm:w-16 sm:h-16 bg-portfolio-accent dark:bg-portfolio-accent-dark/20 rounded-full blur-xl animate-float-reverse hidden sm:block"
    ></div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ChatBubbleLeftIcon } from '@heroicons/vue/24/outline'
import { useLanguageStore } from '@/stores/language'
import { cvDownloads, getCvUrl } from '@/data/cv'

const languageStore = useLanguageStore()
const imageLoaded = ref(true)
const isCvMenuOpen = ref(false)
const cvMenuRef = ref<HTMLElement | null>(null)

const handleImageError = () => {
  imageLoaded.value = false
}

const toggleCvMenu = () => {
  isCvMenuOpen.value = !isCvMenuOpen.value
}

const closeCvMenu = () => {
  isCvMenuOpen.value = false
}

const handleDocumentClick = (event: MouseEvent) => {
  const target = event.target as HTMLElement | null
  if (!target || !cvMenuRef.value) return
  if (!cvMenuRef.value.contains(target)) {
    closeCvMenu()
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
})

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

const baseUrl = import.meta.env.BASE_URL
const heroImgUrl = `${baseUrl}img.png`
</script>

<style scoped>
/* Morphing Text Animation */
.morphing-text {
  display: inline-block;
  position: relative;
  transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Mobile spacing tweaks for a tighter hero */
@media (max-width: 640px) {
  .hero-name h1 {
    line-height: 1.2;
  }
  .hero-title h2 {
    line-height: 1.2;
  }
}

.text-morphing {
  transform: scale(1.05);
  filter: blur(1px);
}

.morphing-cursor {
  display: inline-block;
  animation: morphing-blink 1.2s ease-in-out infinite;
  color: #3b82f6;
  font-weight: 300;
}

@keyframes morphing-blink {
  0%,
  50% {
    opacity: 1;
  }
  51%,
  100% {
    opacity: 0;
  }
}

@keyframes float-slow {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes float-reverse {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(20px);
  }
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-float-slow {
  animation: float-slow 6s ease-in-out infinite;
}

.animate-float-reverse {
  animation: float-reverse 4s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}
</style>
