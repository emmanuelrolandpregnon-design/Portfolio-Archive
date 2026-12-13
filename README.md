# PORTFOLIO ARCHIVE — by ER Digital

A private, cinematic portfolio vault. Not a public portfolio site — a personal digital archive where one authorised owner collects, organises, previews, archives and preserves every portfolio draft and creative project.

**Stack:** React 18 · Vite · Firebase Authentication (Google) · Cloud Firestore · Firebase Storage · plain modern CSS (no UI framework) · hand-rolled motion system.

---

## 1. What is included

| Area | State |
| --- | --- |
| Cinematic intro, liquid-glass surfaces, editorial typography, scroll reveals, magnetic buttons, reduced-motion support | ✅ built |
| Google Sign-In, restricted to `emmanuelrolandpregnon@gmail.com` (enforced in security rules, not just the UI) | ✅ built — **needs your Firebase project to activate** |
| Dashboard (stats, recently updated, add button) | ✅ built |
| Library (search + category/status filters, cards) | ✅ built |
| Add / edit form with cover upload, file attachments, validation, progress feedback | ✅ built |
| Project preview (details, cover, link, attachments, edit/archive/delete) | ✅ built |
| Archive + restore + permanent delete with confirmation | ✅ built |
| Firestore + Storage persistence (refresh, re-login, other devices) | ✅ built |
| Mobile-first layout (iPhone safe areas, touch targets, no horizontal overflow) | ✅ built |
| Security rules (Firestore + Storage) | ✅ included in `firebase/` |
| Live deployment | ⏳ **blocked only on your Firebase project existing** (see §4) |

> **Honest status:** the app never fakes authentication. While `VITE_FIREBASE_*` values are missing, the login screen shows a setup notice instead of a working sign-in, and every private route shows a setup screen. The moment real configuration is added, Google Sign-In activates.

---

## 2. Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build
```

Copy `.env.example` → `.env.local` and fill Firebase values (see §4).

---

## 3. Project structure (high level)

- `src/` — React app (pages, components, context, hooks, styles)
- `firebase/` — Firestore + Storage security rules
- `dist/` — production build (generated)
- `qa/` — local QA helpers
- `public/fonts/` — self-hosted fonts

---

## 4. Firebase setup (required for live auth + data)

1. Create a Firebase project.
2. Enable **Google** sign-in in Authentication.
3. Create a web app and copy the config into `.env.local`.
4. Deploy the rules in `firebase/` (`firebase deploy --only firestore:rules,storage`).
5. Restrict the account in rules to `emmanuelrolandpregnon@gmail.com` (already set).

Without this, the app stays in setup mode and never pretends to be signed in.

---

## 5. Deploy

- **Firebase Hosting**: `firebase deploy --only hosting` (after `npm run build`).
- Or any static host that serves `dist/` with SPA fallback.

---

**ER Digital** · Yamoussoukro
