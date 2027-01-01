import { fileURLToPath } from 'node:url'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import ci from 'ci-info'
import { fumadocsMdx } from 'fumadocs-mdx/vite'
import { defineConfig } from 'vite'

// GitHub Pages serves project sites under `/<repo>/`, while production
// deployments (e.g. Vercel) serve from the domain root.
const base = ci.GITHUB_ACTIONS ? '/notes/' : '/'

export default defineConfig({
  base,
  plugins: [fumadocsMdx(), tailwindcss(), reactRouter()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./app', import.meta.url)),
    },
    tsconfigPaths: true,
  },
})
