'use client'

import AutoScroll from 'embla-carousel-auto-scroll'
import useEmblaCarousel from 'embla-carousel-react'
import { useRef } from 'react'

import CreatorCard from '@/components/creators/CreatorCard'
import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import creatorsData from '@/data/creators.json'
import { Creator } from '@/lib/types'
import Link from 'next/link'

// TODO: Temporary filter out creators with no images
const creators = (creatorsData as Creator[]).filter(
  (creator) => !['genio', 'sir-fathi'].includes(creator.slug),
)

export default function Creators() {
  const creatorsList = [...creators, ...creators]

  const autoScroll = useRef(
    AutoScroll({
      speed: 2,
      startDelay: 0,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
      playOnInit: true,
    }),
  )
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      dragFree: true,
    },
    [autoScroll.current],
  )

  return (
    <section className="relative mb-24 w-full overflow-hidden pt-10 md:mb-32">
      <Container>
        <Typography variant="bodyMd" className="mb-4 text-xs">
          // OUR CREATORS
        </Typography>
        <Typography variant="displayMd" weight="semibold">
          Collaborate with creators who shape culture
        </Typography>
      </Container>

      <div className="mt-16 md:mt-8" aria-label="Creators marquee carousel">
        <div
          ref={emblaRef}
          className="overflow-hidden"
          onMouseEnter={() => emblaApi?.plugins()?.autoScroll?.stop()}
          onMouseLeave={() => emblaApi?.plugins()?.autoScroll?.play(0)}
        >
          <div className="-ml-4 flex">
            {creatorsList.map((creator, index) => (
              <div key={`${creator.name}-${index}`} className="shrink-0 pl-10 2xl:pl-12">
                <CreatorCard {...creator} className="w-[240px] 2xl:w-[280px]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Container>
        <div className="mt-12 flex justify-center">
          <Link href="/creators">
            <Button size="md">View all creators</Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
