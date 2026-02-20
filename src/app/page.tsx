import About from './(landing)/About'
import Creators from './(landing)/Creators'
import Hero from './(landing)/Hero'
import Projects from './(landing)/Projects'
import Testimonials from './(landing)/Testimonials'
import Contact from './(landing)/Contact'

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
