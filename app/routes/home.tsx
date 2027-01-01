import type { Route } from './+types/home'
import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { Link } from 'react-router'
import { NotesMarquee } from '@/components/notes-marquee'
import { SiteFooter } from '@/components/site-footer'
import { LineShadowText } from '@/components/ui/line-shadow-text'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { baseOptions } from '@/lib/layout.shared'
import { appName, tagline } from '@/lib/shared'
import styles from './home.module.css'

export function meta(_args: Route.MetaArgs) {
  return [
    { title: appName },
    { name: 'description', content: `${tagline} documentation website.` },
  ]
}

export default function Home() {
  return (
    <>
      <HomeLayout {...baseOptions()}>
        <div className={styles.banner}>
          <div className="container mx-auto px-4">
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
      </HomeLayout>
      <SiteFooter />
    </>
  )
}
