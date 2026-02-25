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
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
          {/* TODO: update tagline background image gif */}
          <Typography
            variant="displayLg"
            weight="semibold"
            className="bg-[url('/tagline.gif')] bg-cover bg-clip-text bg-center text-[40px] text-transparent md:w-3/4 md:text-[57px]/[64px]"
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
            Not an Agency Team. A Creator-forward Team
          </Typography>
          <div className="my-20 flex items-center justify-center">
            <Image src="/images/about.png" alt="Team" width={451} height={328} />
          </div>
          <Typography variant="headlineLg" className="text-center text-[28px] md:w-3/4">
            empwr brings together more than a decade of industry leadership, creator excellence with
            an engaged community, and talent development prowess built for the modern creator
            economy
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
