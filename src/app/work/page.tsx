import Contact from '@/components/Contact'
import PageHeader from '@/components/PageHeader'
import ProjectListing from '@/components/projects/ProjectListing'
import Container from '@/components/ui/container'
import projectsData from '@/lib/data/projects.json'
import { Project } from '@/lib/types'

export default function WorkPage() {
  const projects = projectsData as Project[]

  return (
    <>
      <Container>
        <PageHeader title="Work" />
        <ProjectListing projects={projects.slice(0, 10)} />
        <div className="mt-20 flex">
          <Contact />
        </div>
      </Container>
    </>
  )
}
