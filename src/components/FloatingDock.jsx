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
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#790B13] text-[#FFF0DC] ring-1 ring-[#FFF0DC]/40 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#790B13]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
      >
        <Icon name="Phone" className="h-5 w-5" />
      </a>
      <a
        href={quoteCta.href}
        aria-label="Request a quote"
        title="Request a quote"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF0DC] text-[#790B13] ring-1 ring-[#790B13]/20 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FFF0DC]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#790B13]"
      >
        <Icon name="Mail" className="h-5 w-5" />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        title="Back to top"
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#FFF0DC]/35 bg-[#790B13] text-[#FFF0DC] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#790B13]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0DC]"
      >
        <Icon name="ArrowUp" className="h-5 w-5" />
      </button>
    </nav>
  )
}


