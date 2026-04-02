import { notFound } from 'next/navigation'

import CreatorImageCarousel from '@/components/creators/CreatorImageCarousel'
import ProjectCard from '@/components/projects/ProjectCard'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import creatorsData from '@/data/creators.json'
import projectsData from '@/data/projects/projects.json'
import { Creator, Project } from '@/lib/types'
import Link from 'next/link'

const creators = creatorsData as Creator[]
const projects = projectsData as Project[]

export default async function CreatorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const creator = creators.find((item) => item.slug === slug)

  if (!creator) {
    notFound()
  }

  const collaborationProjects =
    creator.collaborations
      ?.map((projectSlug) => projects.find((project) => project.slug === projectSlug))
      .filter((project): project is Project => Boolean(project)) ?? []

  return (
    <Container>
      <section className="py-10 md:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[450px_1fr] lg:gap-14">
          <CreatorImageCarousel images={creator.images} name={creator.name} />

          <div className="space-y-8">
            <div className="space-y-4">
              <Typography
                variant="displaySm"
                weight="semibold"
                className="text-white md:text-[40px]/[45px]"
              >
                {creator.name}
              </Typography>

              <div className="flex flex-wrap gap-3">
                {creator.categories.map((category) => (
                  <span
                    key={`${creator.slug}-${category}`}
                    className="rounded-md bg-gray-900 px-2.5 py-2 text-sm font-medium text-white"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            {creator.socials && creator.socials.length > 0 && (
              <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {creator.socials.map((social) => (
                  <div
                    key={`${creator.slug}-${social.platform}`}
                    className="flex flex-row space-y-1 md:flex-col"
                  >
                    <Typography
                      variant="headlineSm"
                      weight="bold"
                      className="w-2/5 text-lg text-white capitalize md:w-auto"
                    >
                      {social.platform}
                    </Typography>
                    <div className="flex flex-col gap-1">
                      <Link href={social.url} target="_blank">
                        <Typography
                          variant="bodyLg"
                          className="text-primary cursor-pointer underline"
                        >
                          {social.handle}
                        </Typography>
                      </Link>
                      <Typography variant="bodySm" className="text-gray-400">
                        {social.audience}
                      </Typography>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {creator.bio && creator.bio.length > 0 && (
              <div className="max-w-4xl space-y-5 text-base leading-7 text-white/80">
                {creator.bio.map((paragraph, index) => (
                  <Typography variant="bodyLg" key={`paragraph-${index}`}>
                    {paragraph}
                  </Typography>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        {collaborationProjects.length > 0 && (
          <>
            <h2 className="mb-6 text-3xl font-semibold text-white">Collaborations</h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {collaborationProjects.map((project, index) => (
                <article
                  key={`${project.slug}-${index}`}
                  className="group overflow-hidden rounded-2xl bg-white/5"
                >
                  <ProjectCard project={project} className="md:h-[280px]" />
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </Container>
  )
}
