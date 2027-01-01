import { llms, loader } from 'fumadocs-core/source'
import { pageSchema } from 'fumadocs-core/source/schema'
import { defineDocs } from 'fumadocs-mdx/macro'
import { z } from 'zod'
import { docsRoute } from './shared'

const docs = defineDocs({
  dir: 'content',
  docs: {
    lastModified: true,
    schema: pageSchema.extend({
      tags: z.array(z.string()).optional(),
    }),
  },
})

export const docsClient = docs.client()

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
})

const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '')

export const docsLlms = llms(source, {
  renderPage: async page => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
  // link to the files under `/llms.mdx`
  renderUrl: item =>
    /^\/.*\.(?:md|txt)$/.test(item.url) ? `${baseUrl}/llms.mdx${item.url}` : item.url,
})
