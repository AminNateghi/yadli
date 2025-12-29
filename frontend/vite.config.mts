/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => ({
  root: __dirname,
  cacheDir: '../node_modules/.vite/frontend',
  server: {
    port: 4200,
    host: 'localhost',
  },
  preview: {
    port: 4200,
    host: 'localhost',
  },
  plugins: [
    react(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',

      // service worker section
      filename: 'sw.ts',
      registerType: 'prompt', // this key for showing a notification when new SW is available
      injectRegister: 'auto',
      workbox: {
        cleanupOutdatedCaches: true,
      },
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,png,svg,jpg,jpeg,woff2,ttf}'],
      },
      devOptions: {
        enabled: true, // Enable SW in development mode for testing
        type: 'module',
      },

      manifest: {
        name: 'Yadli',
        short_name: 'Yadli',
        start_url: '/',
        display: 'standalone',
        background_color: '#dad7ce',
        theme_color: '#dad7ce',
        icons: [
          {
            src: 'yadli-logo.png',
            sizes: '192x192',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
  preserveSymlinks: true,
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@services': path.resolve(__dirname, './src/services'),
      '@assets': path.resolve(__dirname, './src/assets'),
      '@utils': path.resolve(__dirname, './src/utils'),
      // "@shared/dist": path.resolve(__dirname, "./../../packages/shared"),
    },
  },
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
}));
