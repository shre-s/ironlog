import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  build:{rollupOptions:{output:{entryFileNames:'assets/app-[hash].js'}}},
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'IronLog — Workout Tracker',
        short_name: 'IronLog',
        description: 'Science-based workout tracker with RIR logging',
        theme_color: '#f59e0b',
        background_color: '#060c18',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      },
      workbox: {
        // the 3D files (3d/) are not stored up front: the app keeps each one it has shown
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        navigateFallbackDenylist: [/^\/3d\//]
      }
    })
  ]
})

// cache-bust: 2026-04-02-2327
