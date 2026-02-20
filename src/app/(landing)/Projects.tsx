'use client'

import ProjectListing from '@/components/projects/ProjectListing'
import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import { useIsMobile } from '@/hooks/useBreakpoints'
import { NAV_LINK_URL } from '@/lib/constants'
import projectsData from '@/lib/data/projects/projects.json'
import { Project } from '@/lib/types'
import Link from 'next/link'

const projects = projectsData as Project[]

export default function Projects() {
  const isMobile = useIsMobile()

  return (
    <section className="mb-24 w-full md:mb-32">
      <Container>
        <Typography variant="bodyMd" className="mb-4 text-xs">
          // OUR WORK
        </Typography>
        <Typography variant="displayMd" weight="semibold" className="text-[40px]/[45px]">
          Latest Collaborations
        </Typography>

        <ProjectListing projects={projects.slice(0, isMobile ? 3 : 6)} page={1} />

        <div className="mt-12 flex justify-center">
          <Link href={NAV_LINK_URL.WORK}>
            <Button size="md">View more</Button>
          </Link>
        </div>
      </Container>
    </section>
  )
}
