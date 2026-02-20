import { Project } from '@/lib/types'
import clsx from 'clsx'
import ProjectCard from './ProjectCard'

const ROW_PATTERNS = [
  [5, 3],
  [3, 5],
  [4, 4],
] as const

const getSpanClassName = (index: number, totalProjects: number) => {
  const isLastOddCard = totalProjects % 2 !== 0 && index === totalProjects - 1
  if (isLastOddCard) return 'md:col-span-8'

  const rowIndex = Math.floor(index / 2)
  const columnIndex = index % 2
  const span = ROW_PATTERNS[rowIndex % ROW_PATTERNS.length][columnIndex]

  if (span === 3) return 'md:col-span-3'
  if (span === 5) return 'md:col-span-5'
  return 'md:col-span-4'
}

export default function ProjectListing({ projects, page }: { projects: Project[]; page: number }) {
  return (
    <div
      key={`project-page-${page}`}
      className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-8 md:gap-8"
    >
      {projects.map((project, index) => (
        <article
          key={`${project.title}-${index}`}
          className={clsx(
            'group relative col-span-1 overflow-hidden rounded-xl transition-[border-radius] duration-300 ease-out hover:rounded-[40px]',
            'animate-in fade-in slide-in-from-bottom-2 duration-500',
            'motion-reduce:animate-none',
            getSpanClassName(index, projects.length),
          )}
        >
          <ProjectCard project={project} />
        </article>
      ))}
    </div>
  )
}
