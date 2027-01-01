import { createGetUrl } from 'fumadocs-core/source'

export const appName = 'Personal Notes'
export const navTitle = 'TIL'
export const tagline = 'Today I Learned'
export const docsRoute = '/'
export const docsImageRoute = '/og/docs'

export const gitConfig = {
  user: 'sabertaz',
  repo: 'notes',
  branch: 'main',
}

const getImageUrl = createGetUrl(docsImageRoute)

export function getPageImageUrl(page: { slugs: string[], locale?: string }) {
  const segments = [...page.slugs, 'image.webp']

  return { segments, url: getImageUrl(segments, page.locale) }
}
