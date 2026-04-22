'use client'

import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import testimonialsData from '@/data/testimonials.json'
import clsx from 'clsx'
import Fade from 'embla-carousel-fade'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

const QUOTE_ICON_PADDING_MOBILE = 'w-[50px]'

type Testimonial = {
  image: string
  imageOrientation: string
  brand: string
  name: string
  title: string
  quote: string
}

const TestimonialBlock = ({
  name,
  title,
  quote,
  scrollProgress,
}: {
  name: string
  title: string
  quote: string
  scrollProgress: number
}) => {
  const ProgressBar = (
    <div className="mt-8 flex items-center">
      <div className={`${QUOTE_ICON_PADDING_MOBILE} md:hidden`} />
      <div className="bg-primary/25 h-1.5 w-2/3 overflow-hidden rounded-full md:w-[170px] xl:w-[220px]">
        <div
          className="bg-primary h-full rounded-full transition-[width] duration-200 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </div>
  )

  return (
    <div className="flex w-full flex-col md:flex-row md:items-start md:justify-between md:gap-8">
      <div className="hidden md:block md:min-w-[350px] md:pt-1">
        <Typography variant="headlineSm" weight="medium" className="text-white">
          {name}
        </Typography>
        <Typography variant="bodyLg" className="mt-1 text-gray-400">
          {title}
        </Typography>

        {ProgressBar}
      </div>

      <div className="flex flex-row items-start pr-1 md:gap-6 md:pr-0">
        <div className={`flex shrink-0 ${QUOTE_ICON_PADDING_MOBILE}`}>
          <Typography
            variant="displayLg"
            weight="bold"
            className="text-primary -mt-3.5 text-[60px] md:mt-4 md:text-[90px]/[52px]"
          >
            &ldquo;
          </Typography>
        </div>
        <div className="flex-1">
          <Typography
            variant="headlineSm"
            className="w-full text-lg text-white md:w-5/6"
            dangerouslySetInnerHTML={{ __html: quote.replace(/\n/g, '<br /><br />') }}
          />
        </div>
      </div>

      <div className="flex w-full flex-col md:hidden">
        <div className="flex grow">
          <div className={`${QUOTE_ICON_PADDING_MOBILE}`} />
          <div className="mt-6">
            <Typography variant="headlineSm" weight="medium" className="text-white">
              {name}
            </Typography>
            <Typography variant="bodyLg" className="mt-1 text-gray-400">
              {title}
            </Typography>
          </div>
        </div>

        {ProgressBar}
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [autoplayResetKey, setAutoplayResetKey] = useState(0)
  const [slideHeight, setSlideHeight] = useState<number | undefined>(undefined)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Fade()])

  const testimonials = testimonialsData as Testimonial[]

  const onSelect = useCallback(
    (api: ReturnType<typeof useEmblaCarousel>[1]) => {
      if (!api) return
      const currentIndex = api.selectedScrollSnap()
      setSelectedIndex(currentIndex)
      const progress = currentIndex / (testimonials.length - 1)
      setScrollProgress(progress * 100)
    },
    [testimonials],
  )

  const onTabClick = useCallback(
    (index: number) => {
      if (!emblaApi) return
      emblaApi.scrollTo(index)
      setAutoplayResetKey((prev) => prev + 1)
    },
    [emblaApi],
  )

  useEffect(() => {
    if (!emblaApi) return

    onSelect(emblaApi)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  useEffect(() => {
    if (!emblaApi) return

    const intervalId = window.setInterval(() => {
      emblaApi.scrollNext()
    }, 8000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [autoplayResetKey, emblaApi])

  useEffect(() => {
    const activeSlide = slideRefs.current[selectedIndex]
    if (!activeSlide) return

    const updateHeight = () => {
      setSlideHeight(activeSlide.getBoundingClientRect().height)
    }

    updateHeight()

    const resizeObserver = new ResizeObserver(updateHeight)
    resizeObserver.observe(activeSlide)

    return () => {
      resizeObserver.disconnect()
    }
  }, [selectedIndex])

  return (
    <section className="mb-24 w-full overflow-hidden md:mb-32">
      <Container>
        <Typography variant="bodyMd" className="mb-4 text-xs text-white/70">
          // TESTIMONIALS
        </Typography>
        <Typography variant="displayMd" weight="semibold" className="text-white">
          Authentic Collaborations, Real Results
        </Typography>

        <div className="mt-12 py-7 md:mt-14 md:py-10">
          <div className="flex flex-col gap-10 md:gap-12">
            <div className="flex items-center gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={`${testimonial.brand}-tab`} className="relative">
                  {index !== selectedIndex && (
                    <div
                      className="absolute inset-0 cursor-pointer bg-black/70"
                      onClick={() => onTabClick(index)}
                    />
                  )}
                  <Image
                    key={`${testimonial.brand}-tab`}
                    src={testimonial.image}
                    alt={`${testimonial.brand} logo`}
                    width={44}
                    height={44}
                    className={clsx(
                      'cursor-pointer bg-black object-contain',
                      testimonial.imageOrientation === 'portrait' ? 'h-11 w-11' : 'h-7 w-28',
                    )}
                    onClick={() => onTabClick(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                </div>
              ))}
            </div>

            <div
              ref={emblaRef}
              className="overflow-hidden transition-[height] duration-300 ease-out"
              style={{ height: slideHeight }}
            >
              <div className="flex items-start">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.name}
                    ref={(el) => {
                      slideRefs.current[index] = el
                    }}
                    className="min-w-0 flex-[0_0_100%]"
                  >
                    <TestimonialBlock {...testimonial} scrollProgress={scrollProgress} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
