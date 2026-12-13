import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base: the build works on any host, including GitHub Pages sub-paths.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
