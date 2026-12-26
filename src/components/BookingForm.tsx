import { useState } from 'react'
import type { Language, BookingData } from '../App'

interface BookingFormProps {
  language: Language
  onSubmit: (data: BookingData, reference: string) => void
}

const cities = ['Makkah', 'Jeddah', 'Madinah', 'Riyadh', 'Dammam', 'Al Khobar', 'Taif', 'Yanbu']

const vehicleTypes = [
  'Economy Sedan',
  'Standard Sedan',
  'Business Sedan',
  'Luxury Sedan',
  'SUV',
  '7-Seater',
  'Family Van',
  '12-Seater',
]

export default function BookingForm({ language, onSubmit }: BookingFormProps) {
  const [form, setForm] = useState({
    pickupCity: '',
    pickupLocation: '',
    dropoffCity: '',
    dropoffLocation: '',
    pickupType: 'airport',
    journeyType: 'one-way' as 'one-way' | 'return',
    pickupDate: '',
    pickupTime: '',
    returnDate: '',
    flightNumber: '',
    hotelName: '',
    adults: 1,
    children: 0,
    infants: 0,
    luggage: 1,
    specialRequirements: '',
    vehicleType: 'Standard Sedan',
    fullName: '',
    country: '',
    dialCode: '+966',
    mobile: '',
    whatsapp: '',
    email: '',
    preferredLanguage: language,
    notes: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!form.pickupCity) newErrors.pickupCity = 'Required'
    if (!form.pickupLocation) newErrors.pickupLocation = 'Required'
    if (!form.dropoffCity) newErrors.dropoffCity = 'Required'
    if (!form.dropoffLocation) newErrors.dropoffLocation = 'Required'
    if (!form.pickupDate) newErrors.pickupDate = 'Required'
    if (!form.pickupTime) newErrors.pickupTime = 'Required'
    if (!form.fullName) newErrors.fullName = 'Required'
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.mobile) newErrors.mobile = 'Required'
    if (form.adults < 1) newErrors.adults = 'At least 1 adult'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    // Simulate save & generate reference (Phase 1 – replace with real API)
    const reference = `HR-${Date.now().toString(36).toUpperCase().slice(-6)}`
    setTimeout(() => {
      onSubmit(form as BookingData, reference)
      setSubmitting(false)
    }, 800)
  }

  const update = (field: string, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  return (
    <section id="booking" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-emerald-950 mb-4">
            Book Your Ride
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fill in your journey details. Our team will confirm availability and provide the final price via WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 md:p-10 space-y-8">
          {/* Journey */}
          <div>
            <h3 className="text-lg font-semibold text-emerald-900 mb-4">Journey Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Pickup City *</label>
                <select value={form.pickupCity} onChange={(e) => update('pickupCity', e.target.value)} className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500">
                  <option value="">Select city</option>
                  {cities.map((c) => <option key={c}>{c}</option>)}
                </select>
                {errors.pickupCity && <p className="text-red-500 text-xs mt-1">{errors.pickupCity}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pickup Location *</label>
                <input type="text" value={form.pickupLocation} onChange={(e) => update('pickupLocation', e.target.value)} placeholder="Airport, hotel, address..." className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500" />
                {errors.pickupLocation && <p className="text-red-500 text-xs mt-1">{errors.pickupLocation}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Drop-off City *</label>
                <select value={form.dropoffCity} onChange={(e) => update('dropoffCity', e.target.value)} className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500">
                  <option value="">Select city</option>
                  {cities.map((c) => <option key={c}>{c}</option>)}
                </select>
                {errors.dropoffCity && <p className="text-red-500 text-xs mt-1">{errors.dropoffCity}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Drop-off Location *</label>
                <input type="text" value={form.dropoffLocation} onChange={(e) => update('dropoffLocation', e.target.value)} placeholder="Hotel, address..." className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500" />
                {errors.dropoffLocation && <p className="text-red-500 text-xs mt-1">{errors.dropoffLocation}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pickup Type</label>
                <select value={form.pickupType} onChange={(e) => update('pickupType', e.target.value)} className="w-full border rounded-xl px-4 py-3">
                  <option value="airport">Airport</option>
                  <option value="hotel">Hotel</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Journey Type</label>
                <select value={form.journeyType} onChange={(e) => update('journeyType', e.target.value as any)} className="w-full border rounded-xl px-4 py-3">
                  <option value="one-way">One-way</option>
                  <option value="return">Return</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pickup Date *</label>
                <input type="date" value={form.pickupDate} onChange={(e) => update('pickupDate', e.target.value)} className="w-full border rounded-xl px-4 py-3" />
                {errors.pickupDate && <p className="text-red-500 text-xs mt-1">{errors.pickupDate}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pickup Time *</label>
                <input type="time" value={form.pickupTime} onChange={(e) => update('pickupTime', e.target.value)} className="w-full border rounded-xl px-4 py-3" />
                {errors.pickupTime && <p className="text-red-500 text-xs mt-1">{errors.pickupTime}</p>}
              </div>
              {form.journeyType === 'return' && (
                <div>
                  <label className="block text-sm font-medium mb-1">Return Date</label>
                  <input type="date" value={form.returnDate} onChange={(e) => update('returnDate', e.target.value)} className="w-full border rounded-xl px-4 py-3" />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium mb-1">Flight Number</label>
                <input type="text" value={form.flightNumber} onChange={(e) => update('flightNumber', e.target.value)} placeholder="Optional" className="w-full border rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Hotel Name</label>
                <input type="text" value={form.hotelName} onChange={(e) => update('hotelName', e.target.value)} placeholder="Optional" className="w-full border rounded-xl px-4 py-3" />
              </div>
            </div>
          </div>

          {/* Passengers */}
          <div>
            <h3 className="text-lg font-semibold text-emerald-900 mb-4">Passengers & Luggage</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Adults *</label>
                <input type="number" min={1} value={form.adults} onChange={(e) => update('adults', parseInt(e.target.value) || 1)} className="w-full border rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Children</label>
                <input type="number" min={0} value={form.children} onChange={(e) => update('children', parseInt(e.target.value) || 0)} className="w-full border rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Infants</label>
                <input type="number" min={0} value={form.infants} onChange={(e) => update('infants', parseInt(e.target.value) || 0)} className="w-full border rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Luggage</label>
                <input type="number" min={0} value={form.luggage} onChange={(e) => update('luggage', parseInt(e.target.value) || 0)} className="w-full border rounded-xl px-4 py-3" />
              </div>
            </div>
          </div>

          {/* Vehicle */}
          <div>
            <h3 className="text-lg font-semibold text-emerald-900 mb-4">Vehicle Preference</h3>
            <select value={form.vehicleType} onChange={(e) => update('vehicleType', e.target.value)} className="w-full md:w-1/2 border rounded-xl px-4 py-3">
              {vehicleTypes.map((v) => <option key={v}>{v}</option>)}
            </select>
            <p className="text-xs text-gray-500 mt-2">Final vehicle confirmed by partner after booking request.</p>
          </div>

          {/* Customer */}
          <div>
            <h3 className="text-lg font-semibold text-emerald-900 mb-4">Your Details</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <input type="text" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} className="w-full border rounded-xl px-4 py-3" />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className="w-full border rounded-xl px-4 py-3" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Country</label>
                <input type="text" value={form.country} onChange={(e) => update('country', e.target.value)} placeholder="Pakistan, Indonesia, UK..." className="w-full border rounded-xl px-4 py-3" />
              </div>
              <div className="flex gap-2">
                <div className="w-24">
                  <label className="block text-sm font-medium mb-1">Code</label>
                  <input type="text" value={form.dialCode} onChange={(e) => update('dialCode', e.target.value)} className="w-full border rounded-xl px-4 py-3" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Mobile *</label>
                  <input type="tel" value={form.mobile} onChange={(e) => update('mobile', e.target.value)} className="w-full border rounded-xl px-4 py-3" />
                  {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">WhatsApp Number</label>
                <input type="tel" value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} placeholder="Same as mobile if preferred" className="w-full border rounded-xl px-4 py-3" />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Special Requirements / Notes</label>
              <textarea value={form.notes} onChange={(e) => update('notes', e.target.value)} rows={3} className="w-full border rounded-xl px-4 py-3" placeholder="Child seat, wheelchair access, etc." />
            </div>
          </div>

          <div className="pt-4 border-t">
            <button type="submit" disabled={submitting} className="btn-primary w-full md:w-auto disabled:opacity-60">
              {submitting ? 'Submitting...' : 'Submit Booking Request'}
            </button>
            <p className="text-xs text-gray-500 mt-3">
              You will receive a unique booking reference. Our team will contact you via WhatsApp/Email to confirm availability and price. No payment is taken at this stage.
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
