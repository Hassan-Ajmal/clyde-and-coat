import { useCallback, useEffect, useState } from 'react'

function shouldShowIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  return true
}

export default function IntroCurtain() {
  const [visible, setVisible] = useState(shouldShowIntro)
  const [exiting, setExiting] = useState(false)

  const dismiss = useCallback(() => {
    setExiting(true)
    window.setTimeout(() => {
      setVisible(false)
    }, 650)
  }, [])

  useEffect(() => {
    if (!visible) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const exitTimer = window.setTimeout(() => {
      setExiting(true)
      document.body.style.overflow = prevOverflow
    }, 1000)

    const unmountTimer = window.setTimeout(() => {
      setVisible(false)
    }, 1700)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        window.clearTimeout(exitTimer)
        window.clearTimeout(unmountTimer)
        document.body.style.overflow = prevOverflow
        dismiss()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(unmountTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [visible, dismiss])

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Clyde & Coat introduction"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#790B13] px-6 text-[#FFF0DC] ${
        exiting ? 'pointer-events-none' : ''
      }`}
      style={{
        transform: exiting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition: 'transform 650ms cubic-bezier(0.76, 0, 0.24, 1)',
        willChange: 'transform',
      }}
    >
      <div className="flex max-w-xl flex-col items-center text-center select-none">
        <p className="intro-fade-up text-[11px] font-semibold tracking-[0.22em] text-[#FFF0DC]/78 uppercase">
          Glasgow &middot; Est. Craft
        </p>

        <h1
          className="intro-fade-up mt-5 font-sans text-[clamp(2.5rem,7vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[#FFF0DC]"
          style={{ animationDelay: '90ms' }}
        >
          Clyde{' '}
          <span className="font-display font-medium text-[#FFF0DC] italic">&amp; Coat</span>
        </h1>

        <span
          aria-hidden="true"
          className="intro-rule-draw mt-6 block h-px w-44 bg-[#FFF0DC]/55 sm:w-56"
        />
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          dismiss()
        }}
        className="absolute right-6 bottom-6 inline-flex min-h-11 items-center rounded-full border border-[#FFF0DC]/30 px-4 text-xs font-semibold tracking-[0.12em] text-[#FFF0DC]/85 uppercase transition-colors hover:bg-[#FFF0DC] hover:text-[#790B13] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF0DC]"
      >
        Skip
      </button>
    </div>
  )
}
