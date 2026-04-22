import Typography from '@/components/ui/typography'
import Image from 'next/image'

export default function Intro() {
  return (
    <section className="my-16 flex w-full flex-col items-center justify-center md:my-28">
      <div className="flex w-full flex-col items-center justify-center text-center md:w-3/5 xl:w-3/4">
        <Typography variant="headlineMd">
          <span className="text-primary">empwr</span> was built at the intersection of creators,
          culture, and strategy.
          <br />
          <br />
          What started as a shared frustration with how brands approach content, became a deliberate
          decision to build something better that&apos;s creator-led, insight-driven, and culturally
          relevant.
        </Typography>
      </div>

      <div className="relative my-24 flex w-11/12 flex-col items-center justify-center text-center">
        <div className="relative h-[395px] w-full">
          <Image
            src="/images/about/team.jpg"
            alt="Born to Create"
            width={1072}
            height={395}
            className="h-[395px] w-full rounded-md"
            style={{ objectFit: 'cover', objectPosition: '50% 60%' }}
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-md"
            style={{
              background: 'rgba(183, 52, 12, 0.4)',
              mixBlendMode: 'multiply',
            }}
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <Typography
            variant="displayLg"
            weight="semibold"
            className="w-3/4 text-white md:mb-10 md:w-full"
          >
            Born to Create
          </Typography>
        </div>
      </div>

      <div className="flex w-full flex-col items-center justify-center text-center md:w-3/5 2xl:w-3/4">
        <Typography variant="headlineMd">
          empwr exists to help creators and brands create work that feels human. Not templated, not
          corporate, not forced.
          <br />
          <br />
          We believe the most powerful ideas don&apos;t start with formats or algorithms, but with
          perspective, lived experience, and cultural understanding
        </Typography>
      </div>
    </section>
  )
}
