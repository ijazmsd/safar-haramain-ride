# Database Schema Outline (SQL Server + EF Core)

## Core Tables

### Users / Identity
- Id (Guid PK)
- Email, PasswordHash, Role (Customer / Admin / Partner)
- PreferredLanguage
- CreatedAt, UpdatedAt

### Bookings
- Id (Guid PK)
- BookingReference (unique, e.g. HR-XXXXXX)
- CustomerId (nullable for guest)
- PickupCity, PickupLocation, DropoffCity, DropoffLocation
- PickupDateTime, ReturnDateTime
- Adults, Children, Infants, Luggage
- VehicleCategoryRequested
- Status (enum: Pending, UnderReview, AwaitingPartnerConfirmation, ...)
- TotalPrice (decimal, nullable until confirmed)
- Currency (SAR)
- Notes
- CreatedAt, UpdatedAt

### BookingStatusHistory
- Id, BookingId, OldStatus, NewStatus, ChangedBy, ChangedAt, Notes

### TransportPartners
- Id, CompanyName, CommercialRegistration, TGALicenseNumber
- ContactPerson, Mobile, Email
- VerificationStatus (Pending, UnderReview, Verified, Rejected, Suspended)
- ServiceCities (JSON or junction)
- CreatedAt

### Vehicles
- Id, PartnerId, Category, MakeModel, Year, Capacity, LuggageCapacity
- IsAvailable (admin controlled)

### PricingRules
- Id, RouteId, VehicleCategoryId, PartnerCost, SellingPrice, Commission
- SeasonalMultiplier, IsActive

### WhatsAppSettings
- Id, BusinessNumber, WelcomeMessage, BookingEnquiryTemplate

### AuditLogs
- Id, UserId, Action, Entity, EntityId, Timestamp, Details

All monetary fields use `decimal(18,2)`. Soft delete via IsDeleted + DeletedAt where appropriate.
