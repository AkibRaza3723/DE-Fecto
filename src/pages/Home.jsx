import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import About from '../components/About'
import Team from '../components/Team'
import Sponsors from '../components/Sponsors'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <About />
      <Team />
      <Sponsors />
      <FAQ />
      <Contact />
    </main>
  )
}
