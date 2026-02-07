import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves at https://vite-saas.github.io/vitesaassite/
  base: process.env.NODE_ENV === 'production' ? '/vitesaassite/' : '/',
})
