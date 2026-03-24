import { Button } from '@/components/ui/button'
import Typography from '@/components/ui/typography'
import { Project } from '@/lib/types'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

export default function ProjectCard({
  project,
  className,
}: {
  project: Project
  className?: string
}) {
  return (
    <div className={cn('group relative flex h-[300px] w-full gap-x-10 md:h-[400px]', className)}>
      {/* TODO: add hover transition to video */}
      <Image
        src={project.image}
        alt={`${project.title} project cover`}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        sizes="(max-width: 768px) 100vw, 25vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-transparent" />

      <div className="absolute right-4 bottom-4 left-4 z-10 md:pr-36">
        <Typography variant="headlineSm" weight="semibold" className="text-white">
          {project.title}
        </Typography>
        <Typography variant="bodyMd" className="mt-1 mr-1 hidden text-white md:block">
          {project.description}
        </Typography>
      </div>

      <Link href={`/work/${project.slug}`} className="absolute inset-0 z-20 md:hidden">
        <span className="sr-only">View {project.title} case study</span>
      </Link>

      <Link href={`/work/${project.slug}`} className="hidden md:block">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="absolute right-4 bottom-4 z-20 translate-y-2 bg-black/10 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          View case study
        </Button>
      </Link>
    </div>
  )
}
