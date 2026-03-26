'use client'

import Image from 'next/image'

import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Button } from '@/components/ui/button'
import Typography from '@/components/ui/typography'
import { Creator } from '@/lib/types'
import { cn } from '@/lib/utils'
import Link from 'next/link'

type CreatorCardProps = Creator & {
  className?: string
  hideCategoriesOnMobile?: boolean
}

export default function CreatorCard({
  slug,
  images,
  name,
  categories,
  className,
  hideCategoriesOnMobile = false,
}: CreatorCardProps) {
  return (
    <div
      className={cn(
        'group overflow-hidden rounded-2xl transition-[border-radius] duration-300 hover:rounded-[40px]',
        className,
      )}
    >
      <AspectRatio ratio={12 / 19} className="relative">
        <Image
          src={images[0]}
          alt={`${name} creator card`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 22vw"
        />

        <div className="from-background/0 via-background/0 to-background/0 absolute inset-0 bg-linear-to-t" />
        <div className="pointer-events-none absolute inset-0 z-1 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute top-4 left-4 z-10 transition-opacity duration-300 group-hover:opacity-0">
          <Typography variant="headlineSm" weight="semibold" className="text-white">
            {name}
          </Typography>
        </div>

        <div
          className={cn(
            'absolute bottom-4 left-4 z-10 flex flex-wrap gap-2 transition-opacity duration-300 group-hover:opacity-0',
            hideCategoriesOnMobile && 'hidden md:flex',
          )}
        >
          {categories.slice(0, 2).map((category) => (
            <span
              key={`${name}-${category}`}
              className="rounded-md bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
            >
              {category}
            </span>
          ))}
        </div>

        <Link href={`/creators/${slug}`} className="absolute inset-0 z-20 md:hidden">
          <span className="sr-only">View {name} profile</span>
        </Link>

        <div className="absolute inset-0 z-20 hidden items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:flex">
          <Link href={`/creators/${slug}`}>
            <Button
              variant="outline"
              size="sm"
              className="border-white bg-transparent text-white hover:bg-transparent hover:text-white"
            >
              View profile
            </Button>
          </Link>
        </div>
      </AspectRatio>
    </div>
  )
}
