import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import seo from './seo.js'

// Dev only: serve Decap CMS (public/admin/index.html) at /admin/ instead of the React app.
// Production hosts serve the built dist/admin/index.html for /admin/ automatically.
const decapAdmin = {
  name: 'decap-admin',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = req.url.split('?')[0]
      if (path === '/admin') {
        // Trailing slash matters: Decap loads config.yml relative to the page URL.
        res.writeHead(301, { Location: '/admin/' })
        return res.end()
      }
      if (path === '/admin/') req.url = '/admin/index.html'
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), decapAdmin, seo()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'privacy/index.html', 'terms/index.html'],
    },
  },
})
