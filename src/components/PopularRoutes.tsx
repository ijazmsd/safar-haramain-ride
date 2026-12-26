import type { Language } from '../App'

interface Props {
  language: Language
}

const titles: Record<Language, string> = {
  en: 'Popular Routes',
  ar: 'الطرق الشائعة',
  ur: 'مقبول راستے',
  id: 'Rute Populer',
}

const note: Record<Language, string> = {
  en: 'Request a quote – price confirmed by verified partner',
  ar: 'اطلب عرض سعر – السعر يؤكد من الشريك المعتمد',
  ur: 'قیمت کی درخواست کریں – تصدیق شدہ پارٹنر سے قیمت کی تصدیق',
  id: 'Minta penawaran – harga dikonfirmasi oleh mitra terverifikasi',
}

const footer: Record<Language, string> = {
  en: 'All routes and prices are managed and verified in the admin dashboard.',
  ar: 'جميع المسارات والأسعار تُدار وتُتحقق عبر لوحة التحكم.',
  ur: 'تمام راستے اور قیمتیں ایڈمن ڈیش بورڈ میں منظم اور تصدیق شدہ ہیں۔',
  id: 'Semua rute dan harga dikelola serta diverifikasi di dasbor admin.',
}

export default function PopularRoutes({ language }: Props) {
  const routes = [
    { from: 'Jeddah Airport', to: 'Makkah' },
    { from: 'Makkah', to: 'Jeddah Airport' },
    { from: 'Jeddah', to: 'Madinah' },
    { from: 'Madinah', to: 'Makkah' },
    { from: 'Makkah', to: 'Madinah' },
    { from: 'Riyadh Airport', to: 'City Hotel' },
  ]

  return (
    <section id="intercity" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 text-center mb-12">
          {titles[language]}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.map((route, i) => (
            <a
              key={i}
              href="#booking"
              className="card p-6 hover:border-gold-400 border-2 border-transparent block transition"
            >
              <div className="flex items-center justify-between mb-3 gap-2">
                <span className="text-sm font-medium text-emerald-700 text-start">{route.from}</span>
                <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                <span className="text-sm font-medium text-emerald-700 text-end">{route.to}</span>
              </div>
              <p className="text-xs text-gray-500">{note[language]}</p>
            </a>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-8">{footer[language]}</p>
      </div>
    </section>
  )
}
