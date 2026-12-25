import { readFileSync } from 'node:fs'

// Change this when you move to your own domain.
const siteUrl = 'https://jassmarttech.vercel.app'
const pages = ['/', '/privacy/', '/terms/']

const read = (name) => JSON.parse(readFileSync(new URL(`./src/content/${name}.json`, import.meta.url), 'utf8'))

// Business details for Google, taken from the same files the site uses.
function businessSchema() {
  const business = read('business')
  const services = Object.values(read('services')).flat()
  const [city, region] = business.location.split(',').map((s) => s.trim())

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${siteUrl}/#business`,
    name: business.name,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/favicon-192x192.png`,
    image: `${siteUrl}/og-image.jpg`,
    telephone: business.phone,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      ...(business.address && { streetAddress: business.address }),
      addressLocality: city,
      addressRegion: region,
      addressCountry: 'IN',
    },
    areaServed: read('areas').items.map((area) => `${area}, ${city}`),
    // Keep the same as "Working hours" in business.json
    openingHours: 'Mo-Su 08:00-21:00',
    makesOffer: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.desc },
    })),
  }
}

// Adds the SEO tags to every page and creates sitemap.xml and robots.txt.
export default function seo() {
  return {
    name: 'seo',
    transformIndexHtml(html, { path }) {
      const url = siteUrl + path.replace('index.html', '')
      const title = html.match(/<title>(.*?)<\/title>/)[1]
      const description = html.match(/name="description"\s+content="(.*?)"/)[1]
      const meta = (attrs) => ({ tag: 'meta', attrs })

      const tags = [
        { tag: 'link', attrs: { rel: 'canonical', href: url } },
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:site_name', content: 'JasSmartTech' }),
        meta({ property: 'og:locale', content: 'en_IN' }),
        meta({ property: 'og:title', content: title }),
        meta({ property: 'og:description', content: description }),
        meta({ property: 'og:url', content: url }),
        meta({ property: 'og:image', content: `${siteUrl}/og-image.jpg` }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
      ]
      if (path === '/index.html') {
        tags.push({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(businessSchema()).replace(/</g, '\\u003c'),
        })
      }
      return tags
    },
    generateBundle() {
      const urls = pages.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}
