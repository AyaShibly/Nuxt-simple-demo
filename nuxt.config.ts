// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/main.css'],
  runtimeConfig: {
    sessionCookieName: 'course_manager_sid',
    sessionMaxAgeSeconds: 60 * 60 * 24 * 7
  }
})
