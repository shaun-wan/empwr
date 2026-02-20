'use client'

import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import clsx from 'clsx'
import Fade from 'embla-carousel-fade'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'

const QUOTE_ICON_PADDING_MOBILE = 'w-[50px]'

const TestimonialBlock = ({
  name,
  title,
  quote,
}: {
  name: string
  title: string
  quote: string
}) => {
  return (
    <div className="flex w-full flex-col md:flex-row md:items-start md:justify-between md:gap-8">
      <div className="hidden md:block md:min-w-[350px] md:pt-1">
        <Typography variant="headlineSm" weight="medium" className="text-white">
          {name}
        </Typography>
        <Typography variant="bodyLg" className="mt-1 text-gray-400">
          {title}
        </Typography>
      </div>

      <div className="flex flex-row items-start md:gap-6">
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
            variant="headlineMd"
            className="w-full text-lg text-white md:w-5/6 md:text-[28px]/[38px]"
          >
            {quote}
          </Typography>
        </div>
      </div>

      <div className="flex grow md:hidden">
        <div className={`${QUOTE_ICON_PADDING_MOBILE}`} />
        <div className="mt-6">
          <Typography variant="headlineSm" weight="medium" className="text-lg text-white">
            {name}
          </Typography>
          <Typography variant="bodyLg" className="mt-1 text-sm text-gray-400">
            {title}
          </Typography>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [autoplayResetKey, setAutoplayResetKey] = useState(0)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Fade()])

  // TODO: Refactor this into a file
  const testimonials = [
    {
      image: '/images/brands/dutch-lady-logo.svg',
      imageOrientation: 'portrait',
      brand: 'Dutch Lady',
      name: 'Savanah Wolf',
      title: 'Marketing Lead',
      quote:
        "Partnering with empwr has been a game-changer. They consistently deliver top-tier talent that fits our culture perfectly. Their professionalism and speed make recruitment effortless. We couldn't ask for a better strategic partner",
    },
    {
      image: '/images/brands/hotlink-logo.svg',
      imageOrientation: 'landscape',
      brand: 'Hotlink',
      name: 'Mark Zuckerberg',
      title: 'CEO of Meta',
      quote:
        "I love working with empwr. They are a great team and always deliver top-tier talent that fits our culture perfectly. Their professionalism and speed make recruitment effortless. We couldn't ask for a better strategic partner",
    },
  ]

  const onScroll = useCallback((api: ReturnType<typeof useEmblaCarousel>[1]) => {
    if (!api) return

    const progress = Math.max(0, Math.min(1, api.scrollProgress()))
    setScrollProgress(progress * 100)
  }, [])

  const onSelect = useCallback((api: ReturnType<typeof useEmblaCarousel>[1]) => {
    if (!api) return
    setSelectedIndex(api.selectedScrollSnap())
  }, [])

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

    onScroll(emblaApi)
    onSelect(emblaApi)
    emblaApi.on('scroll', onScroll)
    emblaApi.on('reInit', onScroll)
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)

    return () => {
      emblaApi.off('scroll', onScroll)
      emblaApi.off('reInit', onScroll)
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onScroll, onSelect])

  useEffect(() => {
    if (!emblaApi) return

    const intervalId = window.setInterval(() => {
      emblaApi.scrollNext()
    }, 8000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [autoplayResetKey, emblaApi])

  return (
    <section className="mb-24 w-full overflow-hidden md:mb-32">
      <Container>
        <Typography variant="bodyMd" className="mb-4 text-xs text-white/70">
          // TESTIMONIALS
        </Typography>
        <Typography
          variant="displayMd"
          weight="semibold"
          className="text-[38px]/[44px] text-white md:text-[48px]/[54px]"
        >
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

            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.name} className="min-w-0 flex-[0_0_100%]">
                    <TestimonialBlock {...testimonial} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center">
              <div className={`${QUOTE_ICON_PADDING_MOBILE} md:hidden`} />
              <div className="bg-primary/25 h-1.5 w-2/3 overflow-hidden rounded-full md:w-[170px] xl:w-[220px]">
                <div
                  className="bg-primary h-full rounded-full transition-[width] duration-200 ease-out"
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
