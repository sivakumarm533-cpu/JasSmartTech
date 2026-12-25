// =====================================================================
// Site content lives in src/content/*.json and is edited through Decap CMS at /admin/.
// You can also edit those JSON files by hand. Components keep importing from here.
// =====================================================================
import businessData from '../content/business.json'
import servicesData from '../content/services.json'
import brandsData from '../content/brands.json'
import whyUsData from '../content/why-us.json'
import stepsData from '../content/steps.json'
import plansData from '../content/plans.json'
import testimonialsData from '../content/testimonials.json'
import areasData from '../content/areas.json'
import faqsData from '../content/faqs.json'
import slotsData from '../content/time-slots.json'
import privacy from '../content/privacy.json'
import terms from '../content/terms.json'

const digits = (s = '') => String(s).replace(/\D/g, '')

export const business = {
  ...businessData,
  phoneHref: `tel:+${digits(businessData.phone)}`,
  whatsapp: digits(businessData.whatsapp), // country code + number, digits only
}

export const whatsappLink = (text = 'Hi, I would like to book a service.') =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`

// /privacy/ and /terms/ show a legal page, every other path shows the home page
export const legalPage = { privacy, terms }[window.location.pathname.split('/')[1]]

// section links must go back to the home page when opened from a legal page
export const homeLink = (hash) => (legalPage ? `/${hash}` : hash)

export const services = {
  ac: servicesData.ac || [],
  washing: servicesData.washing || [],
  fridge: servicesData.fridge || [],
}

// Brand logos live in src/assets/images/brands/<slug>.svg|png|webp|jpg
// (slug = name in lowercase, no spaces: "Blue Star" -> bluestar.png).
// Brands without a file show as a text wordmark tinted with `color`.
// `symbol: true` means the logo is an icon only, so the name is shown beside it.
export const brands = brandsData.items || []

export const whyUs = whyUsData.items || []
export const steps = stepsData.items || []
export const amcPlans = plansData.items || []
export const testimonials = testimonialsData.items || []
export const serviceAreas = areasData.items || []
export const faqs = faqsData.items || []
export const timeSlots = slotsData.items || []
