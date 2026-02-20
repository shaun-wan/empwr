'use client'

import Image from 'next/image'

import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import { useIsMobile } from '@/hooks/useBreakpoints'
import { NAV_LINK_URL } from '@/lib/constants'
import Link from 'next/link'

export default function Contact() {
  const isMobile = useIsMobile()

  return (
    <section className="mb-16 w-full md:mb-32">
      <Container>
        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl">
          <Image
            src="/images/contact.jpg"
            alt="Contact banner"
            width={1312}
            height={560}
            className="h-[300px] w-full object-cover md:h-[420px]"
            priority={false}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="px-6 text-center md:px-12">
              <Typography
                variant="displayMd"
                weight="medium"
                className="text-[34px]/[40px] text-white"
              >
                Got questions? {isMobile ? <br /> : ''}A wild idea?
              </Typography>
              <Typography variant="bodyMd" className="mt-4 text-orange-100">
                We&apos;ll get you started or help you dream bigger.
              </Typography>

              <Link href={NAV_LINK_URL.CONTACT}>
                <Button variant="outline" size={isMobile ? 'sm' : 'md'} className="mt-8">
                  Contact us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
