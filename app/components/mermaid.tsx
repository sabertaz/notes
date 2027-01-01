'use client'

import { use, useId, useSyncExternalStore } from 'react'

export function Mermaid({ chart }: { chart: string }) {
  // `false` on the server and during hydration
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  if (!isClient)
    return null

  return <MermaidContent chart={chart} />
}

const cache = new Map<string, Promise<unknown>>()

function cachePromise<T>(key: string, setPromise: () => Promise<T>): Promise<T> {
  const cached = cache.get(key)
  if (cached)
    return cached as Promise<T>

  const promise = setPromise()
  cache.set(key, promise)
  return promise
}

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['class'] })
  return () => observer.disconnect()
}

function MermaidContent({ chart }: { chart: string }) {
  const rawId = useId()
  const id = rawId.replace(/[^\w-]/g, '')
  const theme = useSyncExternalStore(subscribeTheme, () =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'neutral')
  const { default: mermaid } = use(cachePromise('mermaid', () => import('mermaid')))

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    fontFamily: 'inherit',
    theme,
  })

  const { svg, bindFunctions } = use(
    cachePromise(`${chart}-${theme}`, () =>
      mermaid.render(id, chart.replaceAll('\\n', '\n'))),
  )

  return (
    <div
      ref={(container) => {
        if (container)
          bindFunctions?.(container)
      }}
      // eslint-disable-next-line react/dom-no-dangerously-set-innerhtml -- Mermaid returns trusted SVG markup generated from the page content.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
