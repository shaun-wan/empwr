import InstagramIcon from '@/components/icons/InstagramIcon'
import LinkedInIcon from '@/components/icons/LinkedInIcon'
import MoveUpRightIcon from '@/components/icons/MoveUpRightIcon'
import TikTokIcon from '@/components/icons/TikTokIcon'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import { SOCIAL_MEDIA_LINKS } from '@/lib/constants'
import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <section className="bg-[url('/images/footer/mobile.jpg')] bg-cover bg-center md:bg-[url('/images/footer/desktop.jpg')]">
      <Container>
        <footer className="border-t border-gray-300">
          <div className="py-12 md:py-16">
            <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-12">
              {/* Copyright display for desktop */}
              <div className="hidden flex-col gap-4 md:flex">
                <Typography variant="bodyLg" className="text-gray-300">
                  © {new Date().getFullYear()} Empwr Asia
                </Typography>
              </div>

              <div className="flex flex-col gap-8">
                <Typography variant="titleMd">
                  <Link
                    href="/creators"
                    className="hover:text-primary text-white transition-colors"
                  >
                    Creators
                  </Link>
                </Typography>
                <Typography variant="titleMd">
                  <Link href="/work" className="hover:text-primary text-white transition-colors">
                    Work
                  </Link>
                </Typography>
                <Typography variant="titleMd">
                  <Link href="/about" className="hover:text-primary text-white transition-colors">
                    About
                  </Link>
                </Typography>
                <Typography variant="titleMd">
                  <Link href="/contact" className="hover:text-primary text-white transition-colors">
                    Contact us
                  </Link>
                </Typography>
                {/* Privacy Policy and Terms of Use display for mobile */}
                <div className="flex flex-col gap-8 md:hidden">
                  <Typography variant="titleMd">
                    <Link
                      href="/privacy-policy"
                      className="hover:text-primary text-white transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </Typography>
                  <Typography variant="titleMd">
                    <Link href="/terms" className="hover:text-primary text-white transition-colors">
                      Terms of Use
                    </Link>
                  </Typography>
                </div>
              </div>

              <div className="hidden flex-col gap-8 md:flex">
                <div className="flex flex-col gap-8">
                  <Typography variant="titleMd">
                    <Link
                      href="/privacy-policy"
                      className="hover:text-primary text-white transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </Typography>
                  <Typography variant="titleMd">
                    <Link href="/terms" className="hover:text-primary text-white transition-colors">
                      Terms of Use
                    </Link>
                  </Typography>
                </div>
              </div>

              {/* Social Media Links for desktop */}
              <div className="hidden flex-col gap-8 md:flex">
                <span className="flex">
                  <a
                    href={SOCIAL_MEDIA_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary flex items-center gap-2 text-white transition-colors"
                  >
                    <MoveUpRightIcon className="fill-white" />
                    <Typography variant="titleMd">LinkedIn</Typography>
                  </a>
                </span>
                <span className="flex">
                  <a
                    href={SOCIAL_MEDIA_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary flex items-center gap-2 text-white transition-colors"
                  >
                    <MoveUpRightIcon className="fill-white" />
                    <Typography variant="titleMd">Instagram</Typography>
                  </a>
                </span>
                <span className="flex">
                  <a
                    href={SOCIAL_MEDIA_LINKS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary flex items-center gap-2 text-white transition-colors"
                  >
                    <MoveUpRightIcon className="fill-white" />
                    <Typography variant="titleMd">TikTok</Typography>
                  </a>
                </span>
              </div>
            </div>

            {/* Social Media Links for mobile */}
            <div className="flex w-full flex-row justify-center gap-8 md:hidden">
              <a
                href={SOCIAL_MEDIA_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary flex items-center gap-2 text-white transition-colors"
              >
                <LinkedInIcon className="hover:fill-primary focus:fill-primary fill-white transition-colors" />
              </a>
              <a
                href={SOCIAL_MEDIA_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary flex items-center gap-2 text-white transition-colors"
              >
                <InstagramIcon className="hover:fill-primary focus:fill-primary fill-white transition-colors" />
              </a>
              <a
                href={SOCIAL_MEDIA_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary flex items-center gap-2 text-white transition-colors"
              >
                <TikTokIcon className="hover:fill-primary focus:fill-primary fill-white transition-colors" />
              </a>
            </div>

            <div className="my-12 md:mt-24 md:mb-2">
              <div className="hidden md:flex">
                <Image
                  src="/images/logo-white.svg"
                  alt="Empwr Logo"
                  width={1200}
                  height={100}
                  className="h-auto w-full"
                />
              </div>
              <div className="flex md:hidden">
                <Image
                  src="/images/logo-orange.svg"
                  alt="Empwr Logo"
                  width={1200}
                  height={100}
                  className="h-auto w-full"
                />
              </div>
            </div>

            {/* Copyright display for mobile */}
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row md:hidden">
              <div className="flex items-center gap-2">
                <Typography variant="bodyLg" className="text-gray-300">
                  © {new Date().getFullYear()} Empwr Asia
                </Typography>
              </div>
            </div>
          </div>
        </footer>
      </Container>
    </section>
  )
}
