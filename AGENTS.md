# Doctor / Clinic Website

## Goal
Mobile-first site. A patient with a fever at 8 PM must reach the clinic in one tap.

## Stack
MongoDB, Express, React (Vite), Node. Tailwind CSS.

## Pages
1. Home: doctor photo, degree, experience, problems treated. Trust within 10 seconds.
2. Services: separate cards for fever, diabetes, BP, thyroid, health checkup.
3. Appointment: pick date, pick free slot, confirm.
4. Patient login: own prescriptions and reports, viewable on phone.
5. Contact (most important):
   - "Open now, till 9 PM" status at the top, computed in Asia/Kolkata
   - Large Call Now button (`tel:`), WhatsApp button (`wa.me`)
   - Embedded map with the exact pin, Get Directions button
   - Emergency: nearest hospital, ambulance 108, emergency 112

## Rules
- Clinic name, doctor details, phone, hours and location live in one config file.
- Never invent doctor details; use clearly marked placeholders.
- The server blocks double booking (unique index on doctor + date + slot).
- Patients can access only their own records; check this on every API route.
- Hash passwords, keep secrets in `.env`, keep report files private.
- Use fake patient data during development.

## Build order
1. Contact, Home, Services (static, deployable)
2. Appointment booking with a simple admin view
3. Patient login, prescriptions, reports

## Way of working
- Plan first and wait for approval before large changes.
- One feature at a time; test on a 360px screen; commit after each.
- Report what was tested and what was not.
