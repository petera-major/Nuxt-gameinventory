import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  ssr: false,
  modules: ['@nuxtjs/tailwindcss'],
  nitro: { compatibilityDate: '2025-09-14' },
  devtools: { enabled: false } 
})
