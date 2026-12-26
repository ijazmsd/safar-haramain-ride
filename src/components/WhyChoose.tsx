import type { Language } from '../App'
import { SITE } from '../config/site'

interface Props {
  language: Language
}

const titles: Record<Language, string> = {
  en: `Why Choose ${SITE.name}?`,
  ar: `لماذا تختار ${SITE.nameAr}؟`,
  ur: `${SITE.nameUr} کیوں منتخب کریں؟`,
  id: `Mengapa Memilih ${SITE.nameId}?`,
}

const reasons: Record<
  Language,
  { title: string; desc: string }[]
> = {
  en: [
    { title: 'Verified Partners Only', desc: 'We only work with licensed, TGA-compliant Saudi transport companies.' },
    { title: 'Book Before Arrival', desc: 'Reserve your transfer from anywhere in the world before you land.' },
    { title: 'Transparent Process', desc: 'Clear booking reference, status updates, and WhatsApp confirmation.' },
    { title: 'Family & Group Friendly', desc: 'Wide range of vehicles from sedans to 12-seaters.' },
    { title: 'Multilingual Support', desc: 'English, Arabic, Urdu, and Indonesian support.' },
    { title: 'No Hidden Charges', desc: 'Final price confirmed by partner before you accept.' },
  ],
  ar: [
    { title: 'شركاء معتمدون فقط', desc: 'نعمل فقط مع شركات نقل سعودية مرخصة ومتوافقة مع اللوائح.' },
    { title: 'احجز قبل الوصول', desc: 'احجز نقلَك من أي مكان في العالم قبل هبوطك.' },
    { title: 'عملية شفافة', desc: 'رقم حجز واضح، تحديثات الحالة، وتأكيد عبر واتساب.' },
    { title: 'مناسب للعائلات والمجموعات', desc: 'مجموعة واسعة من المركبات من السيدان إلى 12 مقعدًا.' },
    { title: 'دعم متعدد اللغات', desc: 'دعم بالإنجليزية والعربية والأردية والإندونيسية.' },
    { title: 'بدون رسوم خفية', desc: 'السعر النهائي يؤكد من الشريك قبل قبولك.' },
  ],
  ur: [
    { title: 'صرف تصدیق شدہ پارٹنرز', desc: 'ہم صرف لائسنس یافتہ، ضوابط کے مطابق سعودی ٹرانسپورٹ کمپنیوں کے ساتھ کام کرتے ہیں۔' },
    { title: 'آمد سے پہلے بک کریں', desc: 'دنیا کے کسی بھی مقام سے لینڈنگ سے پہلے اپنا ٹرانسفر محفوظ کریں۔' },
    { title: 'شفاف عمل', desc: 'واضح بکنگ ریفرنس، اسٹیٹس اپڈیٹس، اور واٹس ایپ تصدیق۔' },
    { title: 'خاندان اور گروپ دوستانہ', desc: 'سیڈان سے 12 سیٹر تک گاڑیوں کی وسیع رینج۔' },
    { title: 'کثیر لسانی سپورٹ', desc: 'انگریزی، عربی، اردو اور انڈونیشیائی سپورٹ۔' },
    { title: 'پوشیدہ چارجز نہیں', desc: 'حتمی قیمت قبول کرنے سے پہلے پارٹنر تصدیق کرتا ہے۔' },
  ],
  id: [
    { title: 'Hanya Mitra Terverifikasi', desc: 'Kami hanya bekerja dengan perusahaan transportasi Saudi berizin dan sesuai regulasi.' },
    { title: 'Pesan Sebelum Tiba', desc: 'Reservasi transfer Anda dari mana saja di dunia sebelum mendarat.' },
    { title: 'Proses Transparan', desc: 'Referensi pemesanan jelas, pembaruan status, dan konfirmasi WhatsApp.' },
    { title: 'Ramah Keluarga & Grup', desc: 'Beragam kendaraan dari sedan hingga 12 kursi.' },
    { title: 'Dukungan Multibahasa', desc: 'Dukungan bahasa Inggris, Arab, Urdu, dan Indonesia.' },
    { title: 'Tanpa Biaya Tersembunyi', desc: 'Harga akhir dikonfirmasi mitra sebelum Anda menerima.' },
  ],
}

export default function WhyChoose({ language }: Props) {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 text-center mb-12">
          {titles[language]}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons[language].map((r) => (
            <div key={r.title} className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-gold-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-emerald-900 mb-1">{r.title}</h3>
                <p className="text-sm text-gray-600">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
