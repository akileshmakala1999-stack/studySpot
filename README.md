# StudySpot — Smart Study Space Finder

> **v1.0.0-demo** · Production-grade frontend prototype for discovering, booking, and hosting curated study spaces, quiet libraries, focus pods, and collaborative rooms.

---

## 📌 Overview

**StudySpot** is a luxury, responsive web platform designed to solve the friction students and remote professionals face when seeking high-productivity study environments. Built with modern web technologies (**Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**), StudySpot provides an end-to-end interface for searching spaces, filtering by real-time amenities, booking hourly study passes with atomic capacity safety, and managing operations through dedicated Student and Host dashboards.

> [!NOTE]
> **Prototype Architecture:** This release (`v1.0.0-demo`) is a **client-side frontend engineering prototype**. User sessions, booking state, slot capacities, host listings, and reviews are simulated and persisted within the local browser sandbox via `localStorage`. No live backend database, real authentication provider, or production payment gateway is connected.

---

## 🎯 Problem Statement

Finding reliable spaces to study or work in urban areas is fraught with challenges:
1. **Unpredictable Noise & Seating:** Students arrive at cafes or public libraries only to find zero available desks or loud environments.
2. **Fragmented Information:** Noise level, Wi-Fi speed (Mbps), ergonomic seating, and power outlet availability are rarely published upfront.
3. **Double-Booking & Capacity Overselling:** Shared spaces lack real-time slot inventory tracking.
4. **Host Management Overhead:** Independent space owners lack lightweight tools to list spaces, set hourly rates, manage seat capacity, and monitor earnings.

---

## ✨ Features (Phases 1–6)

### 1. Landing Page & Design Identity (Phase 1)
- **Luxury Aesthetic:** Styled with deep charcoal (`#0B0F0E`), rich bronze (`#C8A07E`), muted sage green (`#6C8B7F`), and warm cream (`#EFECE6`).
- **Responsive Navigation:** Smart auto-hide navigation bar that smoothly docks on upward scroll and yields screen real estate on downward scroll.
- **Hero & Discovery:** Interactive hero with quick search input, noise-level filter chips, and category carousels.

### 2. Spaces Discovery & Deep Detail Route (Phase 2)
- **Multi-Criteria Filtering:** Live filtering by noise level (Silent, Moderate, Lively), price range slider, category (Focus Pods, Libraries, Cafes, Tech Hubs), minimum Wi-Fi speed, and amenities (Power Outlets, Ergonomic Chairs, Whiteboards, Coffee).
- **Dedicated Route (`/spaces/[id]`):** High-resolution image galleries, host profiles, ambient noise meters, verified reviews, and interactive seat-selection widgets.

### 3. Real-Time Booking Engine & Capacity Safety (Phase 3)
- **Four Distinct Pass Tiers:** Morning Pass (08:00–12:00), Afternoon Pass (12:00–16:00), Evening Pass (16:00–20:00), and Night Owl Pass (20:00–00:00).
- **Concurrent Capacity Protection:** Ref-synchronized capacity tracker (`slotCapacitiesRef`) prevents race conditions and lost capacity updates during rapid concurrent operations.
- **Overbooking Prevention:** Blocks reservation attempts exceeding remaining seat capacity with descriptive inline notifications.

### 4. Student Dashboard (`/student/dashboard`) (Phase 4)
- **Single-Page Architecture:** Quick access to Active Passes, Booking History, Saved Spaces, and Study Hour Analytics.
- **Booking Management:** Live QR pass generator, modal receipts, and idempotent booking cancellation with automatic seat capacity restoration.

### 5. Comprehensive Host Operations Suite (`/host/dashboard`) (Phase 5)
All seven core operational modules accessible on a unified dashboard:
1. **Overview & KPI Cards:** Real-time metrics for total bookings, seat utilization rate, and gross host revenue.
2. **Platform Statistics:** Space occupancy distribution, popular time bands, and student retention rates.
3. **My Space Listings:** Card matrix of published spaces with instant status toggling (Active / Maintenance).
4. **Bookings Management:** Tabular ledger of confirmed, completed, and cancelled reservations with student identifiers.
5. **Availability & Pricing:** Granular seat capacity ceiling controls and hourly rate configuration.
6. **Earnings & Analytics:** Revenue breakdowns excluding cancelled passes, payout schedules, and simulated ledger balances.
7. **Recent Activity Feed:** Real-time log of reservation updates, check-ins, and space modifications.

### 6. List Space 4-Step Wizard (`/list-space`) (Phase 6)
- **Step 1 — Basic Information:** Space title, category, description, and physical address.
- **Step 2 — Capacity & Pricing:** Total seat capacity, noise level rating, and hourly pricing.
- **Step 3 — Amenities & Infrastructure:** Interactive toggles for Wi-Fi speed, power outlets, monitor stations, and refreshment facilities.
- **Step 4 — Photos & Review:** Image upload simulation, preview card rendering, and draft persistence.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16.4.6](https://nextjs.org/) (App Router, Turbopack, Partial Prerendering) |
| **UI Library** | [React 19.3.0](https://react.dev/) |
| **Styling** | [Tailwind CSS v4.3.3](https://tailwindcss.com/) with CSS variables |
| **Motion** | [Framer Motion 14.14](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) (Strict Mode) |
| **State & Storage** | React Context API (`AppContext`), Synchronized Refs, `localStorage` Sandbox |

---

## 📁 Project Structure

```
studyspot/
├── public/                 # Static SVG icons and assets
├── scripts/                # Automated unit & concurrency test suites
│   ├── test-cancellation-safety.js
│   └── test-concurrent-cancellation.js
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── host/dashboard/ # Host Operations Suite (7 sections)
│   │   ├── list-space/     # 4-Step Space Listing Wizard
│   │   ├── spaces/         # Spaces Discovery Directory
│   │   │   └── [id]/       # Dynamic Space Detail Route
│   │   ├── student/dashboard/# Student Activity Dashboard
│   │   ├── globals.css     # Design tokens & Tailwind theme definitions
│   │   ├── layout.tsx      # Root layout, metadata & AppProvider wrapper
│   │   └── page.tsx        # Landing page
│   ├── components/         # Reusable React UI components
│   │   ├── common/         # Navbar, Footer, Section Headers
│   │   ├── drawers/        # Quick-access navigation & saved drawer
│   │   ├── home/           # Hero, featured carousels, category grid
│   │   ├── host/dashboard/ # Host dashboard sections & analytics
│   │   ├── modals/         # Booking modal, Auth modal, Receipt modal
│   │   ├── spaces/         # Filter bar, Space card, Review list
│   │   ├── student/dashboard/# Student booking tables & statistics
│   │   └── ui/             # Radix / shadcn micro-components
│   ├── context/            # AppContext (state, sync refs, persistence)
│   ├── hooks/              # Custom React hooks (useScrollDirection, etc.)
│   ├── lib/                # Mock data, constants, class merge utilities
│   ├── services/           # Storage adapters and calculation helpers
│   └── types/              # TypeScript interfaces and domain models
├── components.json         # Component library configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Project manifest & dependencies
├── README.md               # Project documentation
├── tsconfig.json           # TypeScript configuration
└── STUDYSPOT_FINAL_INDEPENDENT_ENGINEERING_VERIFICATION.md # Full QA audit report
```

---

## 🚀 Installation & Local Development

### Prerequisites
- **Node.js**: `v20.x` or higher
- **npm**: `v10.x` or higher

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/studyspot.git
cd studyspot
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production
```bash
npm run build
npm run start
```

### 5. Run automated test suites
```bash
node scripts/test-cancellation-safety.js
node scripts/test-concurrent-cancellation.js
```

---

## 👥 Demo Personas

The application includes an instant persona-switching mechanism accessible via the profile menu:

1. **Student Explorer (Aarav Patel)**
   - Pre-loaded with confirmed study passes, active hours tracking, and saved spaces.
   - Ideal for testing browse-to-book flows, QR pass inspection, and cancellations.
2. **Space Host (Elena Rostova)**
   - Manages *The Minimalist Lab* and *Aura Quiet Commons*.
   - Ideal for inspecting real-time earnings, platform analytics, seat toggling, and bookings ledger.
3. **Guest Explorer**
   - Unauthenticated state demonstrating seamless guest browsing, saved space alerts, and instant demo login prompts.

---

## ⚠️ Prototype Limitations

This release (`v1.0.0-demo`) intentionally excludes backend infrastructure to deliver an autonomous, zero-dependency frontend experience:
- **Simulated Authentication:** One-click login modal stores credentials in browser state without backend token validation.
- **Simulated Persistence:** All data mutations (new listings, reservations, cancellations) persist in `localStorage`. Clearing browser data resets the app to initial seed data.
- **Simulated Payments:** Pass reservation is immediate without real credit card processing or payment webhooks.
- **Single-Machine State:** Changes made in one browser are not synchronized across multiple machines.

---

## 🔮 Future Scope (Phase 7+)

Planned enhancements for future production iterations:
- **Backend & Cloud Database:** Integration with Supabase (PostgreSQL) and Row-Level Security (RLS) policies.
- **Authentication:** Supabase Auth / NextAuth.js with Google, GitHub, and university SSO providers.
- **Payment Gateway:** Stripe Connect for split payouts between platform and space hosts.
- **Real-Time Presence:** WebSockets / Supabase Realtime for live desk occupancy updates and instant check-ins.
- **Geolocation & Mapping:** Interactive Mapbox / Google Maps integration with radius-based distance calculation.
- **Native Mobile Companion:** PWA packaging and mobile push notifications for upcoming study passes.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
