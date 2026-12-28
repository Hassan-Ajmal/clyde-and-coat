import { forwardRef, useCallback, useEffect, useRef, useState } from 'react'

const Reveal = forwardRef(function Reveal({ as: Element = 'div', delay = 0, y = 20, className = '', children, style = {}, ...props }, forwardedRef) {
  const nodeRef = useRef(null)
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const node = nodeRef.current
    if (!node) return undefined
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' })

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const setNode = useCallback((node) => {
    nodeRef.current = node
    if (typeof forwardedRef === 'function') forwardedRef(node)
    else if (forwardedRef) forwardedRef.current = node
  }, [forwardedRef])

  return (
    <Element
      ref={setNode}
      className={`reveal-block ${visible ? 'reveal-visible' : ''} ${className}`.trim()}
      style={{ ...style, '--reveal-delay': `${delay}ms`, '--reveal-y': `${y}px` }}
      {...props}
    >
      {children}
    </Element>
  )
})

export default Reveal

export function useParallax(distance = 16) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof window === 'undefined') return undefined
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        node.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.035, distance)}px, 0)`
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      node.style.transform = ''
    }
  }, [distance])

  return ref
}
