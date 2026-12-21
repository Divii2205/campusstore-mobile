# Assignment 17 — Supabase Auth evidence

The form now creates accounts and signs people in through Supabase Auth. Only a real session counts as signed in.

## What was built

| Item | Where |
| --- | --- |
| Calls to Supabase Auth (`signUp` with `options.data.full_name`, `signInWithPassword`) | `src/auth/authService.ts` |
| What an answer means, and the plain message for each error | `src/auth/authMessages.ts` |
| Pending state, duplicate-submit guard, error banner, redirect | `src/app/signup.tsx` |
| Temporary profile placeholder (opens only with a real session) | `src/app/profile.tsx` |

The app uses the same `utils/supabase.ts` client and public settings as Assignment 10. A missing setting gives a readable message. No secret key is in the app.

## How a response is read

| Response from Supabase | What the app does |
| --- | --- |
| An error | Shows a short message on the form. No navigation. |
| A user **and** a session with an access token | Signed in. Passwords are cleared. `router.replace('/profile')`. |
| A user but **no session** (sign-up that needs email confirmation) | Shows "Account created. Check your email… You are not signed in yet." Stays on the form. Passwords cleared. |
| A user with no identities (address already used) | Shows "An account with this email already exists." |
| Anything else | Shows a general error. |

A user object is not a session. Only a response with an access token counts.

| Safety rule | How |
| --- | --- |
| Passwords | Sent to the Auth service only. Never stored in our tables, never logged, never kept in state after a success. |
| Tokens | Checked for, never copied, shown or logged. |
| Duplicate taps | A ref blocks a second call at once. The button is disabled and the inputs are locked while a request runs. |
| Error text | Never repeats the email, the password or raw server text. |
| Guests | `/profile` asks Supabase for a session. With none, it sends the visitor to `/signup`. |

## Tests

| Test | Result |
| --- | --- |
| `npm test` (9 new answer-reading tests, 46 in all) | ✅ 46 / 46 |
| Live browser test against the real project (`a17`) | ✅ 26 / 26 |
| `npx tsc --noEmit`, `npm run lint` | ✅ Pass |

| Acceptance case | How it was checked | Result |
| --- | --- | --- |
| A new account is created and a valid session opens the profile | A new account was made through the form. It signed in and `/profile` opened. The account was then signed in again from a script, and its metadata held `full_name`. | ✅ |
| Wrong password shows an error and does not navigate | Made-up address, wrong password: "The email or password is not correct." Stays on `/signup`. | ✅ |
| Offline shows an error and does not navigate | All Auth calls were blocked: "Could not reach the server." | ✅ |
| Repeated presses while pending send one request | Five rapid submit attempts (clicks and Enter) gave exactly **1** sign-in request. "Signing in…" and a disabled button showed. | ✅ |
| A response without a session never opens the profile | A sign-up answer with a user and no session (faked) showed the confirmation message and stayed on the form. A guest who opened `/profile` was sent back to `/signup`. | ✅ |
| No credential or token in logs or screenshots | No password or token in any console message or request address. The password appears only in the body of the `/auth/v1` request. The test account email is hidden in the video and the screenshots. | ✅ |

More checks in the same run: sign-up sends the trimmed full name as metadata; the error banner disappears when a field is edited; after a failed attempt the button works again; no write request reached our own tables.

Test accounts were made with made-up names and random passwords. The passwords are only in the local, git-ignored `.env`. Turn **Confirm email** back on in Supabase when the assignments are done.

## Screenshots

| Wrong password | Signed in (profile placeholder) |
| --- | --- |
| ![Wrong password](../../demo/screenshots/A17-1-wrong-password.png) | ![Signed in](../../demo/screenshots/A17-2-signed-in.png) |

| Waiting for the server (email hidden) | Sign-up with no session |
| --- | --- |
| ![Pending](../../demo/screenshots/A17-3-pending.png) | ![No session](../../demo/screenshots/A17-4-no-session.png) |

## Not tested or not done

- **Dashboard screenshot.** The brief asks for the new account to appear in the Supabase Auth dashboard. I cannot open your dashboard. Open Authentication, Users and take a screenshot of the test accounts, and hide the emails.
- The "no session" answer was faked in the browser test, because Confirm email is off. It was seen for real earlier: with Confirm email on, a sign-up returned a user and no session.
- A phone or emulator. Only the web preview ran.
- A missing `.env` on this screen. The same message was tested on Home in Assignment 9.
- Browser test A16 now fails its "local message" checks on purpose, because A17 replaced that message with real calls. The A16 rule tests still pass.
