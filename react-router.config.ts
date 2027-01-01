import type { Config } from '@react-router/dev/config'
import { glob } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import ci from 'ci-info'
import { createGetUrl, getSlugs } from 'fumadocs-core/source'
import { fumadocsMdx } from 'fumadocs-mdx/vite'
import { runnerImport } from 'vite'
import { getPageImageUrl } from './app/lib/shared'

const base = ci.GITHUB_ACTIONS ? '/notes/' : '/'
const getUrl = createGetUrl('/')

export default {
  ssr: false,
  basename: base,
  async prerender({ getStaticPaths }) {
    const paths: string[] = []
    const excluded: string[] = []

    for (const path of getStaticPaths()) {
      if (!excluded.includes(path)) paths.push(path)
    }

    for await (const entry of glob('**/*.{md,mdx}', { cwd: 'content' })) {
      const slugs = getSlugs(entry.replaceAll('\\', '/'))
      paths.push(getUrl(slugs), getPageImageUrl({ slugs }).url)
    }

    const { docsLlms } = (
      await runnerImport<typeof import('./app/lib/source')>('./app/lib/source.ts', {
        plugins: [fumadocsMdx()],
        resolve: {
          alias: {
            '@': fileURLToPath(new URL('./app', import.meta.url)),
          },
          tsconfigPaths: true,
        },
      })
    ).module
    for (const path of await docsLlms.files())
      paths.push(path === '/llms.txt' || path === '/llms-full.txt' ? path : `/llms.mdx${path}`)

    return paths
  },
} satisfies Config
