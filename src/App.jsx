import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyChoose from './components/WhyChoose'
import Commitment from './components/Commitment'
import QuickLinks from './components/QuickLinks'
import Expertise from './components/Expertise'
import Services from './components/Services'
import Banner from './components/Banner'
import Solutions from './components/Solutions'
import Locations from './components/Locations'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

// Fade elements marked with data-reveal in as they enter the viewport.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChoose />
        <Commitment />
        <QuickLinks />
        <Expertise />
        <Services />
        <Banner />
        <Solutions />
        <Locations />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
