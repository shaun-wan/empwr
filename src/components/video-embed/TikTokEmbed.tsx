'use client'

import clsx from 'clsx'
import Image from 'next/image'
import Script from 'next/script'
import { useMemo } from 'react'

type Props = {
  className?: string
  videoUrl: string
  sectionContent: React.ReactNode
}

// Backup if we need to convert embed to preview
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Preview = ({ videoUrl, thumbnail }: { videoUrl: string; thumbnail: string }) => {
  return (
    <div className="my-6 flex justify-center">
      <a
        href={videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative h-[500px] w-[320px] overflow-hidden rounded-2xl bg-black"
      >
        {thumbnail && (
          <Image
            src={thumbnail}
            alt="TikTok video"
            fill
            className="object-cover opacity-90 transition group-hover:opacity-100"
            priority
          />
        )}

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-700/90 transition group-hover:scale-110">
            ▶
          </div>
        </div>

        {/* Optional overlay */}
        <div className="absolute bottom-0 w-full bg-linear-to-t from-black/70 to-transparent p-3 text-sm text-white">
          Watch on TikTok
        </div>
      </a>
    </div>
  )
}

// Experimental. TikTok iframe embed does not allow customization. And it renders white background container if width is more than 323px
const IFrame = ({
  videoUrl,
  sectionContent,
}: {
  videoUrl: string
  sectionContent: React.ReactNode
}) => {
  const videoId = useMemo(() => {
    const match = videoUrl.match(/video\/(\d+)/)
    return match?.[1]
  }, [videoUrl])

  return (
    <>
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />
      <blockquote
        className="tiktok-embed rounded-sm"
        cite={videoUrl}
        data-video-id={videoId}
        style={{ maxWidth: '323px' }}
      >
        {sectionContent}
      </blockquote>
    </>
  )
}

export default function TikTokEmbed({ className, videoUrl, sectionContent }: Props) {
  return (
    <div className={clsx('mt-10 flex justify-center', className)}>
      <IFrame videoUrl={videoUrl} sectionContent={sectionContent} />
    </div>
  )
}
