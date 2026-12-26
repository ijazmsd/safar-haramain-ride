# Safar Haramain Ride – Project Overview & Architecture

## Brand
- **Name**: Safar Haramain Ride
- **Tagline**: Your Journey, Our Responsibility.
- **Colors**: Dark Emerald (#14532d / emerald-900), Gold (#f59e0b), White
- **Logo Concept**: Circular HR monogram with subtle route/path motif (gold on emerald)

## Phase 1 Delivered (Current)
Professional React + TypeScript + Tailwind frontend:
- Responsive homepage with all requested sections
- Multilingual (EN/AR/UR/ID) + RTL
- Full booking form + validation + unique reference
- WhatsApp floating button + pre-filled enquiry messages
- Clear "Pending Confirmation" status – no fake availability

## Recommended Folder Structure (Full Stack)

```
haramain-ride/  # folder name kept for now
├── frontend/          # Current React app (move contents here)
├── backend/
│   ├── SafarHaramainRide.API/
│   ├── SafarHaramainRide.Core/
│   ├── SafarHaramainRide.Infrastructure/
│   └── SafarHaramainRide.Shared/
├── docs/
│   ├── database-schema.md
│   └── api-endpoints.md
└── README.md
```

## Database Entities (SQL Server + EF Core)
Users, Roles, Customers, TransportPartners, PartnerDocuments, Drivers, Vehicles, VehicleCategories, Cities, Routes, PricingRules, Bookings, BookingStatusHistory, Payments, Commissions, WhatsAppSettings, AuditLogs, etc.

## Booking Status Flow
Pending → Under Review → Awaiting Partner Confirmation → Awaiting Customer Approval → Awaiting Payment → Confirmed → Driver Assigned → In Progress → Completed

## WhatsApp
- Configurable `WHATSAPP_BUSINESS_NUMBER`
- Click-to-chat with URL-encoded messages
- Future: WhatsApp Business API for automated notifications

## Legal & Compliance Notes
- Partner verification (TGA license, commercial registration) required before any booking assignment
- No claim of platform authorization until licenses obtained
- SAR base currency; indicative conversion only
- Never store raw card data

## Next Implementation Priority
1. Move current frontend into `frontend/` folder
2. Scaffold ASP.NET Core Web API
3. Implement Booking entity + POST /api/bookings
4. Admin dashboard for booking management & partner verification
5. Email notification on new booking request

This foundation converts international visitors into genuine booking enquiries while keeping all operational claims truthful.
