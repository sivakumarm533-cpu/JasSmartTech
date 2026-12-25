import '../assets/css/legal.css'
import Icon from './Icon'
import { business, whatsappLink } from '../data/siteData'

function LegalPage({ page }) {
  return (
    <>
      <header className="legal-head">
        <div className="container">
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <small>Last updated: {page.updated}</small>
        </div>
      </header>

      <div className="container legal-body">
        <nav className="legal-nav" aria-label="On this page">
          <strong>On this page</strong>
          <ol>
            {page.sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#section-${i + 1}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-text">
          {page.sections.map((s, i) => (
            <section key={s.title} id={`section-${i + 1}`}>
              <h2>
                {i + 1}. {s.title}
              </h2>
              {s.text.split('\n').filter(Boolean).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          <div className="legal-contact">
            <h2>Questions? Contact us</h2>
            <p>
              {business.name}, {business.address || business.location}
              <br />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </p>
            <div className="legal-actions">
              <a href={business.phoneHref} className="btn btn-accent">
                <Icon name="phone" size={18} /> {business.phone}
              </a>
              <a href={whatsappLink('Hi, I have a question.')} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default LegalPage
