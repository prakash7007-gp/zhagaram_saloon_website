/**
 * ZHAGARAM BEAUTY SALON — central brand configuration
 * -----------------------------------------------------
 * Everything in this file is safe to edit. Contact details,
 * pricing and social links are intentionally kept in one place
 * so the salon can update them without touching the UI.
 *
 * Replace the sample phone, WhatsApp number, email, address and
 * social profiles with the salon's real details before launch.
 */
export const site = {
  name: 'Zhagaram Beauty Salon',
  shortName: 'Zhagaram',
  tagline: 'Where beauty becomes art.',
  description:
    "A premium women's beauty atelier in Chennai for hair artistry, skin rituals and bridal makeup — thoughtful, unhurried and entirely personal.",
  url: 'https://www.zhagaramsalon.com',

  // Contact — replace with the salon's real details.
  phone: '+91 98765 43210',
  phoneHref: '+919876543210',
  whatsappNumber: '919876543210', // international format, digits only
  email: 'hello@zhagaramsalon.com',

  address: {
    name: 'Zhagaram Beauty Salon',
    line1: 'Chennai',
    line2: 'Tamil Nadu, India',
    note: 'Exact address and directions are shared with your appointment confirmation.',
    city: 'Chennai',
    region: 'Tamil Nadu',
    country: 'IN',
    display: 'Chennai, Tamil Nadu',
    mapQuery: 'Chennai, Tamil Nadu, India',
  },

  hours: [
    { day: 'Monday – Friday', time: '10:00 am – 8:00 pm' },
    { day: 'Saturday', time: '9:30 am – 8:30 pm' },
    { day: 'Sunday', time: '10:00 am – 7:00 pm' },
  ],
  hoursSummary: 'Open daily · 10 am – 8 pm',

  social: {
    instagram: 'https://www.instagram.com/',
    instagramHandle: '@zhagarambeauty',
    facebook: 'https://www.facebook.com/',
    pinterest: 'https://www.pinterest.com/',
  },

  whatsappMessage:
    "Hello Zhagaram Beauty Salon, I'd like to book an appointment. Could you help me with availability?",

  // This copy appears beside the booking form.
  bookingNote:
    'Share your preferred date and time and our team will confirm availability on WhatsApp. Appointment times are reserved once confirmed by the salon.',

  // Real, consented client testimonials only. Add objects in this shape:
  // { quote: '…', name: '…', service: '…' }
  // The site intentionally shows an elegant empty state until then.
  testimonials: [],
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Bridal Studio', to: '/bridal' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
]

export const whatsappLink = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

export const appointmentLink = (service = '') =>
  service ? `/appointment?service=${encodeURIComponent(service)}` : '/appointment'
