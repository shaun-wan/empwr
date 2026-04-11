import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import { NAV_LINK_URL } from '@/lib/constants'
import Image from 'next/image'
import Link from 'next/link'

export default function About() {
  return (
    <section className="mb-24 w-full overflow-hidden md:mb-32">
      <Container>
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
          <Typography
            variant="displayLg"
            weight="semibold"
            className="bg-[url('/loop.gif')] bg-cover bg-clip-text bg-center text-[40px] text-transparent md:w-3/4 md:text-[57px]/[64px]"
            // alternative option:
            // className="text-opacity-50 bg-[url('/loop2.gif')] bg-cover bg-clip-text bg-top text-[40px] text-transparent md:w-3/4 md:text-[57px]/[64px]"
          >
            We help brands earn relevance by building social culture with creators
          </Typography>
        </div>

        <div className="flex flex-col items-center justify-center">
          <Typography variant="bodyMd" className="text-xs">
            // THE TEAM
          </Typography>
          <Typography
            variant="displayMd"
            weight="semibold"
            className="text-center text-[40px]/[45px]"
          >
            Led by a Creator-forward Team
          </Typography>
          <div className="my-16 flex w-full items-center justify-center">
            <div className="relative h-[402px] w-full overflow-hidden rounded-lg md:h-[456px] md:w-[675px]">
              <Image
                src="/images/team-test-v1.jpg"
                alt="Team photo"
                fill
                style={{ objectFit: 'cover', objectPosition: '50% 80%' }}
              />
            </div>
          </div>

          <Typography variant="headlineLg" className="text-center text-[28px] md:w-3/4">
            empwr combines real creator experience and deep social expertise, built for the modern
            creator economy
          </Typography>
          <div className="mt-6 flex flex-col items-center justify-center md:mt-16">
            <Link href={NAV_LINK_URL.ABOUT}>
              <Button size="md">Our Story</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
