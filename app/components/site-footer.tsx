import { Link } from 'react-router'

interface FooterLink {
  label: string
  to?: string
  href?: string
}

interface FooterColumn {
  title: string
  items: FooterLink[]
}

const columns: FooterColumn[] = [
  {
    title: 'Notes',
    items: [
      { label: 'AI', to: '/ai' },
      { label: 'CS', to: '/cs' },
      { label: 'Web', to: '/web' },
      { label: 'Language', to: '/language' },
      { label: 'Programming', to: '/programming' },
      { label: 'Library Gallery', to: '/web/library' },
    ],
  },
  {
    title: 'Social Media',
    items: [
      { label: 'GitHub', href: 'https://github.com/sabertaz' },
      { label: 'X', href: 'https://x.com/sabertazimi' },
      { label: 'Facebook', href: 'https://facebook.com/sabertazimi' },
      { label: 'Weibo', href: 'https://weibo.com/sabertazimi' },
      { label: 'Email', href: 'mailto:sabertazimi@gmail.com' },
    ],
  },
  {
    title: 'Find More',
    items: [
      { label: 'Next.js Blog', href: 'https://github.com/sabertaz/blog' },
      { label: 'Lab', href: 'https://github.com/sabertaz/lab' },
      { label: 'Bod CLI', href: 'https://github.com/sabertaz/bod' },
      { label: 'Dotfiles', href: 'https://github.com/sabertaz/dotfiles' },
      { label: 'LaTeX Snippets', href: 'https://github.com/sabertaz/LaTeX-snippets' },
      { label: 'HUST Lab', href: 'https://github.com/sabertaz/hust-lab' },
    ],
  },
]

const linkClassName = 'text-sm text-fd-muted-foreground transition-colors hover:text-fd-primary'
const copyrightYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-fd-border bg-fd-background">
      <div className="container mx-auto px-4 py-10 md:py-[clamp(0.5rem,1.5vh,2.5rem)]">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 md:text-left">
          {columns.map(column => (
            <div key={column.title}>
              <h2 className="mb-3 font-semibold text-fd-foreground md:mb-1">{column.title}</h2>
              <ul className="space-y-2 md:space-y-0.5">
                {column.items.map(item => (
                  <li key={item.label}>
                    {item.to != null
                      ? <Link to={item.to} className={linkClassName}>{item.label}</Link>
                      : <a href={item.href} className={linkClassName}>{item.label}</a>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-fd-muted-foreground md:mt-2">
          Copyright ©
          {' '}
          {copyrightYear}
          {' '}
          Sabertaz
        </div>
      </div>
    </footer>
  )
}
