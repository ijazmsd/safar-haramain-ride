import type { Language } from '../App'
import { buildWhatsAppUrl, getWhatsAppNumber } from '../lib/whatsapp'
import { SITE, getBrandName } from '../config/site'

interface Props {
  language: Language
}

export default function Footer({ language }: Props) {
  const number = getWhatsAppNumber()
  const brand = getBrandName(language)
  const whatsappHref = buildWhatsAppUrl(
    language === 'ar'
      ? `مرحباً ${SITE.nameAr}، أود الاستفسار عن خدمة النقل.`
      : language === 'ur'
        ? `السلام علیکم ${SITE.nameUr}، میں ٹرانسپورٹ سروس کے بارے میں پوچھنا چاہتا/چاہتی ہوں۔`
        : language === 'id'
          ? `Halo ${SITE.nameId}, saya ingin bertanya tentang layanan transportasi.`
          : SITE.defaultWhatsAppMessage
  )

  return (
    <footer id="contact" className="bg-emerald-950 text-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center">
                <span className="text-emerald-950 font-bold text-xs">SHR</span>
              </div>
              <span className="font-display text-xl font-semibold text-white">{brand}</span>
            </div>
            <p className="text-sm">{SITE.tagline}</p>
            <p className="text-xs mt-4 text-emerald-300">
              Partner-based platform connecting you with verified licensed Saudi transport companies.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#booking" className="hover:text-gold-400">
                  Book a Ride
                </a>
              </li>
              <li>
                <a href="#intercity" className="hover:text-gold-400">
                  Popular Routes
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-gold-400">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold-400">
                  About Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#terms" className="hover:text-gold-400">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-gold-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#cancellation" className="hover:text-gold-400">
                  Cancellation Policy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <p className="text-sm mb-1">
              Phone:{' '}
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-gold-400">
                {SITE.phoneDisplay}
              </a>
            </p>
            <p className="text-sm mb-2">
              WhatsApp:{' '}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400">
                {SITE.phoneDisplay}
              </a>
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-[#1ebe57] transition mt-2"
            >
              Chat on WhatsApp
            </a>
            <p className="text-xs mt-4 text-emerald-300">
              {SITE.emailNote}
            </p>
          </div>
        </div>
        <div className="border-t border-emerald-800 mt-10 pt-6 text-center text-xs text-emerald-400">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved. Platform under development –
          not yet licensed for commercial operation.
        </div>
      </div>
    </footer>
  )
}
