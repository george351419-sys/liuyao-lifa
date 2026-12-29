import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 部署在仓库子路径；Vercel 部署在域名根路径。
  base: process.env.GITHUB_ACTIONS === 'true' ? '/liuyao-lifa/' : '/',
})
