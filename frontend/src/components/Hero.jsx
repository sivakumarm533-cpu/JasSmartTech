import Icon from './Icon'
import { business, whatsappLink } from '../data/siteData'

const trust = [
  { icon: 'clock', title: 'Same-day', text: 'service' },
  { icon: 'shield', title: '30-day', text: 'warranty' },
  { icon: 'rupee', title: 'Pay after', text: 'service' },
]

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-shape hero-shape-1" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-rating">
            <div className="hero-avatars" aria-hidden="true">
              <span>R</span>
              <span>K</span>
              <span>M</span>
            </div>
            <div>
              <strong>4.8/5</strong> from 5,000+ happy homes
            </div>
          </div>

          <h1>
            Fast <span className="hero-highlight show-ac">AC</span>,{' '}
            <span className="hero-highlight show-wm">Washing Machine</span> &amp;&nbsp;
            <span className="hero-highlight show-fridge">Fridge</span> Repair at Your Doorstep
          </h1>
          <p className="hero-text">
            Certified technicians, genuine spare parts and upfront pricing. Call us to get your appliance
            fixed today.
          </p>

          <div className="hero-quick">
            <a href={business.phoneHref} className="btn btn-accent">
              <Icon name="phone" size={18} /> Call Now
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
              <Icon name="whatsapp" size={18} /> Book on WhatsApp
            </a>
          </div>

          <div className="hero-call">
            <span>Prefer to speak directly?</span>
            <a href={business.phoneHref}>
              <Icon name="phone" size={16} /> {business.phone}
            </a>
          </div>

          <ul className="hero-trust">
            {trust.map((t) => (
              <li key={t.title}>
                <span className="hero-trust-icon">
                  <Icon name={t.icon} size={20} />
                </span>
                <span>
                  <strong>{t.title}</strong> {t.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-stage">
            {/* Split AC illustration */}
            <svg className="hero-ac" viewBox="0 0 320 120">
              <rect x="4" y="4" width="312" height="92" rx="20" fill="#fff" />
              <path d="M4 68h312v8a20 20 0 0 1-20 20H24A20 20 0 0 1 4 76z" fill="#e6f4fb" />
              <rect x="30" y="80" width="260" height="6" rx="3" fill="#c7d7f5" />
              <circle cx="270" cy="32" r="6" fill="#22c55e" />
              <rect x="210" y="27" width="44" height="10" rx="5" fill="#dbe6fb" />
              <text x="30" y="44" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="22" fill="#0b5cff">18°C</text>
              <g className="hero-air" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none">
                <path d="M70 104c10 6 20 6 30 0" />
                <path d="M145 108c10 6 20 6 30 0" />
                <path d="M220 104c10 6 20 6 30 0" />
              </g>
            </svg>

            {/* Front-load washer illustration */}
            <svg className="hero-wm" viewBox="0 0 200 240">
              <rect x="6" y="6" width="188" height="228" rx="22" fill="#fff" />
              <rect x="6" y="6" width="188" height="44" rx="22" fill="#eef4ff" />
              <rect x="6" y="30" width="188" height="20" fill="#eef4ff" />
              <circle cx="36" cy="28" r="8" fill="#0b5cff" />
              <rect x="56" y="22" width="56" height="12" rx="6" fill="#c7d7f5" />
              <circle cx="164" cy="28" r="10" fill="#ff7a00" />
              <circle cx="100" cy="140" r="66" fill="#dbe6fb" />
              <circle cx="100" cy="140" r="52" fill="#0b5cff" />
              <g className="hero-drum">
                <path d="M60 150c15-12 30 12 45 0s30 12 45 0v20a52 52 0 0 1-90 0z" fill="#4d94ff" />
                <circle cx="82" cy="118" r="6" fill="#fff" opacity=".7" />
                <circle cx="116" cy="128" r="4" fill="#fff" opacity=".6" />
                <circle cx="96" cy="104" r="3" fill="#fff" opacity=".6" />
              </g>
              <circle cx="100" cy="140" r="52" fill="none" stroke="#fff" strokeWidth="4" opacity=".5" />
            </svg>

            {/* Double-door fridge illustration */}
            <svg className="hero-fridge" viewBox="0 0 150 310">
              <rect x="18" y="296" width="20" height="12" rx="4" fill="#0a1f44" />
              <rect x="112" y="296" width="20" height="12" rx="4" fill="#0a1f44" />
              <rect x="4" y="4" width="142" height="296" rx="18" fill="#fff" />
              <path d="M22 4h106a18 18 0 0 1 18 18v82H4V22A18 18 0 0 1 22 4z" fill="#e6f4fb" />
              <path d="M4 104h142" stroke="#bcd9ea" strokeWidth="5" />
              <rect x="18" y="56" width="8" height="34" rx="4" fill="#0b5cff" />
              <rect x="18" y="120" width="8" height="70" rx="4" fill="#0b5cff" />
              <path d="M104 28v34M89 36.5l30 17M89 53.5l30-17" stroke="#0095ff" strokeWidth="5" strokeLinecap="round" />
              <rect x="84" y="128" width="42" height="34" rx="5" fill="#ff8a1f" />
              <path d="M93 141h24M93 150h15" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="hero-float hero-float-2">
            <span className="hero-float-icon orange">
              <Icon name="clock" size={18} />
            </span>
            <div>
              <strong>Same-day service</strong>
              <small>Book before 2 PM</small>
            </div>
          </div>

          <div className="hero-float hero-float-3">
            <span className="hero-float-icon blue">
              <Icon name="shield" size={18} />
            </span>
            <div>
              <strong>30-day warranty</strong>
              <small>On every repair</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
