import { SITE } from '../config/site'

interface LegalProps {
  page: 'terms' | 'privacy' | 'cancellation'
  onClose: () => void
}

const content = {
  terms: {
    title: 'Terms & Conditions',
    body: `These Terms & Conditions govern the use of the ${SITE.name} website and booking services.

${SITE.name} is a partner-based transportation booking platform. We connect customers with verified, licensed Saudi transport companies. Vehicle availability and final pricing are confirmed by an approved partner before any booking is confirmed.

By submitting a booking request you agree that:
- The request is an enquiry until confirmed by us and a partner.
- No payment is taken until a confirmed price and terms are accepted.
- You will provide accurate passenger, flight, and contact information.
- Cancellation and modification requests are subject to the Cancellation Policy.

This platform is under development and is not yet licensed for commercial operation. All details are subject to verification.`,
  },
  privacy: {
    title: 'Privacy Policy',
    body: `${SITE.name} respects your privacy.

We collect the information you provide in the booking form (name, contact details, journey details) solely to process your transportation enquiry and communicate with you.

We do not sell personal data. We do not store raw payment card details. Any future payment processing will be handled by approved payment providers.

Contact details for privacy requests: ${SITE.email} (${SITE.emailNote}).

This policy applies to the website at ${SITE.domain}.`,
  },
  cancellation: {
    title: 'Cancellation Policy',
    body: `Cancellation and modification requests for ${SITE.name} bookings must be submitted through the customer dashboard or by contacting us on WhatsApp / email.

Until a booking is confirmed and payment is authorised, a request can be cancelled free of charge.

After confirmation, cancellation terms will be stated in the confirmed quote and may depend on the partner's policy and the time remaining before pickup.

Refunds, where applicable, are processed according to the payment method used and after partner confirmation.

This policy is subject to the operating arrangements with verified transport partners.`,
  },
}

export default function LegalPages({ page, onClose }: LegalProps) {
  const c = content[page]
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <button onClick={onClose} className="text-emerald-700 hover:underline mb-6 text-sm">
          ← Back to home
        </button>
        <h1 className="font-display text-3xl font-bold text-emerald-950 mb-2">{c.title}</h1>
        <p className="text-sm text-gray-500 mb-6">{SITE.name} · {SITE.domain}</p>
        <div className="prose prose-emerald max-w-none whitespace-pre-line text-gray-700 leading-relaxed">
          {c.body}
        </div>
        <p className="mt-10 text-xs text-gray-400">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </div>
  )
}
