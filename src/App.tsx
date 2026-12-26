import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import BookingForm from './components/BookingForm'
import PopularRoutes from './components/PopularRoutes'
import VehicleCategories from './components/VehicleCategories'
import WhyChoose from './components/WhyChoose'
import HowItWorks from './components/HowItWorks'
import Destinations from './components/Destinations'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import BookingConfirmation from './components/BookingConfirmation'
import AdminDashboard from './pages/AdminDashboard'
import LegalPages from './pages/LegalPages'

export type Language = 'en' | 'ar' | 'ur' | 'id'

export interface BookingData {
  pickupCity: string
  pickupLocation: string
  dropoffCity: string
  dropoffLocation: string
  pickupType: string
  journeyType: 'one-way' | 'return'
  pickupDate: string
  pickupTime: string
  returnDate?: string
  flightNumber?: string
  hotelName?: string
  adults: number
  children: number
  infants: number
  luggage: number
  specialRequirements?: string
  vehicleType: string
  fullName: string
  country: string
  dialCode: string
  mobile: string
  whatsapp: string
  email: string
  preferredLanguage: Language
  notes?: string
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [bookingRef, setBookingRef] = useState('')
  const [bookingData, setBookingData] = useState<BookingData | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [legalPage, setLegalPage] = useState<'terms' | 'privacy' | 'cancellation' | null>(null)

  useEffect(() => {
    const hash = window.location.hash
    if (hash === '#admin') setIsAdmin(true)
    else if (hash === '#terms') setLegalPage('terms')
    else if (hash === '#privacy') setLegalPage('privacy')
    else if (hash === '#cancellation') setLegalPage('cancellation')
    const onHash = () => {
      const h = window.location.hash
      if (h === '#admin') { setIsAdmin(true); setLegalPage(null) }
      else if (h === '#terms') setLegalPage('terms')
      else if (h === '#privacy') setLegalPage('privacy')
      else if (h === '#cancellation') setLegalPage('cancellation')
      else setLegalPage(null)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const handleBookingSubmit = (data: BookingData, reference: string) => {
    setBookingData(data)
    setBookingRef(reference)
    setShowConfirmation(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (isAdmin) {
    return <AdminDashboard />
  }

  if (legalPage) {
    return (
      <div className={`min-h-screen ${language === 'ar' || language === 'ur' ? 'rtl' : 'ltr'}`} dir={language === 'ar' || language === 'ur' ? 'rtl' : 'ltr'}>
        <Header language={language} setLanguage={setLanguage} />
        <LegalPages page={legalPage} onClose={() => { setLegalPage(null); window.location.hash = '' }} />
        <Footer language={language} />
        <WhatsAppButton />
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${language === 'ar' || language === 'ur' ? 'rtl' : 'ltr'}`} dir={language === 'ar' || language === 'ur' ? 'rtl' : 'ltr'}>
      <Header language={language} setLanguage={setLanguage} />
      {showConfirmation && bookingData ? (
        <BookingConfirmation bookingRef={bookingRef} bookingData={bookingData} language={language} />
      ) : (
        <>
          <Hero language={language} />
          <BookingForm language={language} onSubmit={handleBookingSubmit} />
          <PopularRoutes language={language} />
          <VehicleCategories language={language} />
          <WhyChoose language={language} />
          <HowItWorks language={language} />
          <Destinations language={language} />
          <FAQ language={language} />
        </>
      )}
      <Footer language={language} />
      <WhatsAppButton />
    </div>
  )
}

export default App
