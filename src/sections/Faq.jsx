import { useState } from 'react'
import { faq } from '../content.js'
import Section from '../components/ui/Section.jsx'
import Icon from '../components/ui/Icon.jsx'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Section id={faq.id} eyebrow={faq.eyebrow} heading={faq.heading} tone="surface">
      <div className="max-w-3xl divide-y divide-line border-y border-line">
        {faq.items.map((item, i) => {
          const open = openIndex === i
          return (
            <div key={item.q}>
              <button
                className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold"
                onClick={() => setOpenIndex(open ? -1 : i)}
                aria-expanded={open}
              >
                {item.q}
                <Icon
                  name="ChevronDown"
                  className={`h-5 w-5 shrink-0 text-accent transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </button>
              {open && <p className="pr-8 pb-6 leading-relaxed text-muted">{item.a}</p>}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
