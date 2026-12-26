import type { Language } from '../App'

interface Props {
  language: Language
}

const titles: Record<Language, string> = {
  en: 'Frequently Asked Questions',
  ar: 'الأسئلة الشائعة',
  ur: 'اکثر پوچھے گئے سوالات',
  id: 'Pertanyaan yang Sering Diajukan',
}

const faqs: Record<Language, { q: string; a: string }[]> = {
  en: [
    { q: 'Can I book before arriving in Saudi Arabia?', a: 'Yes. Submit your request from anywhere. We confirm with a verified partner and share the final price.' },
    { q: 'When do I pay?', a: 'Only after you accept the confirmed price and terms. No payment is taken at the enquiry stage.' },
    { q: 'Are vehicles guaranteed?', a: 'No vehicle is reserved until an approved licensed partner confirms availability.' },
    { q: 'What languages do you support?', a: 'English, Arabic, Urdu, and Indonesian. German and French coming soon.' },
    { q: 'How do I contact you?', a: 'Use the floating WhatsApp button or the contact section. We respond during business hours.' },
  ],
  ar: [
    { q: 'هل يمكنني الحجز قبل الوصول إلى السعودية؟', a: 'نعم. أرسل طلبك من أي مكان. نؤكد مع شريك معتمد ونشارك السعر النهائي.' },
    { q: 'متى أدفع؟', a: 'فقط بعد قبولك السعر والشروط المؤكدة. لا يتم الدفع في مرحلة الاستفسار.' },
    { q: 'هل المركبات مضمونة؟', a: 'لا تُحجز أي مركبة حتى يؤكد شريك مرخص معتمد التوفر.' },
    { q: 'ما اللغات التي تدعمونها؟', a: 'الإنجليزية والعربية والأردية والإندونيسية. الألمانية والفرنسية قريبًا.' },
    { q: 'كيف أتواصل معكم؟', a: 'استخدم زر واتساب العائم أو قسم الاتصال. نرد خلال ساعات العمل.' },
  ],
  ur: [
    { q: 'کیا میں سعودی عرب پہنچنے سے پہلے بک کر سکتا ہوں؟', a: 'ہاں۔ کہیں سے بھی درخواست بھیجیں۔ ہم تصدیق شدہ پارٹنر سے تصدیق کرتے ہیں اور حتمی قیمت شیئر کرتے ہیں۔' },
    { q: 'میں کب ادائیگی کروں؟', a: 'صرف تصدیق شدہ قیمت اور شرائط قبول کرنے کے بعد۔ انکوائری مرحلے پر کوئی ادائیگی نہیں۔' },
    { q: 'کیا گاڑیاں یقینی ہیں؟', a: 'جب تک منظور شدہ لائسنس یافتہ پارٹنر دستیابی تصدیق نہ کرے، کوئی گاڑی محفوظ نہیں۔' },
    { q: 'آپ کون سی زبانیں سپورٹ کرتے ہیں؟', a: 'انگریزی، عربی، اردو اور انڈونیشیائی۔ جرمن اور فرانسیسی جلد آ رہی ہیں۔' },
    { q: 'میں آپ سے کیسے رابطہ کروں؟', a: 'فلوٹنگ واٹس ایپ بٹن یا رابطہ سیکشن استعمال کریں۔ کاروباری اوقات میں جواب دیتے ہیں۔' },
  ],
  id: [
    { q: 'Bisakah saya memesan sebelum tiba di Arab Saudi?', a: 'Ya. Kirim permintaan dari mana saja. Kami konfirmasi dengan mitra terverifikasi dan bagikan harga akhir.' },
    { q: 'Kapan saya membayar?', a: 'Hanya setelah Anda menerima harga dan syarat yang dikonfirmasi. Tidak ada pembayaran di tahap enquiry.' },
    { q: 'Apakah kendaraan dijamin?', a: 'Tidak ada kendaraan yang dipesan sampai mitra berizin yang disetujui mengonfirmasi ketersediaan.' },
    { q: 'Bahasa apa yang didukung?', a: 'Inggris, Arab, Urdu, dan Indonesia. Jerman dan Prancis segera hadir.' },
    { q: 'Bagaimana cara menghubungi Anda?', a: 'Gunakan tombol WhatsApp mengambang atau bagian kontak. Kami merespons pada jam kerja.' },
  ],
}

export default function FAQ({ language }: Props) {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 text-center mb-12">
          {titles[language]}
        </h2>
        <div className="space-y-4">
          {faqs[language].map((faq, i) => (
            <details key={i} className="card p-6 group">
              <summary className="font-semibold text-emerald-900 cursor-pointer list-none flex justify-between items-center gap-4">
                <span>{faq.q}</span>
                <span className="text-gold-500 group-open:rotate-180 transition flex-shrink-0">▼</span>
              </summary>
              <p className="mt-3 text-gray-600 text-sm">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
