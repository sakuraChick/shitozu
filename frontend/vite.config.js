import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Front end and back end ship on the same origin in production, so the
    // client always requests /api/... as a relative path. Forwarding the same
    // path here keeps development same-origin too, which means neither side
    // needs any CORS configuration.
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
