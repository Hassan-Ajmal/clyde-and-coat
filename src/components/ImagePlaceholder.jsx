/*
  Labelled photo placeholder. Pass a label, a Tailwind aspect-ratio
  class and an optional corner shape so the panel holds its shape
  and layout never shifts when real photos are swapped in.
*/
export default function ImagePlaceholder({
  label,
  aspectClass = 'aspect-[16/9]',
  shapeClass = 'rounded-card',
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex w-full items-center justify-center overflow-hidden border border-line bg-surface p-6 text-center sm:p-10 ${shapeClass} ${aspectClass}`}
    >
      <p className="max-w-md text-sm leading-relaxed text-muted">{label}</p>
    </div>
  )
}
