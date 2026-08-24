import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 新前端完全复用旧平台后端（Cloudflare Workers + D1）。
// dev 环境下 /api/* 代理到生产后端，同源调用，无 CORS 负担。
// 需要连本地后端时：BACKEND=http://localhost:8787 npm run dev
const BACKEND = process.env.BACKEND || 'https://sufe-tutor.pages.dev'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': {
        target: BACKEND,
        changeOrigin: true,
      },
    },
  },
})
