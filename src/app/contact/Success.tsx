import InstagramIcon from '@/components/icons/InstagramIcon'
import LinkedInIcon from '@/components/icons/LinkedInIcon'
import TikTokIcon from '@/components/icons/TikTokIcon'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import { SOCIAL_MEDIA_LINKS } from '@/lib/constants'
import Image from 'next/image'

export default function Success() {
  return (
    <Container>
      <section className="flex h-[85vh] flex-col items-center justify-center text-center md:h-[60vh]">
        <Image src="/icons/check.svg" alt="Success" width={120} height={120} />
        <Typography variant="displaySm" weight="medium">
          Your message has been submitted.
        </Typography>
        <Typography variant="bodyLg" className="my-3 text-center md:w-1/3">
          We will contact you as soon as possible. In the meantime, do follow us on our socials for
          latest updates!
        </Typography>

        <div className="my-8 flex w-full flex-row justify-center gap-8">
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
      </section>
    </Container>
  )
}
