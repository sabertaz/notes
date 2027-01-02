import { buttonVariants } from 'fumadocs-ui/components/ui/button'
import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { Link } from 'react-router'
import { SiteFooter } from '@/components/site-footer'
import { baseOptions } from '@/lib/layout.shared'
import { cn } from '@/lib/utils'

export default function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <div className="p-4 flex flex-col items-center justify-center text-center flex-1">
        <h1 className="text-xl font-bold mb-2">Not Found</h1>
        <p className="text-fd-muted-foreground mb-4">
          This page could not be found.
        </p>
        <Link
          className={cn(
            buttonVariants({ variant: 'primary' }),
            'rounded-full px-4 py-2.5',
          )}
          to="/intro"
        >
          Back to Notes
        </Link>
      </div>
      <SiteFooter />
    </HomeLayout>
  )
}
