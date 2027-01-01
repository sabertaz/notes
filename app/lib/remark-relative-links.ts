import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { getSlugs } from 'fumadocs-core/source'

interface MdNode {
  type?: string
  url?: string
  children?: MdNode[]
}

const contentDir = path.resolve(process.cwd(), 'content')

/**
 * Resolve relative Markdown links (`./foo.md`) to their page URLs.
 *
 * Fumadocs resolves relative links on the server with `createRelativeLink`,
 * which is not available in the client-rendered React Router static build.
 * Rewriting them at compile time keeps rendered HTML, search indexes and LLM
 * exports pointing at canonical page URLs.
 */
export function remarkRelativeLinks() {
  return (tree: MdNode, file: { path?: string }) => {
    if (!file.path)
      return

    const relativePath = path.relative(contentDir, path.resolve(file.path)).split(path.sep).join('/')
    if (!relativePath || relativePath.startsWith('..'))
      return

    const baseDir = path.posix.dirname(relativePath)

    walk(tree, (node) => {
      if (node.type !== 'link' || !node.url)
        return
      if (!node.url.startsWith('./') && !node.url.startsWith('../'))
        return

      const match = /^([^?#]+)([?#].*)?$/.exec(node.url)
      const targetUrl = match?.[1]
      if (!targetUrl || !/\.mdx?$/i.test(targetUrl))
        return

      let decoded = targetUrl
      try {
        decoded = decodeURIComponent(targetUrl)
      } catch {
        // Keep the raw path when it is not URI encoded.
      }

      let target = path.posix.normalize(path.posix.join(baseDir, decoded))
      if (!fs.existsSync(path.join(contentDir, target))) {
        const alternate = /\.md$/i.test(target)
          ? target.replace(/\.md$/i, '.mdx')
          : target.replace(/\.mdx$/i, '.md')
        if (!fs.existsSync(path.join(contentDir, alternate)))
          return
        target = alternate
      }

      const slugs = getSlugs(target)
      node.url = `/${slugs.join('/')}${match?.[2] ?? ''}`
    })
  }
}

function walk(node: MdNode, visit: (node: MdNode) => void): void {
  visit(node)
  for (const child of node.children ?? []) walk(child, visit)
}
