// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  css: ['./assets/css/main.css'],

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxt/icon",
    "@nuxtjs/seo",
    "@nuxtjs/sitemap"
  ],

  runtimeConfig: {
    public: {
      siteName: "Koladé M. ABOUDOU"
    }
  },

  app: {
    head: {
      title: "Portfolio - Koladé M. ABOUDOU",
      titleTemplate: "",
      meta: [
        { name: "description", content: "Je suis Koladé Moussè ABOUDOU, Développeur web full‑stack & coordinateur de projet." }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: "icon", type: "image/png", href: "/profil1.jpg" },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
        }
      ]
    }
  }
})
