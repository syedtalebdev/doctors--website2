# Dr. Mohammed Mukhtar Iftekhar — Doctor Profile Website

A modern, refined Next.js 14 website for **Dr. Mohammed Mukhtar Iftekhar**, a general physician practising at **Saba Clinic** in Banjara Hills, Hyderabad. Built with the App Router, Tailwind CSS, and a clean healthcare aesthetic inspired by the Monvit Webflow template — Plus Jakarta Sans display + Inter body, on a white + teal + coral palette.

## Pages

1. **Home (`/`)** — Hero with doctor photo, services preview, philosophy section, testimonials, CTA.
2. **About (`/about`)** — Doctor's story, qualifications, credentials timeline, clinic gallery.
3. **Services (`/services`)** — Detailed services breakdown, additional offerings, visit-flow walkthrough.
4. **Contact (`/contact`)** — Contact form (with reason chips), address & hours cards, embedded map.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS 3.4** (custom theme: navy / cream / accent gold)
- **lucide-react** for icons
- **Google Fonts**: Fraunces (display) + DM Sans (body) loaded via `next/font`

## Setup

```bash
# install dependencies
npm install

# run dev server
npm run dev

# build for production
npm run build && npm start
```

Then open <http://localhost:3000>.

## Customization

- **Doctor's name**: currently `Dr. Mohammed Mukhtar Iftekhar` / `Dr. Iftekhar` / `Dr. M. M. Iftekhar` across the codebase.
- **Photo**: replace `public/doctor.jpg` with a higher-resolution version when available (the included file is the photo you uploaded).
- **Clinic photos**: the four "at the clinic" / service images are pulled from Unsplash via `next/image`. To use your own photos, drop them into `public/` and update the `src` paths in `components/AtClinic.jsx`, `app/about/page.js`, and `app/services/page.js`.
- **Address & phone**: currently set to a placeholder Banjara Hills, Hyderabad location (`Road No. 12, 500034`, `+91 40 2330 0000`). Update in `components/Footer.jsx`, `components/CTABanner.jsx`, and `app/contact/page.js`.
- **Form submissions**: the contact form currently sets local state on submit. Wire it up to an API route (`app/api/contact/route.js`) or a service like Formspree / Resend for production use.

## File Structure

```
saba-clinic/
├─ app/
│  ├─ layout.js              # root layout, fonts, navbar, footer
│  ├─ page.js                # home
│  ├─ globals.css            # Tailwind + custom styles
│  ├─ about/page.js
│  ├─ services/page.js
│  └─ contact/page.js
├─ components/
│  ├─ Navbar.jsx
│  ├─ Footer.jsx
│  ├─ Hero.jsx
│  ├─ ServicesPreview.jsx
│  ├─ AtClinic.jsx
│  ├─ Testimonials.jsx
│  └─ CTABanner.jsx
├─ public/
│  └─ doctor.jpg             # your uploaded photo
├─ next.config.mjs
├─ tailwind.config.mjs
├─ postcss.config.mjs
├─ jsconfig.json
└─ package.json
```

## Notes

- The site is fully responsive — mobile menu kicks in below `md` (768px).
- Custom animations include slow-spin on the hero photo ring, a marquee strip on the philosophy section, and a soft shimmer on the "verified" badge.
- All credentials (years, awards, dates) are placeholder content — feel free to edit `app/about/page.js` to match the doctor's actual record.

---

Built with care.
