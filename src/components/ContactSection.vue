<template>
  <section id="contact" class="section-block px-4 sm:px-6 lg:px-8">
    <div class="max-w-5xl">
      <!-- Section Header -->
      <div class="section-header">
        <h2 class="section-heading mb-3">{{ t('contact.title') }}</h2>
        <p class="text-sm text-portfolio-muted leading-relaxed max-w-2xl">
          {{ t('contact.subtitle') }}
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <!-- Contact Form -->
        <form
          @submit.prevent="submitForm"
          class="p-6 lg:p-8 border border-portfolio-border dark:border-portfolio-border-dark space-y-5"
        >
          <div>
            <label for="name" class="contact-label">{{ t('contact.name') }}</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              required
              maxlength="200"
              autocomplete="name"
              class="contact-field"
              :placeholder="t('contact.placeholders.name')"
            />
          </div>

          <div>
            <label for="email" class="contact-label">{{ t('contact.email') }}</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              maxlength="254"
              autocomplete="email"
              class="contact-field"
              :placeholder="t('contact.placeholders.email')"
            />
          </div>

          <div>
            <label for="subject" class="contact-label">{{ t('contact.subject') }}</label>
            <input
              id="subject"
              v-model="form.subject"
              type="text"
              required
              maxlength="200"
              class="contact-field"
              :placeholder="t('contact.placeholders.subject')"
            />
          </div>

          <div>
            <label for="message" class="contact-label">{{ t('contact.message') }}</label>
            <textarea
              id="message"
              v-model="form.message"
              rows="5"
              required
              maxlength="4000"
              class="contact-field resize-none"
              :placeholder="t('contact.placeholders.message')"
            ></textarea>
          </div>

          <button type="submit" class="btn-submit">
            {{ t('contact.buttons.send') }}
          </button>
        </form>

        <!-- Contact Information -->
        <div class="space-y-8">
          <!-- Contact Cards -->
          <div class="space-y-4">
            <div class="contact-card">
              <p class="contact-card-title">{{ t('contact.cards.email.title') }}</p>
              <p class="contact-card-value">{{ t('contact.cards.email.address') }}</p>
              <p class="contact-card-meta">{{ t('contact.cards.email.availability') }}</p>
            </div>

            <div class="contact-card">
              <p class="contact-card-title">{{ t('contact.cards.location.title') }}</p>
              <p class="contact-card-value">{{ t('contact.cards.location.city') }}</p>
              <p class="contact-card-meta">{{ t('contact.cards.location.availability') }}</p>
            </div>
          </div>

          <!-- Social Links -->
          <div>
            <h3 class="subsection-heading">{{ t('contact.socials.connect') }}</h3>
            <div class="grid grid-cols-2 gap-3">
              <a
                href="https://github.com/MohamedElaassal"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
              >
                {{ t('contact.socials.github') }}
              </a>
              <a
                href="https://www.linkedin.com/in/mohamed-el-aassal-910486267/"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
              >
                {{ t('contact.socials.linkedin') }}
              </a>
              <a
                href="https://x.com/Lzz_gottalent"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
              >
                {{ t('contact.socials.x') }}
              </a>
              <a
                href="https://medium.com/@mohamedelaassal42"
                target="_blank"
                rel="noopener noreferrer"
                class="social-link"
              >
                {{ t('contact.socials.medium') }}
              </a>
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
const { t } = languageStore

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const notify = async (opts: {
  icon: 'success' | 'error' | 'warning' | 'info'
  title: string
  text: string
  confirmButtonColor?: string
}) => {
  const Swal = (await import('sweetalert2')).default
  return Swal.fire({
    ...opts,
    confirmButtonColor: opts.confirmButtonColor || '#6B7C3E',
  })
}

const openEmailDraft = () => {
  const to = languageStore.t('contact.cards.email.address')
  const subject = `[Portfolio] ${form.value.subject}`.slice(0, 150)
  const body = [
    `Name: ${form.value.name}`,
    `Email: ${form.value.email}`,
    '',
    form.value.message,
  ].join('\n')
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.location.href = href
}

const submitForm = async () => {

  const name = form.value.name.trim()
  const email = form.value.email.trim()
  const subject = form.value.subject.trim()
  const message = form.value.message.trim()

  if (!name || !EMAIL_RE.test(email) || !subject || !message) {
    await notify({
      icon: 'warning',
      title: languageStore.currentLanguage === 'fr' ? 'Formulaire incomplet' : 'Incomplete form',
      text:
        languageStore.currentLanguage === 'fr'
          ? 'Merci de remplir tous les champs avec des informations valides.'
          : 'Please fill in all fields with valid information.',
    })
    return
  }

  openEmailDraft()
}
</script>
