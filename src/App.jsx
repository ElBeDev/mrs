import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Locations from './components/Locations'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Locations />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
