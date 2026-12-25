import { useCallback, useEffect, useState } from 'react'
import './App.css'
import './assets/css/component.css'
import './assets/css/modern.css'
import './assets/css/responsive.css' // must stay last: media queries override base styles
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Brands from './components/Brands'
import WhyUs from './components/WhyUs'
import HowItWorks from './components/HowItWorks'
// import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import ServiceAreas from './components/ServiceAreas'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import LegalPage from './components/LegalPage'
import Toast from './components/Toast'
import useReveal from './hooks/useReveal'
import { legalPage } from './data/siteData'

function App() {
  const [toast, setToast] = useState('')
  useReveal()

  // links like /#faq load before the sections exist, so scroll once they do
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  const closeToast = useCallback(() => setToast(''), [])

  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        {legalPage ? (
          <LegalPage page={legalPage} />
        ) : (
          <>
            <Hero />
            <Services />
            <Brands />
            <WhyUs />
            <HowItWorks />
            {/* <Pricing onBook={handleCall} /> */}
            {/* <BookingForm preset={null} onSuccess={setToast} /> */}
            <Testimonials />
            <ServiceAreas />
            <FAQ />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <FloatingButtons />
      <Toast message={toast} onClose={closeToast} />
    </>
  )
}

export default App
