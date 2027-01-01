import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'
import { gitConfig, navTitle } from './shared'

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img
            src={`${import.meta.env.BASE_URL}img/logo.svg`}
            alt=""
            className="size-5"
          />
          <span>{navTitle}</span>
        </>
      ),
      url: '/',
    },
    links: [
      { text: 'AI', url: '/ai', active: 'nested-url' },
      { text: 'CS', url: '/cs', active: 'nested-url' },
      { text: 'Web', url: '/web', active: 'nested-url' },
      { text: 'Language', url: '/language', active: 'nested-url' },
      { text: 'Programming', url: '/programming', active: 'nested-url' },
      { text: 'Library Gallery', url: '/web/library', active: 'nested-url' },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  }
}
