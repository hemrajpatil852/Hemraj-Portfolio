import Nav from './components/Nav'
import Hero from './components/Hero'
import FlightRoute from './components/FlightRoute'
import ScrollProgress from './components/ScrollProgress'
import Reveal from './components/Reveal'
import CodeBackdrop from './components/CodeBackdrop'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-night-900">
      <CodeBackdrop />
      <div className="relative z-10">
        <Nav />
        <ScrollProgress />
        <main>
          <Hero />
          <FlightRoute code="PNQ" />
          <Reveal>
            <About />
          </Reveal>
          <Reveal>
            <Skills />
          </Reveal>
          <Reveal>
            <Experience />
          </Reveal>
          <FlightRoute code="EN ROUTE" />
          <Reveal>
            <Projects />
          </Reveal>
          <Reveal>
            <Education />
          </Reveal>
          <Reveal>
            <Contact />
          </Reveal>
        </main>
        <Footer />
      </div>
    </div>
  )
}