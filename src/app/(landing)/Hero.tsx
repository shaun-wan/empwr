import Typography from '@/components/ui/typography'

export default function Hero() {
  return (
    <section className="w-full overflow-hidden">
      <div className="relative aspect-9/16 h-[90vh] w-full md:aspect-video">
        <video
          className="h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          preload="metadata"
          // TODO: change poster image
          poster="/hero-poster.jpg"
        >
          <source src="/hero-test-v1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="bg-background/35 pointer-events-none absolute inset-0 h-screen" />

        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <Typography variant="displayLg" weight="semibold" className="text-[38px] text-white">
            The Creator-led
            <br />
            Social Company
          </Typography>
        </div>

        <div className="absolute inset-x-0 bottom-10 hidden justify-center px-6 text-center md:flex">
          <Typography variant="bodyMd" className="font-semibold text-white">
            Scroll to continue
          </Typography>
        </div>
      </div>
    </section>
  )
}
