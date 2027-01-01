interface OffsetPosition {
  start: { offset?: number }
  end: { offset?: number }
}

interface MdNode {
  type?: string
  name?: string
  value?: string
  position?: OffsetPosition
  children?: MdNode[]
}

const FLOW_PARENTS = new Set(['root', 'blockquote', 'listItem', 'footnoteDefinition'])

/**
 * Restore directive nodes left over from `remark-directive` as plain text.
 *
 * `remark-directive` parses any `:word` in prose as a text directive (e.g.
 * `:file_path`, `:h`, emoji shortcodes), and unknown directives are not
 * understood by MDX. `remarkDirectiveAdmonition` has already converted
 * Docusaurus-style `:::` admonitions before this plugin runs, so everything
 * left is literal text from the original document.
 */
export function remarkRestoreDirectives() {
  return (tree: MdNode, file: { value?: unknown }) => {
    const source = typeof file.value === 'string' ? file.value : ''
    restore(tree, source)
  }
}

function restore(parent: MdNode, source: string): void {
  if (!parent.children)
    return

  for (let i = 0; i < parent.children.length; i++) {
    const node = parent.children[i]
    if (!node)
      continue

    if (
      node.type === 'textDirective'
      || node.type === 'leafDirective'
      || node.type === 'containerDirective'
    ) {
      const raw = sliceRaw(node, source)
      if (node.type === 'textDirective' || !FLOW_PARENTS.has(parent.type ?? '')) {
        parent.children[i] = { type: 'text', value: raw }
      } else {
        parent.children[i] = { type: 'paragraph', children: [{ type: 'text', value: raw }] }
      }
      continue
    }

    restore(node, source)
  }
}

function sliceRaw(node: MdNode, source: string): string {
  const start = node.position?.start.offset
  const end = node.position?.end.offset
  if (typeof start === 'number' && typeof end === 'number')
    return source.slice(start, end)
  return `:${node.name ?? ''}`
}
