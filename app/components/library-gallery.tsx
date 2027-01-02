import type { Category, Item } from '@/lib/parse-markdown'
import { Card, Cards } from 'fumadocs-ui/components/card'
import { buttonVariants } from 'fumadocs-ui/components/ui/button'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from 'fumadocs-ui/components/ui/popover'
import { useMemo, useState } from 'react'
import { parseMarkdown } from '@/lib/parse-markdown'
import { cn } from '@/lib/utils'

interface Props {
  content: string
}

function parseInlineCode(text: string) {
  let offset = 0

  return text.split(/(`[^`]+`)/).map((part) => {
    const key = `${offset}-${part}`
    offset += part.length

    if (part.startsWith('`') && part.endsWith('`')) {
      const codeContent = part.slice(1, -1)
      return (
        <code
          key={key}
          className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-xs text-fd-foreground"
        >
          {codeContent}
        </code>
      )
    }

    return part
  })
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function ItemCard({ item }: { item: Item }) {
  return (
    <Card
      className="@max-lg:col-span-1"
      href={item.url}
      title={<span className="text-base font-semibold text-fd-primary">{item.name}</span>}
      description={item.description ? parseInlineCode(item.description) : undefined}
    />
  )
}

function ItemsGrid({ items }: { items: Item[] }) {
  if (items.length === 0)
    return null

  return (
    <Cards className="grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map(item => (
        <ItemCard key={`${item.name}-${item.url}`} item={item} />
      ))}
    </Cards>
  )
}

function EmptyState({ title, description }: { title: string, description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-fd-border bg-fd-card px-6 py-12 text-center">
      <h3 className="mb-2 text-base font-semibold text-fd-foreground">{title}</h3>
      <p className="text-sm text-fd-muted-foreground">{description}</p>
    </div>
  )
}

function CategoryContent({ category }: { category: Category | null }) {
  if (!category)
    return <EmptyState title="暂无内容" description="该分类下暂时没有可显示的内容。" />

  const hasItems = category.items.length > 0
  const hasSections = category.sections.length > 0

  if (!hasItems && !hasSections)
    return <EmptyState title="暂无内容" description="该分类下暂时没有可显示的内容。" />

  return (
    <div className="space-y-8">
      <ItemsGrid items={category.items} />
      {category.sections.map(section => (
        <section key={section.name} className="space-y-4">
          <h2 className="text-xl font-semibold text-fd-foreground">{section.name}</h2>
          <ItemsGrid items={section.items} />
          {section.subSections.map(subSection => (
            <div key={subSection.name} className="space-y-3">
              <h3 className="text-lg font-semibold text-fd-foreground">{subSection.name}</h3>
              <ItemsGrid items={subSection.items} />
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

export default function LibraryGallery({ content }: Props) {
  const categories = useMemo(() => parseMarkdown(content), [content])
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0)
  const selectedCategory = categories[selectedCategoryIndex] ?? null

  if (categories.length === 0) {
    return (
      <div className="not-prose mx-auto my-6 w-full max-w-5xl">
        <EmptyState title="暂无数据" description="没有找到可显示的分类数据。" />
      </div>
    )
  }

  return (
    <div className="not-prose mx-auto my-6 flex w-full max-w-5xl flex-col gap-6">
      <div>
        <span id="category-label" className="mb-2 block text-sm font-medium text-fd-foreground">
          选择分类
        </span>
        <Popover>
          <PopoverTrigger
            aria-labelledby="category-label"
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'w-full max-w-sm justify-between px-4 py-2.5 text-base',
            )}
          >
            <span>{selectedCategory?.name ?? '请选择分类'}</span>
            <ChevronDownIcon />
          </PopoverTrigger>
          <PopoverContent align="start">
            <div className="flex flex-col gap-0.5">
              {categories.map((category, index) => {
                const isSelected = index === selectedCategoryIndex
                return (
                  <PopoverClose
                    key={category.name}
                    type="button"
                    aria-pressed={isSelected}
                    className={cn(
                      'w-full rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-fd-ring',
                      isSelected && 'bg-fd-accent font-medium text-fd-primary',
                    )}
                    onClick={() => setSelectedCategoryIndex(index)}
                  >
                    {category.name}
                  </PopoverClose>
                )
              })}
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <CategoryContent category={selectedCategory} />
    </div>
  )
}
