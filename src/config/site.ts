/**
 * Safar Haramain Ride – central site configuration.
 * Change brand name, domain, phone, and WhatsApp number here only.
 */

export const SITE = {
  name: 'Safar Haramain Ride',
  nameAr: 'سفر الحرمين رايد',
  nameUr: 'سفر حرمین رائیڈ',
  nameId: 'Safar Haramain Ride',

  tagline: 'Your Journey, Our Responsibility.',
  taglineAr: 'رحلتك، مسؤوليتنا.',
  taglineUr: 'آپ کا سفر، ہماری ذمہ داری۔',
  taglineId: 'Perjalanan Anda, Tanggung Jawab Kami.',

  /** Canonical production domain (no trailing slash) */
  domain: 'https://safarharamainride.com',

  /** New Grok publish host (single-label subdomain – required for SSL) */
  grokHost: 'https://safarharamainride.grok.me',

  /** Old published host – 301 to the custom domain once it is connected */
  previousHost: 'https://haramainride.grok.me',

  phoneDisplay: '00966 500 673 603',
  phoneTel: '+966500673603',
  whatsappNumber: '966500673603',

  /** PLACEHOLDER – replace with the real business email. Do not invent one. */
  email: 'PLACEHOLDER_EMAIL@safarharamainride.com',
  emailNote: 'Placeholder – set the real business email in src/config/site.ts when available.',

  defaultWhatsAppMessage: 'Hello Safar Haramain Ride, I would like to book a ride.',
  copyright: '© 2026 Safar Haramain Ride',
} as const

export function getBrandName(lang: 'en' | 'ar' | 'ur' | 'id' = 'en'): string {
  switch (lang) {
    case 'ar':
      return SITE.nameAr
    case 'ur':
      return SITE.nameUr
    case 'id':
      return SITE.nameId
    default:
      return SITE.name
  }
}

export function absoluteUrl(path = ''): string {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${SITE.domain}${p === '/' ? '' : p}`
}
