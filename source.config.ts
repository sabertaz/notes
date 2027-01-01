import { remarkDirectiveAdmonition, remarkMdxMermaid } from 'fumadocs-core/mdx-plugins'
import { defineConfig } from 'fumadocs-mdx/config'
import rehypeKatex from 'rehype-katex'
import remarkDirective from 'remark-directive'
import remarkMath from 'remark-math'
import { remarkRelativeLinks } from './app/lib/remark-relative-links'
import { remarkRestoreDirectives } from './app/lib/remark-restore-directives'

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [
      remarkMath,
      remarkDirective,
      [
        remarkDirectiveAdmonition,
        {
          types: {
            note: 'info',
            tip: 'info',
            info: 'info',
            warn: 'warning',
            warning: 'warning',
            caution: 'warning',
            danger: 'error',
            success: 'success',
          },
        },
      ],
      remarkRestoreDirectives,
      remarkMdxMermaid,
      remarkRelativeLinks,
    ],
    // KaTeX must run before the syntax highlighter.
    rehypePlugins: v => [rehypeKatex, ...v],
    // External images (badges, remote diagrams) should not be fetched at build time.
    remarkImageOptions: {
      external: false,
    },
    // Render unknown fence languages (e.g. `gitignore`, `bison`) as plain text.
    rehypeCodeOptions: {
      fallbackLanguage: 'text',
    },
  },
})
