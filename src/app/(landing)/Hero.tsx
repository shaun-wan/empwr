import Typography from '@/components/ui/typography'

export default function Hero() {
  return (
    <section className="w-full overflow-hidden">
      <div className="relative aspect-9/16 md:aspect-video w-full h-[90vh]">
        <video
          className="h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          preload="metadata"
        >
          {/* TODO: change video asset to streaming online */}
          <source src="/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-background/25" />

      <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
        <Typography variant="displayLg" weight="semibold" className="text-white text-[38px]">
          The Creator-led
          <br />
          Social Company
        </Typography>
      </div>

      <div className="absolute inset-x-0 bottom-28 hidden md:flex justify-center px-6 text-center">
        <Typography variant="bodyMd" className="text-white font-semibold">
          Scroll to continue
        </Typography>
      </div>
    </section>
  )
}
