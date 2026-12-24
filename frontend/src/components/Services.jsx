import { useState } from 'react'
import Icon from './Icon'
import { business, services, whatsappLink } from '../data/siteData'

const tabs = [
  { key: 'ac', label: 'AC', icon: 'ac', appliance: 'AC' },
  { key: 'washing', label: 'Washing Machine', icon: 'washer', appliance: 'Washing Machine' },
  { key: 'fridge', label: 'Fridge', icon: 'fridge', appliance: 'Fridge' },
]

function Services() {
  const [active, setActive] = useState('ac')
  const tab = tabs.find((t) => t.key === active)

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="services-head">
          <div>
            <span className="section-tag">Our Services</span>
            <h2>AC, washing machine and fridge experts</h2>
            <p>From installation to complex PCB repairs — one call does it all.</p>
          </div>

          <div className="tabs" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={active === t.key}
                className={`tab ${active === t.key ? 'active' : ''}`}
                onClick={() => setActive(t.key)}
              >
                <Icon name={t.icon} size={20} /> {t.label}
                <span className="tab-count">{services[t.key].length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card-grid" key={active}>
          {services[active].map((s, i) => (
            <article className="service-card" key={s.title} style={{ '--i': i }}>
              <span className="icon-box">
                <Icon name={s.icon} size={26} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="service-actions">
                <a
                  href={whatsappLink(`Hi, I would like to book a service.\nAppliance: ${tab.appliance}\nService: ${s.title}\nMy area: `)}
                  target="_blank"
                  rel="noreferrer"
                  className="service-book"
                  aria-label={`Book ${s.title} on WhatsApp`}
                >
                  <Icon name="whatsapp" size={18} /> Book on WhatsApp
                </a>
                <a href={business.phoneHref} className="service-call" aria-label={`Call about ${s.title}`}>
                  <Icon name="phone" size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
