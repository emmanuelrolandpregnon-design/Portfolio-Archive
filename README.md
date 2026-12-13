# PORTFOLIO ARCHIVE — by ER Digital

A private, cinematic portfolio vault. Not a public portfolio site — a personal
digital archive where one authorised owner collects, organises, previews,
archives and preserves every portfolio draft and creative project.

**Stack:** React 18 · Vite · Firebase Authentication (Google) · Cloud Firestore ·
Firebase Storage · plain modern CSS (no UI framework) · hand-rolled motion system.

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

> **Honest status:** the app never fakes authentication. While
> `VITE_FIREBASE_*` values are missing, the login screen shows a setup notice
> instead of a working sign-in, and every private route shows a setup screen.
