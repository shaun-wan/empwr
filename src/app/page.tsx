import Contact from '@/components/Contact'
import Container from '@/components/ui/container'
import About from './(landing)/About'
import Creators from './(landing)/Creators'
import Hero from './(landing)/Hero'
import Projects from './(landing)/Projects'
import Services from './(landing)/Services'
import Testimonials from './(landing)/Testimonials'

export default function LandingPage() {
  return (
    <>
      <Hero />
      {/* <div className="relative md:bg-[url('/images/home/background.jpg')] md:bg-cover md:bg-center"> */}
      <div className="relative">
        {/* desktop background blob */}
        <div
          className="absolute -top-105 right-0 -z-10 hidden h-[1730px] w-[1003px] bg-cover bg-center md:block md:bg-[url('/images/home/blob-r.svg')]"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/5 left-0 -z-10 hidden h-[983px] w-[335px] bg-center md:block md:bg-[url('/images/home/blob-l.svg')] md:bg-cover"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 bottom-1/12 -z-10 hidden h-[936px] w-[522px] bg-center md:block md:bg-[url('/images/home/blob-b.svg')] md:bg-cover"
          aria-hidden="true"
        />
        {/* end of desktop background blob */}
        {/* mobile background blob */}
        <div
          className="absolute top-325 right-0 -z-10 h-[936px] w-[393px] bg-[url('/images/home/blob-m.svg')] bg-cover md:hidden"
          aria-hidden="true"
        />
        <About />
        <Creators />
      </div>
      <Projects />
      <Services />
      <Testimonials />
      <Container>
        <Contact />
      </Container>
    </>
  )
}
