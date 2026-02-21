import Contact from '@/components/Contact'
import PageHeader from '@/components/PageHeader'
import Container from '@/components/ui/container'
import Believes from './Believes'
import Intro from './Intro'
import Team from './Team'

export default function AboutPage() {
  return (
    <>
      <Container>
        <PageHeader title="About Us" />
        <Intro />
      </Container>
      <Believes />
      <Container>
        <Team />
        <Contact />
      </Container>
    </>
  )
}
