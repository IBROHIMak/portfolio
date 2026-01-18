import { defineConfig } from 'vite'

export default defineConfig({
  // PWA and SEO optimizations
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vite']
        }
      }
    },
    // Generate source maps for better debugging
    sourcemap: true
  },
  
  // Server configuration
  server: {
    port: 5173,
    host: true
  },
  
  // Preview configuration
  preview: {
    port: 4173,
    host: true
  }
})