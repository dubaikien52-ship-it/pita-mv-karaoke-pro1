import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages publishes this repository under /pita-mv-karaoke-pro/.
// Capacitor and local preview use relative asset paths.
const base = process.env.GITHUB_PAGES === 'true' ? '/pita-mv-karaoke-pro1/' : './'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'PITA MV KARAOKE PRO',
        short_name: 'PITA KARAOKE',
        description: 'Dựng MV và căn lời karaoke đồng bộ',
        theme_color: '#11121a',
        background_color: '#11121a',
        display: 'standalone',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icon-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
          { src: 'icon-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      }
    })
  ]
})
