import Typography from '@/components/ui/typography'

const beliefs = [
  {
    title: 'Content',
    kicker: 'Perspective before performance.',
    body: `We believe content should start with insight, not algorithms.
Great content is shaped by the creator's lived experience, point of view, and understanding of their audience. It's designed to feel honest, relevant, and worth paying attention to, not engineered purely for virality.`,
  },
  {
    title: 'Community',
    kicker: 'Belonging over reach.',
    body: `We believe influence is built through connection, not exposure.
When content resonates, it creates conversation; when conversation is nurtured, it builds trust. That's how audiences turn into communities and communities become the foundation of long-term impact.`,
  },
  {
    title: 'Culture',
    kicker: 'Relevance over moments.',
    body: `We believe culture is what remains after the content is consumed.
By consistently showing up with meaning and intent, creators and brands don't just participate in culture, they help shape it, earning relevance that compounds over time.`,
  },
]

export default function Believes() {
  return (
    <section className="my-16 md:my-28">
      <div className="w-full bg-[linear-gradient(180deg,#DB442A_0.22%,#3B120B_61.03%,#000000_120.69%)] px-8 py-14 text-white md:px-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <Typography variant="bodyMd" className="text-xs text-white">
            // WHAT WE BELIEVE IN
          </Typography>
          <Typography variant="displayMd" weight="semibold" className="mt-2 text-[40px]/[45px]">
            Leveraging Creator-led Thinking
          </Typography>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-10 md:mt-16 md:grid-cols-3 md:gap-12">
          {beliefs.map(({ title, kicker, body }) => (
            <article key={title}>
              <Typography variant="displayMd" weight="semibold" className="text-[40px]/[45px]">
                {title}
              </Typography>
              <div className="my-3 h-px w-full bg-[#73260F]" />
              <Typography variant="titleMd" weight="bold" className="text-xl text-white">
                {kicker}
              </Typography>
              <Typography variant="bodyLg" className="mt-4 whitespace-pre-line text-white">
                {body}
              </Typography>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
