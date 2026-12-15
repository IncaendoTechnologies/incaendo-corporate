import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import { NON_CANONICAL_PATHS, NOINDEX_PATHS } from './src/data/seo.js'

export default defineConfig({
  // Production origin for canonical URLs, social metadata, and the sitemap.
  // Kept fixed so preview/staging builds never emit non-production URLs.
  site: 'https://www.incaendo.com',
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        ![...NON_CANONICAL_PATHS, ...NOINDEX_PATHS].some((p) =>
          page.includes(p),
        ),
    }),
  ],
  vite: {
    server: {
      allowedHosts: [
        'harbor-ids-plays-blog.trycloudflare.com',
        'sandstorm-hankering-scholar.ngrok-free.dev',
      ],
    },
  },
})
