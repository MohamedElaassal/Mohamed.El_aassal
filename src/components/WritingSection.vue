<template>
  <section id="writing" class="section-block px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl">
      <div class="section-header flex items-baseline justify-between gap-4">
        <h2 class="section-heading">{{ languageStore.t('writing.title') }}</h2>
        <span class="mono-label hidden sm:block">{{ languageStore.t('writing.subtitle') }}</span>
      </div>

      <ul>
        <li
          v-for="post in posts"
          :key="post.id"
          class="writing-row"
        >
          <a
            :href="post.url"
            target="_blank"
            rel="noopener noreferrer"
            class="writing-link"
          >
            {{ post.title }}
          </a>
          <span class="writing-date">{{ post.date }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/language'

const languageStore = useLanguageStore()

const posts = computed(() => {
  const items = languageStore.lookup('writing.items')
  if (typeof items === 'string') return []
  return items as Array<{
    id: string
    title: string
    date: string
    url: string
  }>
})
</script>
