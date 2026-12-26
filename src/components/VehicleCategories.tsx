import type { Language } from '../App'

interface Props {
  language: Language
}

const titles: Record<Language, string> = {
  en: 'Vehicle Categories',
  ar: 'فئات المركبات',
  ur: 'گاڑیوں کی اقسام',
  id: 'Kategori Kendaraan',
}

const subtitle: Record<Language, string> = {
  en: 'Select your preferred category. Final vehicle is assigned by a verified licensed partner.',
  ar: 'اختر الفئة المفضلة. يتم تعيين المركبة النهائية من شريك مرخص ومعتمد.',
  ur: 'اپنی پسندیدہ قسم منتخب کریں۔ حتمی گاڑی تصدیق شدہ لائسنس یافتہ پارٹنر تفویض کرتا ہے۔',
  id: 'Pilih kategori yang diinginkan. Kendaraan final ditugaskan oleh mitra berizin terverifikasi.',
}

const vehicles = [
  { name: 'Economy Sedan', capacity: '1–3 passengers', luggage: '2 bags' },
  { name: 'Standard Sedan', capacity: '1–3 passengers', luggage: '2–3 bags' },
  { name: 'Business Sedan', capacity: '1–3 passengers', luggage: '3 bags' },
  { name: 'Luxury Sedan', capacity: '1–3 passengers', luggage: '3 bags' },
  { name: 'SUV', capacity: '1–4 passengers', luggage: '4 bags' },
  { name: '7-Seater', capacity: '1–6 passengers', luggage: '4–5 bags' },
  { name: 'Family Van', capacity: '1–7 passengers', luggage: '6 bags' },
  { name: '12-Seater', capacity: '1–11 passengers', luggage: '8+ bags' },
]

export default function VehicleCategories({ language }: Props) {
  return (
    <section className="py-16 md:py-24 bg-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 text-center mb-4">
          {titles[language]}
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">{subtitle[language]}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicles.map((v) => (
            <div key={v.name} className="card p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7h8m-8 4h8m-4 4v4M6 21h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-emerald-900 mb-2">{v.name}</h3>
              <p className="text-sm text-gray-600">{v.capacity}</p>
              <p className="text-xs text-gray-500">{v.luggage}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
