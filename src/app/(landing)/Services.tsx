'use client'

import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import { useIsMobile } from '@/hooks/useBreakpoints'
import { CONTAINER_PADDING_CLASS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

type Service = {
  title: string
  description: string
  image: string
}

const services: Service[] = [
  {
    title: 'Strategy for Social, PR & Creators',
    description:
      'We turn your brand goals into a focused communication blueprint, shaping what to say, how to say it, and where it lives.',
    image: '/images/services/service-strategy.jpg',
  },
  {
    title: 'Social Media Management & Content Production',
    description:
      'We plan, create, and manage content that stays on-brand, consistent, and built to engage communities across your pages.',
    image: '/images/services/service-social.png',
  },
  {
    title: 'Creator Campaigns & Long Term Engagement',
    description:
      'We partner with leading local creators across industries and content types to produce impactful campaigns that resonate.',
    image: '/images/services/service-creator.png',
  },
  {
    title: 'Events & PR Engagement',
    description:
      'We work with creators to deliver impactful event activations and PR engagement that build awareness and cultural relevance.',
    image: '/images/services/service-events.png',
  },
]

function SectionHeading() {
  return (
    <>
      <Typography variant="bodyMd" className="mb-4 text-xs">
        // OUR SERVICES
      </Typography>
      <Typography variant="displayMd" weight="semibold" className="text-[40px]/[45px]">
        Here&apos;s how empwr creates impact
      </Typography>
    </>
  )
}

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const isMobile = useIsMobile()

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length)
    }, 15000)
  }

  useEffect(() => {
    resetTimer()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const handleCardClick = (index: number) => {
    if (index === activeIndex) return
    setActiveIndex(index)
    resetTimer()
  }

  if (isMobile) {
    return (
      <section className="mb-24 w-full md:mb-32">
        <Container>
          <SectionHeading />
        </Container>

        <div
          className={cn(
            CONTAINER_PADDING_CLASS,
            'scrollbar-hide mt-10 flex w-full flex-row gap-8 overflow-x-auto',
          )}
        >
          {services.map((service) => {
            return (
              <div key={service.title} className="w-2/3 shrink-0">
                <div className="flex min-h-[185px] flex-col gap-2">
                  <Typography
                    variant="headlineSm"
                    weight="semibold"
                    className="text-[18px] text-white"
                  >
                    {service.title}
                  </Typography>

                  <Typography variant="bodyLg" className="text-[#C3C2C2]">
                    {service.description}
                  </Typography>
                </div>

                <Image
                  src={service.image}
                  alt={service.title}
                  width={269}
                  height={439}
                  sizes="(max-width: 768px) 100vw, 100vw"
                  className="mt-6 h-[439px] rounded-[12px] object-cover"
                  loading="lazy"
                />
              </div>
            )
          })}
        </div>
      </section>
    )
  }

  return (
    <section className="mb-24 hidden w-full md:mb-32 md:block">
      <Container>
        <SectionHeading />

        <div className="mt-10 flex flex-col gap-4 lg:mt-12 lg:flex-row lg:gap-5">
          {services.map((service, index) => {
            const isActive = index === activeIndex

            return (
              <div
                key={service.title}
                onClick={() => handleCardClick(index)}
                className={cn(
                  'relative cursor-pointer rounded-[12px] border p-5 text-left transition-[flex,border-color,flex-basis] duration-500 ease-out lg:min-h-[520px] lg:p-6',
                  isActive
                    ? 'border-[#73260F] lg:flex-[2.2] lg:basis-[608px]'
                    : 'border-white/20 hover:border-white/35 lg:flex-1 lg:basis-[200px]',
                )}
              >
                {isActive && (
                  <div
                    className="absolute top-0 right-0 -z-10 h-[303px] w-[231px] rounded-tr-[12px] bg-[url('/images/services/blob.svg')]"
                    aria-hidden="true"
                  />
                )}
                <div
                  className={cn(
                    'flex h-full w-full flex-col justify-center lg:flex-row lg:items-stretch',
                    isActive && 'gap-6',
                  )}
                >
                  <div
                    className={cn(
                      'relative overflow-hidden rounded-[12px] duration-500 ease-out',
                      isActive
                        ? 'mb-1 h-[514px] w-full max-w-full lg:mr-6 lg:mb-0 lg:h-auto lg:w-[281px] lg:max-w-[281px]'
                        : 'h-0 w-0 max-w-0 lg:mr-0',
                    )}
                  >
                    <div
                      className={cn(
                        'relative h-full w-full transition-opacity duration-700 ease-in',
                        isActive ? 'opacity-100' : 'opacity-0',
                      )}
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  </div>

                  <div
                    className={cn(
                      'flex flex-1 flex-col justify-between lg:w-[150px] lg:min-w-[150px] lg:flex-none',
                      isActive && 'lg:w-[260px] lg:min-w-[260px]',
                    )}
                  >
                    <Typography variant="headlineSm" weight="semibold" className="text-white">
                      {service.title}
                    </Typography>

                    <Typography
                      variant="bodyLg"
                      className={cn('mt-6 text-[18px] text-[#C3C2C2]', !isActive && 'lg:mt-auto')}
                    >
                      {service.description}
                    </Typography>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
