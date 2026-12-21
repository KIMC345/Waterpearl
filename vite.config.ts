import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Le site est servi à la racine de waterpearlharp.ch (voir public/CNAME), d'où base: '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
