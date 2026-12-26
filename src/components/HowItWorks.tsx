import type { Language } from '../App'

interface Props {
  language: Language
}

const titles: Record<Language, string> = {
  en: 'How Booking Works',
  ar: 'كيف تتم عملية الحجز',
  ur: 'بکنگ کیسے کام کرتی ہے',
  id: 'Cara Pemesanan Bekerja',
}

const steps: Record<Language, { num: string; title: string; desc: string }[]> = {
  en: [
    { num: '1', title: 'Submit Request', desc: 'Fill the booking form with your journey details from anywhere in the world.' },
    { num: '2', title: 'Receive Reference', desc: 'Get a unique booking reference. Status: Pending Confirmation.' },
    { num: '3', title: 'Partner Confirmation', desc: 'Our team checks availability with verified licensed partners.' },
    { num: '4', title: 'Confirm & Pay', desc: 'Accept the quoted price and complete payment. Driver details shared closer to travel.' },
  ],
  ar: [
    { num: '1', title: 'أرسل الطلب', desc: 'املأ نموذج الحجز بتفاصيل رحلتك من أي مكان في العالم.' },
    { num: '2', title: 'احصل على المرجع', desc: 'احصل على رقم حجز فريد. الحالة: قيد التأكيد.' },
    { num: '3', title: 'تأكيد الشريك', desc: 'يتحقق فريقنا من التوفر مع الشركاء المرخصين المعتمدين.' },
    { num: '4', title: 'أكد وادفع', desc: 'اقبل السعر المعروض وأكمل الدفع. تفاصيل السائق تُشارك قبل السفر.' },
  ],
  ur: [
    { num: '1', title: 'درخواست جمع کرائیں', desc: 'دنیا کے کسی بھی مقام سے اپنے سفر کی تفصیلات کے ساتھ بکنگ فارم بھریں۔' },
    { num: '2', title: 'ریفرنس حاصل کریں', desc: 'منفرد بکنگ ریفرنس حاصل کریں۔ اسٹیٹس: تصدیق زیر التوا۔' },
    { num: '3', title: 'پارٹنر تصدیق', desc: 'ہماری ٹیم تصدیق شدہ لائسنس یافتہ پارٹنرز کے ساتھ دستیابی چیک کرتی ہے۔' },
    { num: '4', title: 'تصدیق اور ادائیگی', desc: 'قیمت قبول کریں اور ادائیگی مکمل کریں۔ ڈرائیور کی تفصیلات سفر کے قریب شیئر کی جاتی ہیں۔' },
  ],
  id: [
    { num: '1', title: 'Kirim Permintaan', desc: 'Isi formulir pemesanan dengan detail perjalanan Anda dari mana saja di dunia.' },
    { num: '2', title: 'Terima Referensi', desc: 'Dapatkan nomor referensi unik. Status: Menunggu Konfirmasi.' },
    { num: '3', title: 'Konfirmasi Mitra', desc: 'Tim kami memeriksa ketersediaan dengan mitra berizin terverifikasi.' },
    { num: '4', title: 'Konfirmasi & Bayar', desc: 'Terima harga yang ditawarkan dan selesaikan pembayaran. Detail pengemudi dibagikan menjelang perjalanan.' },
  ],
}

export default function HowItWorks({ language }: Props) {
  return (
    <section className="py-16 md:py-24 bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
          {titles[language]}
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {steps[language].map((s) => (
            <div key={s.num} className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 bg-gold-500 text-emerald-950 rounded-full flex items-center justify-center text-2xl font-bold">
                {s.num}
              </div>
              <h3 className="font-semibold text-xl mb-2">{s.title}</h3>
              <p className="text-emerald-100 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
