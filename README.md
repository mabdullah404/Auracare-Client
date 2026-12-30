# AuraCare — Next-Gen Telehealth & Specialist Care Booking Platform (Client)

**AuraCare** is a modern, responsive, role-based telehealth and specialist appointment booking application built with **Next.js (App Router)**, **Tailwind CSS v4**, **Framer Motion**, **BetterAuth (MongoDB Adapter + Google OAuth)**, **Lucide React**, **Recharts**, and **jsPDF**.

- **Live Deployment URL:** https://auracare-client.vercel.app
- **Live Backend API:** https://auracare-server.vercel.app
- **Design System:** Single-Color Deep Clinical Teal (`#0D9488` Light / `#14B8A6` Dark) with Full Dark & Light Mode Toggle

---

## Test Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@auracare.com` | `Admin@1234` |
| **Specialist (Operator)** | `doctor@auracare.com` | `Doctor@1234` |
| **Patient (User)** | `patient@auracare.com` | `Patient@1234` |

---

## Key Features

- **1-Color Clinical Branding & Animations:** Custom monochrome `AuraCareLogo` SVG, standardized `Lucide React` (`strokeWidth={1.75}`), Framer Motion scroll reveals, `layoutId` tab transitions, and persisted Light/Dark mode.
- **Compound Specialist Search & Booking:** Filter verified specialists by keyword, department, city, min/max BDT fee, sort order, and server-side pagination synced to URL params.
- **AuraCare AI Health Assistant (`/ai-assistant`):** Bilingual (English & Bengali/Banglish) symptom triage powered by Gemini API with mandatory safety disclaimer and dynamic verified specialist cards.
- **SSLCommerz Sandbox Payments & PDF Invoices:** Instant checkout redirect (`/payment/success`, `/payment/fail`, `/payment/cancel`) and downloadable clinical PDF consultation invoices via `jsPDF`.
- **Role-Based Dashboards:**
  - **Patient Portal (`/dashboard/patient`):** Manage appointments, pay pending bookings, cancel slots, view digital prescriptions, leave reviews, download PDF receipts, and manage saved specialists.
  - **Specialist / Operator Portal (`/dashboard/operator`):** MongoDB aggregation analytics & Recharts visualizations, slot CRUD with overlap collision guard, patient queue management, digital prescription issuer, and ImgBB credential uploads.
  - **Admin Governance (`/dashboard/admin`):** Platform revenue & specialty analytics, doctor BMDC/license inspection & approval, user role/suspension controls, department CRUD, bookings, and transaction audit.

---

## Local Setup

```bash
cd client
npm install
cp .env.example .env.local
# Fill in NEXT_PUBLIC_API_URL, MONGODB_URI, BETTER_AUTH_SECRET, and optional GOOGLE_CLIENT_ID/SECRET
npm run dev
```
