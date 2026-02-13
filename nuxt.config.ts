import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  css: ['@/assets/styles/main.scss'],
  app: {
    head: {
      title: 'Zub T Nuxt App',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Starter Nuxt 4 project'
        }
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600&display=swap'
        }
      ]
    }
  },
  devServer: {
    port: 3001,
    host: '0.0.0.0'
  },
  compatibilityDate: '2026-02-09',
  devtools: { enabled: true }
})

