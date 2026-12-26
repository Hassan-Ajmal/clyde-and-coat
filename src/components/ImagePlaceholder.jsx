/*
  Labelled photo placeholder. Pass a label and a Tailwind aspect-ratio
  class (e.g. "aspect-[4/5] lg:aspect-video") so the panel holds its
  shape and layout never shifts when real photos are swapped in.
*/
export default function ImagePlaceholder({ label, aspectClass = 'aspect-[16/9]' }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex w-full items-center justify-center overflow-hidden rounded-card border border-line bg-surface p-6 text-center sm:p-10 ${aspectClass}`}
    >
      <p className="max-w-md text-sm leading-relaxed text-muted">{label}</p>
    </div>
  )
}
