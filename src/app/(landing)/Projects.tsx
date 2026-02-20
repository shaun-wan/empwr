import Image from 'next/image'

import { Button } from '@/components/ui/button'
import Container from '@/components/ui/container'
import Typography from '@/components/ui/typography'

type Project = {
  title: string
  description: string
  image: string
}

const projects: Project[] = [
  {
    title: 'ADIDAS Stella McCartney',
    description: 'Inspiring the next generation about wellness and lifestyle',
    image: '/images/work/1.png',
  },
  {
    title: 'AirAsia Konnichiwa',
    description: 'Join Jake and Tessa takes on Osaka.',
    image: '/images/work/2.png',
  },
  {
    title: "Julie's Pickleball Face-Off Match",
    description:
      'Celebrating bold new biscuit flavors with matches, free coaching, and public play through fitness and fun.',
    image: '/images/work/3.jpg',
  },
  {
    title: 'MONTIGO',
    description: 'Inspiring the next generation about wellness and lifestyle',
    image: '/images/work/4.png',
  },
  {
    title: 'Heineken Champion Town',
    description:
      'Celebrating bold new biscuit flavors with matches, free coaching, and public play through fitness and fun.',
    image: '/images/work/5.png',
  },
  {
    title: 'Community Event Spotlight',
    description: 'On-ground and digital collaboration to drive event participation.',
    image: '/images/work/6.png',
  },
]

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

export default function Projects() {
  return (
    <section className="mb-24 w-full md:mb-32">
      <Container>
        <Typography variant="bodyMd" className="mb-4 text-xs">
          // OUR WORK
        </Typography>
        <Typography variant="displayMd" weight="semibold" className="text-[40px]/[45px]">
          Latest Collaborations
        </Typography>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-8 md:gap-8">
          {projects.map((project, index) => (
            <article
              key={`${project.title}-${index}`}
              className={`group relative col-span-1 overflow-hidden rounded-2xl ${index >= 3 ? 'hidden md:block' : ''} ${getSpanClassName(index, projects.length)}`}
            >
              <div className="relative h-[300px] w-full md:h-[400px]">
                <Image
                  src={project.image}
                  alt={`${project.title} project cover`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/0 to-transparent" />

                <div className="absolute right-4 bottom-4 left-4 z-10">
                  <Typography variant="headlineSm" weight="semibold" className="text-white">
                    {project.title}
                  </Typography>
                  <Typography variant="bodyMd" className="mt-1 hidden text-white md:block">
                    {project.description}
                  </Typography>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button size="md">View more</Button>
        </div>
      </Container>
    </section>
  )
}
