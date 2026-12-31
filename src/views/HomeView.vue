<template>
  <div class="flex">
    <SidebarRail />
    <div class="flex-1 min-w-0">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EventsSection />
      <WritingSection />
      <ContactSection />
      <TheFooter />
    </div>
  </div>
</template>

<script setup lang="ts">
import SidebarRail from '@/components/SidebarRail.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import EventsSection from '@/components/EventsSection.vue'
import WritingSection from '@/components/WritingSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import TheFooter from '@/components/TheFooter.vue'
</script>
