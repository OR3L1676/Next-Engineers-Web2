import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Pre-bundle deps that are only imported by lazy-loaded pages. Otherwise Vite discovers them
  // the first time that page is opened in dev, re-optimizes mid-session and the page fails with
  // "504 Outdated Optimize Dep".
  optimizeDeps: {
    include: ["leaflet", "react-leaflet"],
  },
})
