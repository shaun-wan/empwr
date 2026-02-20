'use client'

import AutoScroll from 'embla-carousel-auto-scroll'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useRef } from 'react'

import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'

// TODO: Refactor this into a file
const creators = [
  { name: 'Izzy the Fizzy', categories: ['Fashion'], image: '/images/creators/izzy.jpg' },
  { name: 'Sarah', categories: ['Beauty', 'Lifestyle'], image: '/images/creators/sarah.jpg' },
  { name: 'Sofyan K', categories: ['VFX', 'Travel'], image: '/images/creators/sofyan.jpg' },
  {
    name: 'Parvati Putri',
    categories: ['Wellness', 'Beauty'],
    image: '/images/creators/pravati.jpg',
  },
  {
    name: 'David and the boys',
    categories: ['Lifestyle', 'Kids'],
    image: '/images/creators/david.jpg',
  },
  { name: 'Chewy', categories: ['Lifestyle', 'Dogs'], image: '/images/creators/chewy.jpg' },
]

const CreatorCard = ({
  image,
  name,
  categories,
}: {
  image: string
  name: string
  categories: string[]
}) => {
  return (
    <div className="overflow-hidden rounded-2xl">
      <AspectRatio ratio={12 / 19} className="relative">
        <Image
          src={image}
          alt={`${name} creator card`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 22vw"
        />

        <div className="from-background/0 via-background/0 to-background/0 absolute inset-0 bg-linear-to-t" />

        <div className="absolute top-4 left-4 z-10">
          <Typography variant="headlineSm" weight="semibold" className="text-white">
            {name}
          </Typography>
        </div>

        <div className="absolute bottom-4 left-4 z-10 flex flex-wrap gap-2">
          {categories.slice(0, 2).map((category) => (
            <span
              key={`${name}-${category}`}
              className="rounded-md bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
            >
              {category}
            </span>
          ))}
        </div>
      </AspectRatio>
    </div>
  )
}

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
    <section className="mb-24 w-full overflow-hidden md:mb-32">
      <Container>
        <Typography variant="bodyMd" className="mb-4 text-xs">
          // OUR CREATORS
        </Typography>
        <Typography variant="displayMd" weight="semibold" className="text-[40px]/[45px]">
          Collaborate with creators who shape culture
        </Typography>
      </Container>

      <div className="mt-8" aria-label="Creators marquee carousel">
        <div
          ref={emblaRef}
          className="overflow-hidden"
          onMouseEnter={() => emblaApi?.plugins()?.autoScroll?.stop()}
          onMouseLeave={() => emblaApi?.plugins()?.autoScroll?.play(0)}
        >
          <div className="-ml-4 flex">
            {creatorsList.map((creator, index) => (
              <div
                key={`${creator.name}-${index}`}
                className="w-[220px] shrink-0 pl-6 2xl:w-[280px] 2xl:pl-10"
              >
                <CreatorCard {...creator} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Container>
        <div className="mt-12 flex justify-center">
          <Button size="md">View all creators</Button>
        </div>
      </Container>
    </section>
  )
}
