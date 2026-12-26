/**
 * Safar Haramain Ride – central site configuration.
 * Change brand name, domain, phone, and WhatsApp number here only.
 * All other files should import from this module.
 */

export const SITE = {
  /** English / default brand name */
  name: 'Safar Haramain Ride',

  /** Arabic brand name (natural equivalent) */
  nameAr: 'سفر الحرمين رايد',

  /** Urdu brand name (consistent with Arabic/English) */
  nameUr: 'سفر حرمین رائیڈ',

  /** Indonesian brand name (keep Latin form for consistency) */
  nameId: 'Safar Haramain Ride',

  tagline: 'Your Journey, Our Responsibility.',
  taglineAr: 'رحلتك، مسؤوليتنا.',
  taglineUr: 'آپ کا سفر، ہماری ذمہ داری۔',
  taglineId: 'Perjalanan Anda, Tanggung Jawab Kami.',

  /** Production domain (no trailing slash) – use once custom domain is connected */
  domain: 'https://safarharamainride.com',

  /** Current published preview host (Grok) – kept until custom domain is fully connected */
  previousHost: 'https://safarharamainride.com.grok.me',

  /**
   * Display format for phone numbers shown on the site.
   * Example: 00966 500 673 603
   */
  phoneDisplay: '00966 500 673 603',

  /**
   * tel: link format (with +)
   */
  phoneTel: '+966500673603',

  /**
   * WhatsApp click-to-chat number: country code, no leading zeros, no +, no spaces.
   * Used in https://wa.me/966500673603
   */
  whatsappNumber: '966500673603',

  /**
   * Business email – PLACEHOLDER. Replace with the real address when available.
   * Do not invent a real email.
   */
  email: 'PLACEHOLDER_EMAIL@safarharamainride.com',
  emailNote: 'Placeholder – set real business email in src/config/site.ts when available.',

  /** Default WhatsApp greeting used by floating button and general chat links */
  defaultWhatsAppMessage: 'Hello Safar Haramain Ride, I would like to book a ride.',

  /** Copyright line base */
  copyright: '© 2026 Safar Haramain Ride',
} as const

/** Return the brand name for the given language */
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

/** Build a full absolute URL for a path */
export function absoluteUrl(path = ''): string {
  const p = path.startsWith('/') ? path : `/${path}`
  return `${SITE.domain}${p === '/' ? '' : p}`
}
