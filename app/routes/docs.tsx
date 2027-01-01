import type { Route } from './+types/docs'
import { useFumadocsLoader } from 'fumadocs-core/source/client'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  PageLastUpdate,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page'
import { use } from 'react'
import { useMDXComponents } from '@/components/mdx'
import { SiteFooter } from '@/components/site-footer'
import { baseOptions } from '@/lib/layout.shared'
import { appName, getPageImageUrl, gitConfig } from '@/lib/shared'
import { docsClient, source } from '@/lib/source'

export async function loader({ params }: Route.LoaderArgs) {
  const slugs = (params['*'] ?? '').split('/').filter(v => v.length > 0)
  const page = source.getPage(slugs)
  if (!page)
    throw new Response('Not found', { status: 404 })

  return {
    path: page.path,
    title: page.data.title,
    description: page.data.description,
    lastModified: page.data.lastModified?.toISOString(),
    markdownUrl: `/llms.mdx${page.url}.md`,
    pageTree: await source.serializePageTree(source.getPageTree()),
    imagePath: getPageImageUrl(page).url,
  }
}

function Content({
  path,
  title,
  description,
  lastModified,
  markdownUrl,
  imagePath,
}: {
  path: string
  title: string
  description?: string
  lastModified?: string
  markdownUrl: string
  imagePath: string
}) {
  const page = docsClient.getPage(path)
  if (!page)
    throw new Error(`unknown page: ${path}`)

  // content is loaded lazily, call `page.preload()` in your loader to avoid suspending
  const { toc } = use(page.load())
  const Mdx = page.body
  const ogImageUrl = `${import.meta.env.BASE_URL}${imagePath.replace(/^\//, '')}`

  return (
    <DocsPage
      toc={toc}
      footer={{
        children: lastModified != null
          && <PageLastUpdate className="mt-4" date={new Date(lastModified)} />,
      }}
    >
      <title>{`${title} | ${appName}`}</title>
      {description != null && <meta name="description" content={description} />}
      <meta property="og:image" content={ogImageUrl} />
      <DocsTitle>{title}</DocsTitle>
      {description != null && <DocsDescription>{description}</DocsDescription>}
      <div className="flex flex-row gap-2 items-center border-b -mt-4 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/${encodeURI(path)}`}
        />
      </div>
      <DocsBody>
        <Mdx components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  )
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const { pageTree, ...page } = useFumadocsLoader(loaderData)

  return (
    <>
      <DocsLayout {...baseOptions()} tree={pageTree}>
        <Content {...page} />
      </DocsLayout>
      <SiteFooter />
    </>
  )
}
