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
> The moment real configuration is added, Google Sign-In activates.

---

## 2. Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build
```

---

## 3. Firebase setup (the only manual step)

You need a **Firebase project** (free Spark plan is enough). Console:
<https://console.firebase.google.com>

### 3.1 Create the project
1. **Add project** → name it e.g. `portfolio-archive` → continue → Google
   Analytics optional (disable if unsure) → **Create project**.

### 3.2 Enable Google Sign-In
1. **Build → Authentication → Get started**.
2. **Sign-in method → Google → Enable** → set the project support email → **Save**.

### 3.3 Create Firestore
1. **Build → Firestore Database → Create database** → *Production mode* →
   choose a region close to you (e.g. `europe-west1`) → **Enable**.

### 3.4 Create Storage
1. **Build → Storage → Get started** → *Production mode* → region → **Done**.

### 3.5 Register the web app
1. **Project settings (gear) → Your apps → `</>` (Web)** → nickname
   `portfolio-archive-web` → **Register app**.
2. Copy the `firebaseConfig` values into a new file `.env.local`:

```bash
VITE_FIREBASE_API_KEY=AIza…
VITE_FIREBASE_AUTH_DOMAIN=portfolio-archive-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=portfolio-archive-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=portfolio-archive-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abcdef…
```

> Firebase **web API keys are public identifiers, not secrets** — they are meant
> to ship in browser code. Real security comes from the rules below. Never commit
> a service-account JSON or any server key to this repo.

### 3.6 Deploy the security rules (required — this is the real access control)

**Option A — Firebase console (no CLI):**
1. **Firestore → Rules** → replace everything with the contents of
   `firebase/firestore.rules` → **Publish**.
2. **Storage → Rules** → replace with `firebase/storage.rules` → **Publish**.

**Option B — Firebase CLI:**
```bash
npm i -g firebase-tools
firebase login
firebase use --add          # select your project, alias: default
firebase deploy --only firestore:rules,storage:rules
```

### 3.7 Authorised domain
After the site has a public URL: **Authentication → Settings → Authorised
domains → Add domain** → add the hosting domain (e.g. `your-app.vercel.app`).

### 3.8 Verify the restriction
Sign in with `emmanuelrolandpregnon@gmail.com` → vault opens.
Sign in with any other Google account → immediate **“Access restricted”**
screen, the session is revoked, and Firestore/Storage **refuse every read and
write server-side** (try it — the rules are the proof).

---

## 4. Deploy

### 4.1 Vercel (used for this build)
```bash
npm run build
npx vercel --prod            # or connect the repo in vercel.com
```
Set the same `VITE_FIREBASE_*` variables in
**Project Settings → Environment Variables → Production**, then redeploy
(`npx vercel --prod` again) — Vite inlines them at build time.

### 4.2 Firebase Hosting (alternative)
```bash
npm run build
firebase deploy --only hosting
```
`firebase.json` is already configured (`public: dist`, SPA rewrite).

---

## 5. Security model (why this is not security-through-obscurity)

1. **Authentication:** Firebase Auth with Google only. No passwords, no
   registration, no other providers.
2. **Authorisation (backend):** Firestore and Storage rules require
   `request.auth.token.email == 'emmanuelrolandpregnon@gmail.com'` **and**
   `email_verified == true` **and** `request.auth.uid == uid` for every read,
   write and delete. Another signed-in Google account gets `permission-denied`
   from Google's servers regardless of what the browser does.
3. **Client checks** (showing the restricted screen, hiding buttons) are UX
   only — they are never the boundary.
4. **No secrets in the frontend** — only public Firebase web config.
5. **URLs are not authentication** — every private route goes through the auth
   gate; the sitemap is `noindex`.
6. Storage download URLs are unguessable capability links (Firebase's design).
   For this single-owner vault that is the standard trade-off; the files cannot
   be listed or enumerated without passing the rules.

---

## 6. Data model

`projects/{id}` (Firestore)

| Field | Type | Notes |
| --- | --- | --- |
| `ownerUid` | string | must equal signer's uid (rule-enforced) |
| `title` | string | 1–140 chars |
| `category` | enum | the 7 categories in `src/lib/constants.js` |
| `status` | enum | `draft` · `in_progress` · `ready` · `published` |
| `description` | string | ≤ 2000 chars |
| `url` | string | optional http(s) link |
| `coverUrl` / `coverPath` | string/null | Storage `covers/{uid}/…` |
| `attachments[]` | array | `{ name, path, url, size, type }` |
| `archived` | bool | archive flag (soft delete) |
| `createdAt` / `updatedAt` | ISO string | client clock, single owner |

No composite indexes required (one equality filter, sorted client-side).

---

## 7. Project structure

```
portfolio-archive/
├── firebase/                  # security rules (deploy these)
│   ├── firestore.rules
│   ├── storage.rules
│   └── firestore.indexes.json
├── firebase.json              # hosting + rules wiring
├── public/fonts/              # self-hosted Instrument Serif + Inter
├── src/
│   ├── components/            # nav, cards, dialogs, dropzone, states…
│   ├── context/               # Auth, Projects (Firestore), Toasts
│   ├── hooks/                 # reveal, magnetic, count-up, scroll
│   ├── layout/                # RequireAuth gate + AppShell
│   ├── lib/                   # firebase bootstrap, constants, validation
│   ├── pages/                 # Login, Dashboard, Library, Detail, Form, Archive
│   └── styles/                # design tokens, glass, motion
└── .env.example               # copy to .env.local
```

---

## 8. Quality-control checklist

| # | Check | Status |
| --- | --- | --- |
| 1 | Google authentication works | ⏳ pending your Firebase project (code path complete; redirect on mobile, popup on desktop) |
| 2 | Only the authorised Gmail can access | ✅ rules enforce it server-side; UI rejects others |
| 3 | Unauthorised accounts cannot read/write data | ✅ Firestore + Storage rules |
| 4 | Create / edit / delete projects | ✅ implemented |
| 5 | Uploaded files persist | ✅ Firebase Storage (survives refresh, re-login, other devices) |
| 6 | Search + filters | ✅ |
| 7 | Archive + restore + confirmed permanent delete | ✅ |
| 8 | Mobile layout | ✅ mobile-first, safe-area aware |
| 9 | Animations respect reduced motion | ✅ `prefers-reduced-motion` fully honoured |
| 10 | No broken links/buttons | ✅ hash routing, every action wired |
| 11 | No fake data presented as real projects | ✅ empty states, zero seeded content |
| 12 | No credentials in the frontend | ✅ public web config only |

---

## 9. Brand

**PORTFOLIO ARCHIVE** — *by ER Digital*.
Tone: premium · creative · experimental · intelligent · minimal · confident.
