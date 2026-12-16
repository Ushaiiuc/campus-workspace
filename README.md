# Campus Workspace (MP5 + MP6)
**Student:** Usha Araf (ID: C253111) · **GitHub profile:** https://github.com/Ushaiiuc

- **Live site:** https://campus-workspace-bay.vercel.app
- **GitHub repository:** https://github.com/Ushaiiuc/campus-workspace
**CSE-2340 Software Development I, International Islamic University Chittagong**

Campus Workspace is a React single-page application where students sign in with a verified institutional email (`@ac.bd`) and manage private notes. It extends the earlier **Secure Login Portal and Notes** project: the login/notes ideas from that work are now organised as a routed SPA, backed by Firebase Authentication and Cloud Firestore.

- **Live site:** `<paste your deployed URL here>`
- **GitHub:** `<paste your repository URL here>`

## Features

**MP5, React SPA**
- Vite + React, React Router routes: `/` (Home), `/login`, `/register`, `/dashboard`, `/notes`, and `*` (Not found)
- Shared `Layout` with responsive `Navbar` (active-page highlighting, mobile menu, user email, sign out)
- Reusable components: `Navbar`, `PageHeading`, `SummaryCard`, `NoteForm`, `NoteItem`, `ProtectedRoute`
- Props for data/handlers, React state for form and UI behaviour
- shadcn/ui components used: `Button`, `Card`, `Input`, `Label`, `Textarea`, `Alert`, `Dialog`
- Responsive on mobile and desktop (Tailwind CSS)

**MP6, Firebase**
- Email/password registration and login; only `@ac.bd` (and subdomains such as `@iiuc.ac.bd`) accepted, checked in the UI and in Firestore rules
- Email verification sent on registration; unverified users cannot enter the workspace (with a "resend" option)
- Optional Google sign-in applying the same domain and verified-email checks
- Auth state tracked with `onAuthStateChanged`, so refreshing does not sign out a valid user
- `/dashboard` and `/notes` protected; unauthenticated users are redirected to `/login`; sign out blocks private pages
- One Firestore collection, `notes`, with fields `title`, `content`, `userId`, `createdAt` (Timestamp)
- Create, list (live), edit and delete notes, restricted to the owner's UID
- Firestore Security Rules in `firestore.rules`
- Firebase config in environment variables (`.env.example` provided)
- No passwords or tokens are stored in Firestore or localStorage

## Project structure

```
src/
  components/      Layout, Navbar, ProtectedRoute, PageHeading, SummaryCard, NoteForm, NoteItem
  components/ui/   shadcn/ui components (button, card, input, label, textarea, alert, dialog)
  context/         AuthContext (auth state + actions)
  hooks/           useNotes (live Firestore query)
  lib/             firebase.js, utils.js (domain check), errors.js
  pages/           Home, Login, Register, Dashboard, Notes, NotFound
firestore.rules    Security rules
.env.example       Environment variable placeholders
```

## Installation

Requires Node.js 18+.

```bash
npm install
cp .env.example .env     # then fill in your Firebase values
npm run dev              # http://localhost:5173
npm run build            # production build in dist/
```

## Environment variables

Create `.env` (never commit it) using the keys in `.env.example`:

```
VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID,
VITE_FIREBASE_STORAGE_BUCKET, VITE_FIREBASE_MESSAGING_SENDER_ID, VITE_FIREBASE_APP_ID
```

On your hosting provider (Vercel/Netlify), add the same variables in the project settings **before** building.

## Firebase configuration

1. Go to the [Firebase console](https://console.firebase.google.com) and create a project.
2. **Add a Web app** (`</>`), and copy the config values into `.env`.
3. **Authentication > Sign-in method:** enable **Email/Password** (and **Google** if you want the optional login).
4. **Authentication > Settings > Authorized domains:** add your deployed domain (e.g. `your-app.vercel.app`).
5. **Firestore Database:** create a database (production mode). The `notes` collection is created automatically when the first note is saved.
6. **Firestore > Rules:** paste the contents of `firestore.rules` and click **Publish**.

## Firestore rules

See `firestore.rules`. Every operation on `notes` requires:
1. a signed-in user,
2. `email_verified == true`,
3. an email ending in `@ac.bd` (including subdomains),
4. ownership: `resource.data.userId == request.auth.uid` (and on create, `userId == request.auth.uid`).

Writes also validate the field set (`title`, `content`, `userId`, `createdAt`), types and lengths; `userId` and `createdAt` cannot be changed on update. All other paths are denied.

## Deployment (Vercel example)

1. Push the project to GitHub (`.env` is git-ignored).
2. Import the repo on [vercel.com](https://vercel.com); framework preset **Vite**.
3. Add the six `VITE_FIREBASE_*` environment variables.
4. Deploy. `vercel.json` rewrites all paths to `index.html` so routes like `/notes` work on refresh.
   (Netlify: `public/_redirects` does the same. Firebase Hosting: `firebase.json` already has the rewrite; run `npm run build` then `firebase deploy`.)
5. Add the live domain to Firebase **Authorized domains**.

## Testing checklist (on the live site)

- [ ] Register with a non-`@ac.bd` email is rejected
- [ ] Register with an `@ac.bd` email sends a verification email
- [ ] Login before verifying is blocked, with a resend option
- [ ] Login after verifying opens the dashboard
- [ ] Refresh on `/dashboard` and `/notes` keeps you signed in
- [ ] Add, edit and delete notes; a second account cannot see them
- [ ] Sign out, then opening `/notes` redirects to `/login`
- [ ] Unknown URL shows the 404 page
