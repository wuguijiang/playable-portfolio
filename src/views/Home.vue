<script setup>
import { ref } from 'vue'
import { profile } from '../data/profile.js'
import HeroSection from '../components/home/HeroSection.vue'
import FeaturedWorksSection from '../components/home/FeaturedWorksSection.vue'
import AboutExperienceSection from '../components/home/AboutExperienceSection.vue'
import ContactSection from '../components/home/ContactSection.vue'
import MailModal from '../components/home/MailModal.vue'

const mailModalOpen = ref(false)
</script>

<template>
  <main class="page home-page">
    <HeroSection @open-mail="mailModalOpen = true" />
    <FeaturedWorksSection />
    <AboutExperienceSection />
    <ContactSection @open-mail="mailModalOpen = true" />
    <MailModal
      :open="mailModalOpen"
      :email="profile.email"
      @close="mailModalOpen = false"
    />
  </main>
</template>
