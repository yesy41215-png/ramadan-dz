import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' يضمن مسارات نسبية للأصول — ضروري لـ pmndrs-racing في /games/pmndrs-racing/
export default defineConfig({
  plugins: [react()],
  base: './',
})