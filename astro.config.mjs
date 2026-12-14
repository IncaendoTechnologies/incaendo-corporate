import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

export default defineConfig({
  // Production origin for canonical URLs, social metadata, and the sitemap.
  // Kept fixed so preview/staging builds never emit non-production URLs.
  site: 'https://www.incaendo.com',
  integrations: [react()],
  vite: {
    server: {
      allowedHosts: [
        'harbor-ids-plays-blog.trycloudflare.com',
        'sandstorm-hankering-scholar.ngrok-free.dev',
      ],
    },
  },
})
