# Special December Retreat 2026: GRACE & GLORY
### Gospel Labour Ministry — Official Registration Landing Page

![Retreat Flyer](assets/retreat-flyer.jpg)

An elegant, mobile-first registration website for **Gospel Labour Ministry's** annual December retreat themed **"GRACE & GLORY"**, ministering **Apostle Joseph Ibrahim** from **December 24th – 27th, 2026** at `@Upper Room, GLM Auditorium, Off Housing Road, Olora Layout, Adebayo, Ado-Ekiti, Ekiti State, Nigeria`.

---

## 🌟 Key Features

* **Official Brand Language:** Designed in alignment with the official Gospel Labour Ministry website aesthetic — clean, high-contrast typography, generous spacing, brand red elements, and official church logo.
* **Flyer-First Visual Hierarchy:** On mobile, the official retreat flyer leads the hierarchy directly after the church header. On desktop, the flyer is anchored prominently on the left-hand side.
* **Custom In-Site Registration Form:** No third-party Google Forms embeds or redirects. Clean, native HTML5 form inputs with live validation, accessible focus states, and inline error indicators.
* **Smart Conditional Fields:**
  * Choosing **Student** dynamically reveals **Department** and **School Name**.
  * Choosing **Working** dynamically reveals **Parastatal / Sector** and **Workplace Name**.
* **Direct Google Sheets Integration:** Real-time data transmission to the Google Apps Script Web App endpoint, appending registrations directly to the church's master attendee spreadsheet.
* **Reliable Submission Confirmation:** Uses non-preflighted `text/plain` payload strategy to eliminate CORS preflight rejection while delivering verified `{ success: true, message: "Registration received" }` confirmation modals.
* **Flyer Lightbox Modal:** Allows participants to inspect the full retreat flyer in high resolution.
* **Event Schedule & Venue Details:** Detailed session schedule and directions with Google Maps link.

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

Open `index.html` in any modern web browser or run:
```bash
npx serve .
```

---

## 🏛️ Event Details Summary

* **Host Ministry:** Gospel Labour Ministry (GLM)
* **Tagline:** Bigger. Stronger. Faster
* **Theme:** GRACE & GLORY
* **Speaker:** Apostle Joseph Ibrahim
* **Dates:** December 24th – 27th, 2026
* **Schedule:** Thursday: 4PM (evening only), Friday and Saturday: Morning, Afternoon, and Evening Sessions, Sunday: 8AM
* **Venue:** @Upper Room, GLM Auditorium, Off Housing Road, Olora Layout, Adebayo, Ado-Ekiti, Ekiti State, Nigeria.

---

© 2026 Gospel Labour Ministry. All rights reserved.
