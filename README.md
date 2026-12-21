# Charmative Digital — Full-Stack Agency Website & Admin CMS

Minimal, modern, responsive full-stack website for **Charmative Digital** (Social Media, Reels & Content, SEO, Website Development, and Custom Software Development), built with **Next.js (JavaScript)**, **Tailwind CSS**, and **MongoDB (Mongoose)**.

## Pages Included
- `/` — Home (Hero, Metrics, Featured Services, Reels/Work, Packages, Testimonials, CTA)
- `/services` — Filterable Services (Social Media, Reels & Content, SEO, Website Dev, Software Dev)
- `/work` — Reels & Portfolio Case Studies with modal preview
- `/packages` — Grouped Pricing Packages with "Most Popular" highlight
- `/about` — Agency Philosophy & 4-Step Growth Process
- `/contact` — Lead Capture Form (saves directly to MongoDB) + WhatsApp Quick Chat
- `/admin/login` & `/admin` — Protected Full-Stack Admin CMS:
  - `/admin` — Dashboard Overview & Recent Leads
  - `/admin/services` — Add / Edit / Hide / Delete Services
  - `/admin/packages` — Add / Edit / Popular Toggle / Delete Packages
  - `/admin/work` — Add / Edit / Delete Reels & Portfolio Items
  - `/admin/testimonials` — Add / Edit / Hide / Delete Testimonials
  - `/admin/leads` — Manage Client Inquiries (`New`, `Contacted`, `Closed`)
  - `/admin/settings` — Edit Hero Copy, Stats, Contact Details & Social Links

## Setup & Running Locally

1. **Configure MongoDB & Admin Credentials** in `.env.local`:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/charmative_digital
   ADMIN_EMAIL=admin@charmativedigital.com
   ADMIN_PASSWORD=Charmative@2026
   AUTH_SECRET=change_this_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
   *(You can use either local MongoDB or a MongoDB Atlas connection string `mongodb+srv://...`.)*

2. **Install & Run:**
   ```bash
   npm install
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) for the public website and [http://localhost:3000/admin](http://localhost:3000/admin) for the Admin CMS.

3. **Auto-Seeding:**
   On the first request when MongoDB is connected, the database automatically seeds starter Services, Packages, Reels/Work items, Testimonials, and Site Settings so the site is immediately populated and customizable from `/admin`.
