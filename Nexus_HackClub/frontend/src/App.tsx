import { Navbar }   from './components/Navbar'
import { Hero }     from './components/Hero'
import { About }    from './components/About'
import { Team }     from './components/Team'
import { Projects } from './components/Projects'
import { Events }   from './components/Events'
import { Members }  from './components/Members'
import { Join }     from './components/Join'
import { Contact }  from './components/Contact'
import { Footer }   from './components/Footer'

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Team />
        <Projects />
        <Events />
        <Members />
        <Join />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
