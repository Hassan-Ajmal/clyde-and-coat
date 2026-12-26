import { business, mobileBar, quoteCta } from '../content.js'
import Icon from './ui/Icon.jsx'

export default function MobileContactBar() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-paper/22 bg-deep pb-[env(safe-area-inset-bottom)] text-paper md:hidden"
      aria-label="Quick contact"
    >
      <div className="grid grid-cols-3 divide-x divide-paper/20">
        <a
          href={business.phoneHref}
          className="flex min-h-[52px] items-center justify-center gap-2 px-2 text-sm font-semibold text-paper"
        >
          <Icon name="Phone" className="h-4 w-4" />
          {mobileBar.call}
        </a>
        <a
          href={`mailto:${business.email}`}
          className="flex min-h-[52px] items-center justify-center gap-2 px-2 text-sm font-semibold text-paper"
        >
          <Icon name="Mail" className="h-4 w-4" />
          {mobileBar.email}
        </a>
        <a
          href={quoteCta.href}
          className="flex min-h-[52px] items-center justify-center gap-2 px-2 text-sm font-semibold text-paper"
        >
          <Icon name="ArrowRight" className="h-4 w-4" />
          {mobileBar.quote}
        </a>
      </div>
    </nav>
  )
}
