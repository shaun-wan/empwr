import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card'
import Typography from '@/components/ui/typography'
import teamMembers from '@/data/team.json'
import Image from 'next/image'

export default function Team() {
  return (
    <section className="pb-16 text-white md:pb-24">
      <div className="flex flex-col items-center">
        <Typography
          variant="displayMd"
          weight="semibold"
          className="text-center text-[40px]/[45px]"
        >
          Meet the Team
        </Typography>

        <div className="mt-10 grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map(({ name, role, image }) => (
            <Card
              key={name}
              className="bg-background h-full gap-0 rounded-2xl border-[#591E0C] p-0 text-white shadow-none"
            >
              <div className="p-3">
                <div className="relative aspect-square w-full">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="rounded-xl"
                    objectFit="cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                </div>
              </div>

              <CardContent className="px-4 pt-1 pb-5">
                <CardTitle className="text-[20px] font-medium">{name}</CardTitle>
                <CardDescription className="mt-2 text-base text-white">{role}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
