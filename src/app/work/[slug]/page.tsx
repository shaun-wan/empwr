import PageHeader from '@/components/PageHeader'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'
import projectsData from '@/lib/data/projects.json'
import { Project } from '@/lib/types'
import { notFound } from 'next/navigation'

type ProjectDetail = {
  label: 'Creators' | 'Services' | 'Year' | 'Clients' | 'Engagement'
  values: string[]
}

const getProjectDetails = (project: Project): ProjectDetail[] => [
  {
    label: 'Creators',
    values: project.creators,
  },
  {
    label: 'Services',
    values: project.services,
  },
  {
    label: 'Year',
    values: project.year,
  },
  {
    label: 'Clients',
    values: project.clients,
  },
  {
    label: 'Engagement',
    values: [project.engagement],
  },
]

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const projects = (projectsData as Project[]).map((project) => ({
    ...project,
    engagement: `Total views: Over ${project.engagement}`,
  }))
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    notFound()
  }

  const projectDetails = getProjectDetails(project)

  return (
    <Container>
      <PageHeader title={project.title} />

      <section className="mt-6">
        <div className="my-10 grid grid-cols-1 gap-8 pb-8 md:grid-cols-5 md:gap-10">
          {projectDetails.map((detail) => (
            <div key={detail.label} className="space-y-3">
              <Typography variant="headlineSm" weight="bold" className="text-white">
                {detail.label}
              </Typography>
              <div className="flex flex-col">
                {detail.values.map((value) => (
                  <Typography key={value} variant="bodyLg" className="text-white">
                    {value}
                  </Typography>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Container>
  )
}
