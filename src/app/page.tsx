import Contact from '@/components/Contact'
import About from './(landing)/About'
import Creators from './(landing)/Creators'
import Hero from './(landing)/Hero'
import Projects from './(landing)/Projects'
import Testimonials from './(landing)/Testimonials'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <About />
      <Creators />
      <Projects />
      <Testimonials />
      <Contact />
    </>
  )
}
