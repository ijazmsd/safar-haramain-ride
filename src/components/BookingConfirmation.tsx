import type { Language, BookingData } from '../App'
import { buildBookingEnquiryMessage, buildWhatsAppUrl, getWhatsAppNumber } from '../lib/whatsapp'

interface ConfirmationProps {
  bookingRef: string
  bookingData: BookingData
  language: Language
}

export default function BookingConfirmation({ bookingRef, bookingData, language }: ConfirmationProps) {
  const message = `Booking Reference: ${bookingRef}\n\n${buildBookingEnquiryMessage({
    fullName: bookingData.fullName,
    pickupCity: bookingData.pickupCity,
    pickupLocation: bookingData.pickupLocation,
    dropoffCity: bookingData.dropoffCity,
    dropoffLocation: bookingData.dropoffLocation,
    pickupDate: bookingData.pickupDate,
    pickupTime: bookingData.pickupTime,
    adults: bookingData.adults,
    children: bookingData.children,
    infants: bookingData.infants,
    vehicleType: bookingData.vehicleType,
    flightNumber: bookingData.flightNumber,
  })}`

  const number = getWhatsAppNumber()
  const whatsappHref = buildWhatsAppUrl(message)

  const copy: Record<
    Language,
    { title: string; refLabel: string; status: string; body: string; cta: string; note: string }
  > = {
    en: {
      title: 'Booking Request Received',
      refLabel: 'Your booking reference is:',
      status: 'Pending Confirmation',
      body: 'Our team will review your request and contact you with availability and pricing. No vehicle is reserved until a verified partner confirms.',
      cta: 'Need assistance? Chat with us on WhatsApp',
      note: 'Clicking opens WhatsApp with a pre-filled message. You must press Send.',
    },
    ar: {
      title: 'تم استلام طلب الحجز',
      refLabel: 'رقم مرجع الحجز الخاص بك:',
      status: 'قيد التأكيد',
      body: 'سيراجع فريقنا طلبك ويتواصل معك بالتوافر والسعر. لا تُحجز أي مركبة حتى يؤكد شريك معتمد.',
      cta: 'تحتاج مساعدة؟ تحدث معنا على واتساب',
      note: 'الضغط يفتح واتساب برسالة جاهزة. يجب أن تضغط إرسال.',
    },
    ur: {
      title: 'بکنگ درخواست موصول ہوئی',
      refLabel: 'آپ کا بکنگ ریفرنس:',
      status: 'تصدیق زیر التوا',
      body: 'ہماری ٹیم آپ کی درخواست کا جائزہ لے گی اور دستیابی و قیمت سے رابطہ کرے گی۔ تصدیق شدہ پارٹنر کی تصدیق تک کوئی گاڑی محفوظ نہیں۔',
      cta: 'مدد چاہیے؟ واٹس ایپ پر بات کریں',
      note: 'کلک کرنے سے واٹس ایپ پہلے سے بھرا پیغام کھلتا ہے۔ آپ کو Send دبانا ہوگا۔',
    },
    id: {
      title: 'Permintaan Pemesanan Diterima',
      refLabel: 'Referensi pemesanan Anda:',
      status: 'Menunggu Konfirmasi',
      body: 'Tim kami akan meninjau permintaan Anda dan menghubungi dengan ketersediaan serta harga. Tidak ada kendaraan yang dipesan sampai mitra terverifikasi mengonfirmasi.',
      cta: 'Butuh bantuan? Chat kami di WhatsApp',
      note: 'Klik membuka WhatsApp dengan pesan terisi. Anda harus menekan Kirim.',
    },
  }

  const t = copy[language]

  return (
    <section className="py-20 md:py-28 bg-emerald-50">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-6">
          <svg className="w-10 h-10 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 mb-4">{t.title}</h1>
        <p className="text-lg text-gray-700 mb-2">{t.refLabel}</p>
        <p className="text-2xl font-mono font-bold text-emerald-700 mb-8">{bookingRef}</p>
        <p className="text-gray-600 mb-8">
          Status: <span className="font-semibold text-amber-600">{t.status}</span>
          <br />
          {t.body}
        </p>
        <div className="space-y-4">
          {number ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              {t.cta}
            </a>
          ) : (
            <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
              {t.cta}
            </a>
          )}
          <p className="text-xs text-gray-500">{t.note}</p>
        </div>
      </div>
    </section>
  )
}
