// Business details — sourced from the official Facebook page and service flyer.

export const WHATSAPP_NUMBER = '523221915480'

export const whatsappLink = (text = '') =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61591846566228'

export const EMAIL = 'mexiindy@gmail.com'

export const phones = [
  { lang: 'ENG', number: '+52 984 145 3058', href: 'tel:+529841453058' },
  { lang: 'SPA', number: '+52 984 278 3116', href: 'tel:+529842783116' },
  { lang: 'SPA', number: '+52 322 191 5480', href: 'tel:+523221915480', whatsapp: true },
]

export const office = {
  name: 'Puerto Vallarta Office',
  lines: [
    'Blvd. Francisco Medina Ascencio 2753-A',
    'Zona Hotelera Norte',
    'Puerto Vallarta, Jalisco 48333',
  ],
  mapQuery: 'Blvd. Francisco Medina Ascencio 2753, Zona Hotelera Norte, 48333 Puerto Vallarta, Jalisco, Mexico',
}

export const hours = [
  { days: 'Monday – Friday', time: '8:00 am – 3:00 pm' },
  { days: '', time: '5:00 pm – 7:00 pm' },
]

export const navLinks = [
  { label: 'Home',      href: '#top'       },
  { label: 'Services',  href: '#services'  },
  { label: 'Solutions', href: '#solutions' },
  { label: 'US Visa',   href: '#visa'      },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact',   href: '#contact'   },
]
