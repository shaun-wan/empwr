'use client'

import { AspectRatio } from '@/components/ui/aspect-ratio'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

type Props = {
  images: string[]
  name: string
}

export default function CreatorImageCarousel({ images, name }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    const onSelect = (api: ReturnType<typeof useEmblaCarousel>[1]) => {
      if (!api) return

      setSelectedIndex(api.selectedScrollSnap())
    }

    if (!emblaApi) return

    onSelect(emblaApi)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi])

  const hasMultiple = images.length > 1

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <div ref={emblaRef} className="overflow-hidden rounded-2xl">
        <div className="flex">
          {images.map((src, i) => (
            <div key={i} className="min-w-0 flex-[0_0_100%]">
              <AspectRatio ratio={4 / 5}>
                <Image
                  src={src}
                  alt={`${name} portrait ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
              </AspectRatio>
            </div>
          ))}
        </div>
      </div>

      {hasMultiple && (
        <div className="mt-3 flex justify-center gap-3">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to image ${i + 1}`}
              className={`h-2 w-2 rounded-full transition-all duration-200 ${
                i === selectedIndex ? 'bg-primary' : 'bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
