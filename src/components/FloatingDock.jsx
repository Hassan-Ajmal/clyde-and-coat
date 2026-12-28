import { business, quoteCta } from '../content.js'
import Icon from './ui/Icon.jsx'

export default function FloatingDock() {
  return (
    <nav
      aria-label="Quick contact dock"
      className="fixed right-5 bottom-6 z-40 hidden flex-col gap-3 md:flex"
    >
      <a
        href={business.phoneHref}
        aria-label={`Call ${business.phone} (dummy)`}
        title={`Call ${business.phone}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E2723] text-[#F3EFE8] ring-1 ring-[#F3EFE8]/40 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1E2723]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
      >
        <Icon name="Phone" className="h-5 w-5" />
      </a>
      <a
        href={quoteCta.href}
        aria-label="Request a quote"
        title="Request a quote"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5E7368] text-[#F3EFE8] ring-1 ring-[#F3EFE8]/40 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#4C5F55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
      >
        <Icon name="Mail" className="h-5 w-5" />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        title="Back to top"
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#F3EFE8]/35 bg-[#1E2723] text-[#F3EFE8] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1E2723]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EFE8]"
      >
        <Icon name="ArrowUp" className="h-5 w-5" />
      </button>
    </nav>
  )
}


