import Icon from './ui/Icon.jsx'

const imageFiles = import.meta.glob('../assets/images/*.jpg', { eager: true, query: '?url', import: 'default' })

export default function ImageSlot({ id, targetPath, aspect = '4:3', prompt, alt = prompt }) {
  const aspectClass = aspect === '16:10' ? 'aspect-[16/10]' : 'aspect-[4/3]'
  const filename = targetPath.split('/').at(-1)
  const image = imageFiles[`../assets/images/${filename}`]
  return (
    <figure data-image-slot={id} data-target-path={targetPath} className={`relative isolate w-full overflow-hidden rounded-[28px] border border-[#790B13]/20 bg-[#790B13]/5 ${aspectClass}`}>
      {image ? <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" /> : <div className="absolute inset-0 flex items-center justify-center text-[#790B13]/65" aria-hidden="true"><Icon name="Image" className="h-8 w-8" /></div>}
      <figcaption className="absolute inset-x-0 bottom-0 max-h-[72%] overflow-y-auto bg-[#790B13]/90 px-4 py-3 text-xs leading-relaxed text-[#FFF0DC] sm:px-5 sm:py-4">
        <span className="block font-semibold">Target: {targetPath}</span>
        <span className="block">Aspect ratio: {aspect}</span>
        <span className="mt-1 block">Prompt: {prompt}</span>
      </figcaption>
    </figure>
  )
}
