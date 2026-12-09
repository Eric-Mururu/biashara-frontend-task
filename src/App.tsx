import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Pricing from './components/Pricing'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="home">
        <Hero />
        <Pricing />
      </main>
    </>
  )
}