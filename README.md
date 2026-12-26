# Safar Haramain Ride – Phase 1 Frontend

Premium international Saudi Arabia private transportation booking platform.

**Tagline:** Your Journey, Our Responsibility.

## Quick Start

```bash
cd haramain-ride  # project folder name unchanged
cp .env.example .env.local
# Optional: set VITE_WHATSAPP_BUSINESS_NUMBER=966500673603  (digits only, no +)
npm install
npm run dev
```

Open http://localhost:5173

Admin demo: http://localhost:5173/#admin  
Demo password: `admin123` (replace with real auth in Phase 2).

## Features Delivered (Phase 1)

- Fully responsive mobile-first homepage (emerald + gold branding)
- Multilingual: English, Arabic, Urdu, Indonesian (RTL for AR/UR)
- Complete booking form with validation and unique reference (`HR-XXXXXX`)
- Floating WhatsApp button + pre-filled booking enquiry messages
- Popular routes, vehicle categories, how it works, destinations, FAQ
- Confirmation screen with Pending Confirmation status
- Basic admin dashboard shell (bookings list placeholder)
- No fake reviews, live prices, or guaranteed vehicle availability

## WhatsApp Configuration

Set in `.env.local` (or later via admin settings):

```
VITE_WHATSAPP_BUSINESS_NUMBER=966500673603
```

- International country code, **no** plus sign, spaces, or dashes
- Opens real WhatsApp click-to-chat; customer must press **Send**
- Empty value shows placeholder / contact section only

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Vite development server  |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |
| `npm run lint` | Oxlint                   |

## Next Steps (Phase 2+)

1. ASP.NET Core Web API + SQL Server + Entity Framework
2. Customer accounts, real admin auth (Identity + JWT)
3. Partner management, verification, document uploads
4. Pricing rules, route management, email notifications
5. Payment gateway (sandbox first), Google Maps autocomplete

## Important Notes

- All partner/vehicle data is **development sample**. Only admin-verified partners appear in production.
- Booking status starts as **Pending Confirmation**. No vehicle is reserved until a licensed partner confirms.
- Do not claim TGA licences, commercial registration, or live availability until obtained and configured.
- SAR is the intended base accounting currency (Phase 2+).

## Folder Structure

```
src/
├── components/     # Header, Hero, BookingForm, WhatsApp, sections
├── lib/            # whatsapp helpers
├── pages/          # AdminDashboard
├── App.tsx         # Language state, booking flow, #admin route
├── index.css       # Tailwind + btn/card utilities
└── main.tsx
```

Built with React 19 + TypeScript + Tailwind CSS 3 + Vite.


## Central Configuration

Brand name, domain, phone, and WhatsApp number live in one file:

`src/config/site.ts`

Change them there to update the whole site.

- Site name: Safar Haramain Ride
- Domain: https://safarharamainride.com
- Phone display: 00966 500 673 603
- WhatsApp: https://wa.me/966500673603
- tel: link: tel:+966500673603

Canonical domain: https://safarharamainride.com
New Grok host (single label, valid SSL): https://safarharamainride.grok.me
Old host to 301: https://haramainride.grok.me
Do not use safarharamainride.com.grok.me — the *.grok.me certificate only covers one label, so that URL fails with ERR_SSL_VERSION_OR_CIPHER_MISMATCH.
Redirects are in public/_redirects and vercel.json.

Email is a clearly marked placeholder until a real address is provided.
