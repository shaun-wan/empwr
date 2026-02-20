import { Button } from '@/components/ui/button'
import Typography from '@/components/ui/typography'
import { Project } from '@/lib/types'
import clsx from 'clsx'
import Image from 'next/image'
import Link from 'next/link'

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
          <div className="relative h-[300px] w-full md:h-[400px]">
            {/* TODO: add hover transition to video */}
            {/* TODO: add hover overlay and link to project page */}
            <Image
              src={project.image}
              alt={`${project.title} project cover`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/0 to-transparent" />

            <div className="absolute right-4 bottom-4 left-4 z-10 pr-36">
              <Typography variant="headlineSm" weight="semibold" className="text-white">
                {project.title}
              </Typography>
              <Typography variant="bodyMd" className="mt-1 hidden text-white md:block">
                {project.description}
              </Typography>
            </div>

            <Link href={`/work/${project.slug}`}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="absolute right-4 bottom-4 z-20 translate-y-2 border-white/80 bg-black/10 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
              >
                View case study
              </Button>
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
