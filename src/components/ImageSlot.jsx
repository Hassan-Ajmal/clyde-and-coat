import Icon from './ui/Icon.jsx'

export default function ImageSlot({ id, targetPath, aspect = '4:3', prompt, alt = prompt, src = null }) {
  const aspectClass = aspect === '16:10' ? 'aspect-[16/10]' : 'aspect-[4/3]'

  if (src) {
    return (
      <figure
        data-image-slot={id}
        data-target-path={targetPath}
        className={`relative w-full overflow-hidden rounded-[28px] border border-[#1B221F]/15 bg-[#FAF7F2] ${aspectClass}`}
      >
        <img
          src={src}
          alt={alt}
          width="1200"
          height="900"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </figure>
    )
  }

  return (
    <figure
      data-image-slot={id}
      data-target-path={targetPath}
      className={`relative isolate w-full overflow-hidden rounded-[28px] border border-[#1B221F]/20 bg-[#FAF7F2] ${aspectClass}`}
    >
      <div
        className="absolute inset-0 flex items-center justify-center pb-20 text-[#1B221F]/45"
        aria-hidden="true"
      >
        <Icon name="Image" className="h-8 w-8" />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 max-h-[72%] overflow-y-auto bg-[#1E2723]/92 px-4 py-3 text-xs leading-relaxed text-[#F3EFE8] sm:px-5 sm:py-4">
        <span className="block font-semibold">Target: {targetPath}</span>
        <span className="block">Aspect ratio: {aspect}</span>
        <span className="mt-1 block">Prompt: {prompt}</span>
      </figcaption>
    </figure>
  )
}
