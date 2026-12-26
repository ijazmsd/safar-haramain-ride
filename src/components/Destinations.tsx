import type { Language } from '../App'

interface Props {
  language: Language
}

const titles: Record<Language, string> = {
  en: 'Popular Saudi Destinations',
  ar: 'وجهات سعودية شهيرة',
  ur: 'مقبول سعودی مقامات',
  id: 'Destinasi Populer Arab Saudi',
}

const dests = [
  { name: 'Makkah', desc: { en: 'Sacred city of the Grand Mosque', ar: 'المدينة المقدسة والمسجد الحرام', ur: 'حرم کعبہ کا مقدس شہر', id: 'Kota suci Masjidil Haram' } },
  { name: 'Madinah', desc: { en: "City of the Prophet's Mosque", ar: 'مدينة المسجد النبوي', ur: 'مسجد نبوی کا شہر', id: 'Kota Masjid Nabawi' } },
  { name: 'Jeddah', desc: { en: 'Gateway to the holy cities', ar: 'بوابة المدن المقدسة', ur: 'مقدس شہروں کا دروازہ', id: 'Gerbang kota-kota suci' } },
  { name: 'Riyadh', desc: { en: 'Capital city', ar: 'العاصمة', ur: 'دارالحکومت', id: 'Ibu kota' } },
]

export default function Destinations({ language }: Props) {
  return (
    <section id="destinations" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 text-center mb-12">
          {titles[language]}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dests.map((d) => (
            <div key={d.name} className="card overflow-hidden group">
              <div className="h-40 bg-gradient-to-br from-emerald-700 to-emerald-900 flex items-center justify-center">
                <span className="text-white font-display text-2xl font-semibold">{d.name}</span>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600">{d.desc[language]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
