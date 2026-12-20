import { NavBar } from './components/NavBar'
import { Hero } from './components/Hero'
import { Download } from './components/Download'
import { Links } from './components/Links'
import { HowItWorksFeatures } from './components/HowItWorksFeatures'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Download />
        <Links />
        <HowItWorksFeatures />
      </main>
      <Footer />
    </>
  )
}
