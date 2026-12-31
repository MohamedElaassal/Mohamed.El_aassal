import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(true) // Default to dark mode

  const toggleTheme = () => {
    isDark.value = !isDark.value
    updateTheme()
  }

  const setTheme = (dark: boolean) => {
    isDark.value = dark
    updateTheme()
  }

  const updateTheme = () => {
    const meta = document.querySelector('meta[name="theme-color"]')

    if (isDark.value) {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
      document.body.classList.remove('light')
      localStorage.setItem('theme', 'dark')
      meta?.setAttribute('content', '#111111')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
      document.body.classList.add('light')
      localStorage.setItem('theme', 'light')
      meta?.setAttribute('content', '#F5F3ED')
    }
  }

  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      isDark.value = savedTheme === 'dark'
    }
    updateTheme()
  }

  return {
    isDark,
    toggleTheme,
    setTheme,
    initTheme,
  }
})
