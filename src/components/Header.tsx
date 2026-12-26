import { useState } from 'react'
import type { Language } from '../App'
import { getBrandName } from '../config/site'

interface HeaderProps {
  language: Language
  setLanguage: (lang: Language) => void
}

const translations = {
  en: {
    home: 'Home',
    book: 'Book a Ride',
    airport: 'Airport Transfers',
    intercity: 'Intercity Transfers',
    umrah: 'Umrah Transportation',
    destinations: 'Destinations',
    about: 'About Us',
    contact: 'Contact Us',
    login: 'Login / My Bookings',
  },
  ar: {
    home: 'الرئيسية',
    book: 'احجز رحلة',
    airport: 'نقل المطار',
    intercity: 'نقل بين المدن',
    umrah: 'نقل العمرة',
    destinations: 'الوجهات',
    about: 'من نحن',
    contact: 'اتصل بنا',
    login: 'تسجيل الدخول / حجوزاتي',
  },
  ur: {
    home: 'ہوم',
    book: 'سفر بک کریں',
    airport: 'ایئرپورٹ ٹرانسفر',
    intercity: 'انٹرسٹی ٹرانسفر',
    umrah: 'عمرہ ٹرانسپورٹیشن',
    destinations: 'منزلین',
    about: 'ہمارے بارے میں',
    contact: 'رابطہ کریں',
    login: 'لاگ ان / میری بکنگز',
  },
  id: {
    home: 'Beranda',
    book: 'Pesan Perjalanan',
    airport: 'Transfer Bandara',
    intercity: 'Transfer Antar Kota',
    umrah: 'Transportasi Umrah',
    destinations: 'Destinasi',
    about: 'Tentang Kami',
    contact: 'Hubungi Kami',
    login: 'Masuk / Pemesanan Saya',
  },
}

const navLinks = [
  { href: '#home', key: 'home' as const },
  { href: '#booking', key: 'book' as const },
  { href: '#airport', key: 'airport' as const },
  { href: '#intercity', key: 'intercity' as const },
  { href: '#umrah', key: 'umrah' as const },
  { href: '#destinations', key: 'destinations' as const },
  { href: '#about', key: 'about' as const },
  { href: '#contact', key: 'contact' as const },
]

export default function Header({ language, setLanguage }: HeaderProps) {
  const t = translations[language]
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-emerald-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#home" className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center shadow-md">
              <span className="text-emerald-950 font-bold text-sm">SHR</span>
            </div>
            <span className="font-display text-xl md:text-2xl font-semibold tracking-wide">
              {getBrandName(language)}
            </span>
          </a>

          <nav className="hidden lg:flex items-center space-x-6 rtl:space-x-reverse text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-gold-400 transition"
              >
                {t[link.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-3 sm:space-x-4 rtl:space-x-reverse">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              aria-label="Select language"
              className="bg-emerald-900 text-white border border-emerald-700 rounded-full px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
            >
              <option value="en">EN</option>
              <option value="ar">عربي</option>
              <option value="ur">اردو</option>
              <option value="id">ID</option>
            </select>
            <button
              type="button"
              className="hidden md:block text-sm font-medium hover:text-gold-400 transition"
            >
              {t.login}
            </button>
            <button
              type="button"
              className="lg:hidden p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-emerald-900 border-t border-emerald-800">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2.5 text-sm hover:text-gold-400"
                onClick={() => setMobileOpen(false)}
              >
                {t[link.key]}
              </a>
            ))}
            <div className="pt-2 border-t border-emerald-800">
              <button type="button" className="py-2.5 text-sm hover:text-gold-400">
                {t.login}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
