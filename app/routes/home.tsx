import type { Route } from './+types/home'
import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { Link } from 'react-router'
import { NotesMarquee } from '@/components/notes-marquee'
import { SiteFooter } from '@/components/site-footer'
import { LineShadowText } from '@/components/ui/line-shadow-text'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { baseOptions } from '@/lib/layout.shared'
import { appName, tagline } from '@/lib/shared'
import { cn } from '@/lib/utils'

export function meta(_args: Route.MetaArgs) {
  return [
    { title: appName },
    { name: 'description', content: `${tagline} documentation website.` },
  ]
}

export default function Home() {
  return (
    <HomeLayout {...baseOptions()}>
      <div
        className={cn(
          'relative flex flex-1 items-center justify-center overflow-hidden py-[clamp(0.5rem,2vh,4rem)] text-center',
          'bg-background bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:60px_60px]',
          'before:pointer-events-none before:absolute before:inset-0 before:content-[""]',
          'before:bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,color-mix(in_oklch,var(--primary)_15%,transparent),transparent)]',
          'max-[966px]:p-8',
        )}
      >
        <div className="relative mx-auto w-full max-w-7xl px-4">
          <h1 className="mb-4 text-4xl font-bold md:text-6xl">
            Personal
            <LineShadowText className="italic ml-2">Notes</LineShadowText>
          </h1>
          <p className="mb-6 text-lg text-fd-muted-foreground md:text-xl">
            {tagline}
          </p>
          <div className="flex items-center justify-center">
            <RainbowButton asChild size="lg">
              <Link to="/intro">Start to Read 🎉</Link>
            </RainbowButton>
          </div>
          <NotesMarquee />
        </div>
      </div>
      <SiteFooter />
    </HomeLayout>
  )
}
