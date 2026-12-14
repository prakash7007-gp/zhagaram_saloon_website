import { site } from '../config/site'
import { images } from '../assets/images'

export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${site.url}/#salon`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: [images.hero, images.bridal],
    telephone: site.phone,
    email: site.email,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:30',
        closes: '20:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '10:00',
        closes: '19:00',
      },
    ],
    sameAs: [site.social.instagram, site.social.facebook, site.social.pinterest].filter(Boolean),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Salon services',
      itemListElement: [
        'Haircuts & styling',
        'Hair colouring',
        'Facials & skincare',
        'Bridal makeup',
        'Manicure & pedicure',
        'Body spa',
      ].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
