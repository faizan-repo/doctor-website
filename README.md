# Doctor / Clinic Website

Mobile-first clinic website built so a patient with a fever at 8 PM can reach the clinic in one tap.

## Current Status — Step 1 Complete
- **Contact (`/contact`)**: live `Asia/Kolkata` open/closed status banner, `"Emergency?"` jump link, Call Now & WhatsApp buttons, Google Maps iframe (no API key) + Get Directions, weekly hours table highlighting today, and Emergency section (`108`, `112`, nearest hospital).
- **Home (`/`)**: doctor photo placeholder, name, degree, experience, registration number, live IST status line, above-the-fold Call Now & WhatsApp buttons (visible without scrolling at `360×640`), problems treated, quick links, and about section.
- **Services (`/services`)**: 5 separate cards — Fever, Diabetes, Blood Pressure (BP), Thyroid, and Health Checkup — with plain-language summaries, `"When to visit"` cues, and compact Call/WhatsApp actions.
- **Demo safety**: while `isPlaceholder: true` in `client/src/config/clinic.js`, a single-line `"Demo site: placeholder details"` banner is shown and placeholder Call/WhatsApp/hospital phone buttons show an inline `"Demo mode: calling is disabled"` message with no `tel:` or `wa.me` links for fake numbers. (`108` and `112` remain active emergency links.)
- **Planned next**: Step 2 (Appointment booking + simple admin view) and Step 3 (Patient login, prescriptions, reports).

## Tech Stack
- **Step 1 (current)**: React (Vite), Tailwind CSS v4, React Router, `lucide-react`
- **Steps 2–3 (planned)**: Node.js, Express, MongoDB

## Project Structure
```text
doctor-website/
├── AGENTS.md
├── README.md
└── client/
    ├── index.html
    ├── package.json
    ├── vercel.json          # SPA rewrite so /contact & /services refresh without 404
    ├── vite.config.js
    └── src/
        ├── config/clinic.js # Single source of truth (all placeholders marked)
        ├── utils/           # Asia/Kolkata hours helper + node:test suite
        ├── hooks/           # Live IST status refresh hook
        ├── components/      # Layout, DemoBanner, OpenStatusBadge, QuickActions, DoctorAvatar
        └── pages/           # Home, Services, Contact
```

## Local Development
Requires Node.js 20+ (tested on Node `v24.16.0`, npm `11.13.0`).

```bash
# Install dependencies
npm --prefix client install

# Start dev server
npm --prefix client run dev

# Run unit tests (clinicHours in Asia/Kolkata)
npm --prefix client test

# Build static production bundle (outputs to client/dist)
npm --prefix client run build

# Preview production bundle locally
npm --prefix client run preview
```

## Pre-Launch Checklist (Replace All Placeholders)
All clinic details live in **`client/src/config/clinic.js`**. Before going live:

1. **Clinic info**: replace `clinic.name`, `clinic.shortName`, `clinic.tagline`, `clinic.area`.
2. **Doctor details**: replace `doctor.name`, `doctor.degree`, `doctor.specialization`, `doctor.experience`, `doctor.registrationNumber`, `doctor.languages`, `doctor.bio`, and set `doctor.photoUrl` to a verified portrait image.
3. **Contact numbers**: replace `contact.phoneDisplay`, `contact.phoneTel`, and `contact.whatsappNumber` (country code + digits only for `wa.me`).
4. **Clinic hours (`Asia/Kolkata`)**:
   - Update `hours.weekly` using 24-hour `"HH:MM"` strings. Invalid slots (`close <= open`) throw an error intentionally.
   - Use `hours.closedDates` (`'YYYY-MM-DD'` in IST) for holidays or planned leave.
   - Use `hours.temporaryClosureMessage` only during temporary indefinite closures (it overrides the open status and hides `"next opening time"`).
5. **Location & map**: replace `location.addressLine1`, `location.landmark`, `location.cityStatePin`, `location.coordinates`, `location.mapEmbedUrl` (Google Maps iframe URL, no API key required), and `location.directionsUrl`.
6. **Emergency hospital**: replace `emergency.nearestHospital` name, distance note, address, phone, and directions URL. Verify `108` / `112` match your service region.
7. **Services**: review each entry in `services` (titles, descriptions, `"when to visit"` notes, and pre-filled WhatsApp messages).
8. **Turn off demo mode**: set `isPlaceholder: false` in `client/src/config/clinic.js`. This removes the demo banner and activates the `tel:` and `wa.me` links.
9. **Page metadata**: update `<title>` and `<meta name="description">` in `client/index.html`.

## Deploying Step 1 (Static)
### Vercel (recommended)
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing**: [client/vercel.json](client/vercel.json) rewrites all routes to `/index.html`, so refreshing `/contact` or `/services` serves the app instead of returning `404`.

### Other static hosts
- Configure an SPA fallback rewriting unknown paths to `/index.html` (e.g., Netlify `_redirects`: `/* /index.html 200`).

## Before Launch Testing Note
Local checks covered unit tests (`node --test`), `vite build`, and headless mobile/desktop rendering via Playwright. After replacing placeholders and deploying, test on a real phone:
- One-tap **Call Now**, **WhatsApp** (with pre-filled messages), **108**, and **112** handoff
- Exact Google Maps pin and **Get Directions** launch
- Live `"Open now, till ..."` status during clinic hours in IST
