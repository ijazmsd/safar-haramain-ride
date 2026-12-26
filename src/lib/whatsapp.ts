/**
 * WhatsApp Business click-to-chat helpers.
 * Number comes from central site config (src/config/site.ts).
 * Format: international country code, no +, no spaces, no dashes.
 */

import { SITE } from '../config/site'

export function getWhatsAppNumber(): string {
  // Prefer env override if set, otherwise central config
  const fromEnv = (import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER as string) || ''
  return fromEnv || SITE.whatsappNumber
}

export function buildWhatsAppUrl(message: string): string {
  const number = getWhatsAppNumber()
  if (!number) return '#contact'
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function buildBookingEnquiryMessage(data: {
  fullName: string
  pickupCity: string
  pickupLocation: string
  dropoffCity: string
  dropoffLocation: string
  pickupDate: string
  pickupTime: string
  adults: number
  children: number
  infants: number
  vehicleType: string
  flightNumber?: string
}): string {
  return [
    'Hello Safar Haramain Ride, I would like to book a ride.',
    '',
    `Customer Name: ${data.fullName}`,
    `Pickup City: ${data.pickupCity}`,
    `Pickup Location: ${data.pickupLocation}`,
    `Destination: ${data.dropoffCity}${data.dropoffLocation ? ` – ${data.dropoffLocation}` : ''}`,
    `Travel Date: ${data.pickupDate}`,
    `Pickup Time: ${data.pickupTime}`,
    `Passengers: ${data.adults} adult(s), ${data.children} child(ren), ${data.infants} infant(s)`,
    `Vehicle Type: ${data.vehicleType}`,
    data.flightNumber ? `Flight Number: ${data.flightNumber}` : null,
    '',
    'Please confirm availability and share the total price.',
  ]
    .filter(Boolean)
    .join('\n')
}
