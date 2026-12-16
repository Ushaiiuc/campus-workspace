# AI-Assisted Development Log

**Student name / ID:** `<your name and ID>`
**Project:** Campus Workspace, MP5 + MP6 (CSE-2340)

## 1. Task understanding
Extend my earlier Secure Login Portal and Notes app into a React SPA (routes, shared layout, reusable components, shadcn/ui, responsive UI) and connect it to Firebase so that only verified `@ac.bd` users can reach a private dashboard and notes page. Notes live in a single Firestore collection (`notes`) and each user can only access their own documents. Config must come from environment variables, and the app must be deployed and tested.

## 2. AI assistance used
- An AI assistant (Claude) generated the first version of the project structure, components, auth context, Firestore rules and README.
- I used it to explain Firebase concepts (`onAuthStateChanged`, `email_verified` in security rules) and to suggest the folder layout.
- I reviewed, ran and edited the generated code myself. I am responsible for being able to explain every file.

## 3. Implementation decisions
- **AuthContext + `onAuthStateChanged`:** one place for auth state; a `loading` flag prevents a false redirect to `/login` on refresh.
- **`ProtectedRoute` as a layout route:** wraps `/dashboard` and `/notes`, checking authenticated + verified + `@ac.bd`.
- **Register then sign out:** a new user must verify the email before logging in.
- **Domain check in two places:** a regex in the UI (`isInstitutionalEmail`) and a regex in Firestore rules, so the rules still protect data if the UI is bypassed.
- **Query by `userId`, sort on client:** `where("userId","==",uid)` matches the ownership rule; sorting in JavaScript avoids needing a composite index.
- **`serverTimestamp()` for `createdAt`:** rules require `createdAt == request.time`, so clients can't fake dates.
- **Only one collection (`notes`)** and no passwords or tokens in Firestore/localStorage.

## 4. Testing performed
Registration (valid and invalid domain), verification email, login before/after verification, page refresh on private routes, note add/edit/delete, a second account unable to see the first account's notes, sign out and direct URL access, 404 route, mobile layout in browser dev tools, and all of the above again on the deployed site.
`<Edit this list so it matches what you actually tested.>`

## 5. One error investigated and fixed
`<Replace with a real error you hit. Example below.>`

**Problem:** After verifying my email, notes failed with "Missing or insufficient permissions".
**Investigation:** The UI showed me as verified, but Firestore rules read `request.auth.token.email_verified`, which comes from the ID token. The token I was using was issued before verification, so it still said `false`.
**Fix:** After login (and when restoring a session), the app calls `user.reload()` and `user.getIdToken(true)` to refresh the token. Permissions then worked without logging out.

## 6. Personal reflection
`<Write 3 to 5 sentences in your own words: what you learned about React Router, Firebase Auth and security rules; what was hard; what you would improve next.>`
