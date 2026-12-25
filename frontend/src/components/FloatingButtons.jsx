import { useEffect, useState } from 'react'
import Icon from './Icon'
import { business, legalPage, whatsappLink } from '../data/siteData'

function FloatingButtons() {
  // Back-to-top only appears once the visitor has scrolled down a bit.
  const [showTop, setShowTop] = useState(false)
  const [showBar, setShowBar] = useState(Boolean(legalPage))

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Phones: hide the bottom bar while the same buttons are visible in the hero.
  useEffect(() => {
    const heroButtons = document.querySelector('.hero-quick')
    if (!heroButtons) return
    const io = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting), {
      rootMargin: '-80px 0px 0px 0px',
    })
    io.observe(heroButtons)
    return () => io.disconnect()
  }, [])

  return (
    <div className={`floating-buttons${showBar ? ' show' : ''}`}>
      <a
        className={`float-btn float-top${showTop ? ' visible' : ''}`}
        href="#top"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
      >
        <Icon name="chevron" size={22} />
      </a>
      <a className="float-btn float-call" href={business.phoneHref} aria-label="Call Now">
        <Icon name="phone" size={22} />
        <span>Call Now</span>
      </a>
      <a className="float-btn float-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp">
        <Icon name="whatsapp" size={26} />
        <span>Book on WhatsApp</span>
      </a>
    </div>
  )
}

export default FloatingButtons
