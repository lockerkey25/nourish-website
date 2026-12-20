import { NavBar } from './components/NavBar'
import { Hero } from './components/Hero'
import { Problem } from './components/Problem'
import { HowItWorks } from './components/HowItWorks'
import { Features } from './components/Features'
import { Download } from './components/Download'
import { Demo } from './components/Demo'
import { Architecture } from './components/Architecture'
import { Links } from './components/Links'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Demo />
        <Features />
        <Download />
        <Architecture />
        <Links />
      </main>
      <Footer />
    </>
  )
}
