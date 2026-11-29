# Special December Retreat 2026: GRACE & GLORY
### Gospel Labour Ministry — Official Registration Landing Page

![Retreat Flyer](assets/retreat-flyer.jpg)

An elegant, mobile-first, conversion-focused registration website built for **Gospel Labour Ministry's** annual December retreat themed **"GRACE & GLORY"**, ministering **Apostle Joseph Ibrahim** from **December 24th – 27th, 2026** at `@Upper Room, GLM Auditorium, Off Housing Road, Olora Layout, Adebayo, Ado-Ekiti, Ekiti State, Nigeria`.

---

## 🌟 Key Features

* **Authentic Flyer Design Integration:** Deep crimson velvet, rich burgundy, and radiant gold color aesthetics extracted directly from the official event flyer.
* **Mobile-First UX:** Tailored specifically for visitors clicking in from WhatsApp broadcasts and social links, featuring high-contrast typography, large touch targets, and zero horizontal shifting.
* **Custom In-Site Registration Form:** No third-party Google Forms embeds or redirects. Clean, native HTML5 form inputs with live validation, accessible focus states, and inline error indicators.
* **Smart Conditional Fields:**
  * Choosing **Student** dynamically reveals **Department** and **School Name**.
  * Choosing **Working** dynamically reveals **Parastatal / Sector** and **Workplace Name**.
* **Direct Google Sheets Integration:** Real-time data transmission to the Google Apps Script Web App endpoint, appending registrations directly to the church's master attendee spreadsheet.
* **Reliable Submission Confirmation:** Uses a non-preflighted `text/plain` payload strategy to eliminate CORS preflight rejection while delivering verified `{ success: true, message: "Registration received" }` confirmation modals.
* **Flyer Lightbox Modal:** Allows participants to inspect the full retreat flyer in high resolution.
* **Venue & Logistics Information:** Clear directions to GLM Auditorium in Ado-Ekiti, along with accommodation and feeding guidance.
* **Event FAQs:** Expandable accordion addressing questions regarding feeding, lodging, cost, and packing essentials.

---

## 📊 Google Sheets API & Data Schema

Submissions are transmitted directly to the configured Google Apps Script Web App:
```
https://script.google.com/macros/s/AKfycbzCS1zoK0Gnhw-QoziTKKoQDlOI-Xns1luGy2fdCelf5uy-SXS1hT8ZQSbHCacDYlxT/exec
```

### Submitted Payload Specification:
```json
{
  "fullName": "Samuel Adeyemi",
  "gender": "Male",
  "phone": "+2348012345678",
  "email": "samuel@example.com",
  "address": "15, Adebayo Road, Ado-Ekiti, Ekiti State",
  "schoolOrWork": "Student",
  "departmentOrParastatal": "Computer Science",
  "schoolOrWorkName": "Ekiti State University",
  "pastorName": "Pastor Emmanuel",
  "invitedBy": "Brother John"
}
```

---

## 🚀 Running Locally

No complex dependencies or build steps are required. You can preview the website instantly:

### Option 1: Direct File
Simply open `index.html` in any modern web browser.

### Option 2: Local Server
```bash
# Using Node / npx
npx serve .

# Or using Python 3
python -m http.server 8000
```
Open [http://localhost:3000](http://localhost:3000) or [http://localhost:8000](http://localhost:8000).

---

## 🌐 Deployment

### GitHub Pages (Automated)
This repository includes a ready-to-run GitHub Actions workflow (`.github/workflows/deploy.yml`).
1. In your GitHub repository settings, navigate to **Pages**.
2. Under **Build and deployment > Source**, select **GitHub Actions**.
3. Every push to `main` will automatically build and publish the live site.

### Vercel / Netlify
1. Connect this repository to your Vercel or Netlify account.
2. Leave build settings as default (Framework: Other / Static, Output Directory: `./`).
3. Deploy!

---

## 🏛️ Event Details Summary

* **Host Ministry:** Gospel Labour Ministry (GLM)
* **Theme:** GRACE & GLORY
* **Speaker:** Apostle Joseph Ibrahim
* **Dates:** December 24th – 27th, 2026
* **Venue:** @Upper Room, GLM Auditorium, Off Housing Road, Olora Layout, Adebayo, Ado-Ekiti, Ekiti State, Nigeria.
* **Admission:** 100% Free (Complimentary accommodation and feeding provided).

---

© 2026 Gospel Labour Ministry. All rights reserved.
