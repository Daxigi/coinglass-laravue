export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],

  // Exponemos las variables al runtime
  runtimeConfig: {
    public: {
      apiBase: '', // Se llena automáticamente con NUXT_PUBLIC_API_BASE del .env
      reverbKey: '',
      reverbHost: '',
      reverbPort: '',
      reverbScheme: ''
    }
  },

  // Optimizaciones de renderizado
  ssr: true, // Server Side Rendering activado
  compatibilityDate: '2025-07-15',
})