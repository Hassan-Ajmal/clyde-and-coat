import { useRef, useState } from 'react'
import { recentWork } from '../content.js'
import beforeImage from '../assets/images/plastering-skimming.jpg'
import afterImage from '../assets/images/marquee-decorating.jpg'
import commercialImage from '../assets/images/commercial-painting.jpg'
import floorSandingImage from '../assets/images/floor-sanding.jpg'
import heroDoorImage from '../assets/images/hero-glasgow-door.jpg'
import Container from '../components/ui/Container.jsx'
import Icon from '../components/ui/Icon.jsx'
import Reveal from '../components/Reveal.jsx'

const [headingStart, headingEnd] = recentWork.heading.split(recentWork.headingItalic)

const projectImages = {
  marquee: afterImage,
  commercial: commercialImage,
  floor: floorSandingImage,
  door: heroDoorImage,
  plaster: beforeImage,
}

export default function RecentWorkSection() {
  const frameRef = useRef(null)
  const [position, setPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  function updateFromClientX(clientX) {
    const node = frameRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    if (!rect.width) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }

  function handlePointerDown(event) {
    if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') {
      return
    }
    setIsDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
    updateFromClientX(event.clientX)
  }

  function handlePointerMove(event) {
    if (!isDragging) return
    updateFromClientX(event.clientX)
  }

  function handlePointerEnd(event) {
    if (!isDragging) return
    setIsDragging(false)
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  }

  const roundedPosition = Math.round(position)

  return (
    <section
      id={recentWork.id}
      className="scroll-mt-24 bg-[#1E2723] py-20 text-[#F3EFE8] md:py-28 lg:py-32"
    >
      <Container>
        {/* Header */}
        <Reveal className="max-w-3xl">
          <p className="eyebrow eyebrow-light mb-6">{recentWork.eyebrow}</p>
          <h2 className="heading-section font-semibold tracking-[-0.025em] text-balance text-[#F3EFE8]">
            {headingStart}
            <span className="font-display font-medium text-[#F3EFE8] italic">
              {recentWork.headingItalic}
            </span>
            {headingEnd}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#F3EFE8]/72">
            {recentWork.sub}
          </p>
        </Reveal>

        {/* Part 1 — Interactive Before / After Comparison Slider */}
        <Reveal
          ref={frameRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="relative mt-12 aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-[28px] border border-[#F3EFE8]/20 bg-[#FAF7F2]0 touch-pan-y select-none"
        >
          {/* After layer (base) */}
          <img
            src={afterImage}
            alt={recentWork.comparison.afterAlt}
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
            draggable="false"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Before layer (clipped from right edge by slider position) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={beforeImage}
              alt={recentWork.comparison.beforeAlt}
              width="1440"
              height="900"
              loading="lazy"
              decoding="async"
              draggable="false"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Subtle top/bottom vignette for corner label legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#1B221F]/55 to-transparent"
          />

          {/* Corner pills */}
          <span className="pointer-events-none absolute top-4 left-4 z-10 inline-flex items-center rounded-full border border-[#F3EFE8]/28 bg-[#1E2723]/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F3EFE8] uppercase sm:top-5 sm:left-5">
            {recentWork.comparison.beforeLabel}
          </span>
          <span className="pointer-events-none absolute top-4 right-4 z-10 inline-flex items-center rounded-full border border-[#F3EFE8]/28 bg-[#1E2723]/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F3EFE8] uppercase sm:top-5 sm:right-5">
            {recentWork.comparison.afterLabel}
          </span>

          {/* Vertical divider + circular handle (transform-based for smooth motion) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-0 items-center justify-center"
            style={{ left: `${position}%` }}
          >
            <span className="absolute inset-y-0 w-px bg-[#F3EFE8]" />
            <span
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3EFE8] text-[#1B221F] transition-transform duration-150 ease-[var(--ease-editorial)] ${
                isDragging ? 'scale-105' : ''
              } ${isFocused ? 'ring-2 ring-[#F3EFE8] ring-offset-2 ring-offset-[#1B221F]' : ''}`}
            >
              <Icon name="MoveHorizontal" className="h-5 w-5" />
            </span>
          </div>

          {/* Keyboard-accessible range fallback */}
          <input
            type="range"
            min="0"
            max="100"
            value={roundedPosition}
            aria-label={recentWork.comparison.ariaLabel}
            onChange={(event) => setPosition(Number(event.target.value))}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="sr-only"
          />
        </Reveal>

        {/* Part 2 — 6-card Recent Work Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recentWork.items.map((item, index) => (
            <Reveal
              as="article"
              key={item.number}
              delay={index * 70}
              className="group editorial-card-lift relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[#F3EFE8]/18 bg-[#FAF7F2]0"
            >
              <img
                src={projectImages[item.imageKey]}
                alt={item.imageAlt}
                width="960"
                height="720"
                loading="lazy"
                decoding="async"
                className={`image-reveal h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.03] ${item.objectPosition}`}
              />

              {/* Subtle bottom gradient for legible caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B221F]/82 via-[#1B221F]/15 to-transparent"
              />

              {/* Top-left index badge */}
              <span className="pointer-events-none absolute top-4 left-4 inline-flex h-8 items-center rounded-full border border-[#F3EFE8]/28 bg-[#1E2723]/75 px-3 text-[11px] font-semibold tracking-[0.14em] text-[#F3EFE8] tabular-nums">
                {item.number}
              </span>

              {/* Top-right floating corner arrow */}
              <a
                href="#/contact"
                aria-label={`${item.title} in ${item.area} — request a quote`}
                className="corner-arrow absolute top-4 right-4 z-10"
              >
                <Icon name="ArrowUpRight" className="h-4 w-4" />
              </a>

              {/* Bottom caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <h3 className="font-display text-[1.55rem] leading-[1.08] font-semibold tracking-[-0.015em] text-[#F3EFE8]">
                  {item.title}
                </h3>
                <span className="shrink-0 rounded-full border border-[#F3EFE8]/28 bg-[#1E2723]/70 px-3 py-1 text-[11px] font-semibold tracking-[0.1em] text-[#F3EFE8] uppercase">
                  {item.area}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}


