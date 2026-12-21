# Assignment 18 — Protected profile evidence

The profile screen shows the real signed-in shopper. A guest is sent to the sign-in form. Nothing private is drawn until the server has answered.

## What was built

| Item | Where |
| --- | --- |
| Profile screen with loading, ready and failed views | `src/app/profile.tsx` |
| Display rules: name, initials, date, email, error type (pure functions) | `src/auth/profileRules.ts` |
| Home account icon now opens `/profile` | `src/app/(tabs)/index.tsx` |

## How the screen decides what to show

| Step | What happens |
| --- | --- |
| 1 | Loading view: a spinner and "Checking your session…". No private detail. |
| 2 | `getSession()`. No session means `router.replace('/signup')`. |
| 3 | With a session, `getUser()` asks the server who the user really is. |
| 4 | Only then are name, email, initials and join date drawn. |

| Situation | What the shopper sees | Buttons |
| --- | --- | --- |
| Guest | The sign-in form (never a profile) | none |
| Signed in | Avatar with initials, full name, email, "Member since" | Back to Home |
| No name saved | "Name not set". The initial comes from the email. | Back to Home |
| No date or bad date | "Not available" | Back to Home |
| Server says the session is invalid or expired | "Your session has ended". The dead session is removed from the device. | Sign in |
| No network | "No connection". No old details. | Retry, Back to Home |
| Unknown error | "Something went wrong" | Retry, Sign in, Back to Home |
| Settings missing in `.env` | "Not connected" and the setup message | Back to Home |

| Rule | How |
| --- | --- |
| Metadata is display only | The full name only decides what text to show. It never decides who may do what. A user can edit it. |
| Routing is a convenience | The real protection is the database (grants and RLS). A screen guard only avoids showing the wrong page. |
| No stale details | Retry goes back to the loading view first. After any failure, the earlier user's data is gone. |
| Cleanup | The effect's cleanup stops late answers from changing the screen or navigating after the shopper has left. |

## Tests

| Test | Result |
| --- | --- |
| `npm test` (10 new profile rule tests, 56 in all) | ✅ 56 / 56 |
| Live browser test against the real project (`a18`) | ✅ 28 / 28 |
| `npx tsc --noEmit`, `npm run lint` | ✅ Pass |

| Acceptance case | How it was checked | Result |
| --- | --- | --- |
| A guest taps account and sees the form, with no private UI | A watcher recorded the page text on every change during the redirect. No name, email, date or avatar ever appeared. | ✅ |
| Signing in shows that account's name and email, not a fixed identity | The demo account showed its own name, email, initials and the join date the server holds. A second account showed its own, different name. | ✅ |
| Missing metadata uses a safe fallback | An account with no saved name showed "Name not set" and an initial from its email. | ✅ |
| An invalid session cannot show private details | The server's user request was answered with a 401. The screen said "Your session has ended" and showed no name or email. After that, the profile treated the visitor as a guest. | ✅ |
| Offline shows Retry, and restoring the connection lets it work | Offline: "No connection" with Retry, no details. Retry while still offline failed again. After the connection came back, Retry loaded the profile. | ✅ |

More checks in the same run:

| Check | Result |
| --- | --- |
| Back to Home returns to Home | ✅ |
| Leaving the screen during a slow check (3 s) caused no late redirect, no error and no warning | ✅ |
| Missing settings (a second app instance with blank values) showed "Not connected" and did not crash | ✅ |
| No password or token in any console message or request address | ✅ |
| No write request reached our own tables | ✅ |
| No page errors in any run | ✅ |

## Screenshots

| Real account | Offline with Retry |
| --- | --- |
| ![Profile](../../demo/screenshots/A18-1-profile.png) | ![Offline](../../demo/screenshots/A18-2-offline-retry.png) |

| Invalid session | No name saved |
| --- | --- |
| ![Session ended](../../demo/screenshots/A18-3-session-ended.png) | ![Fallback](../../demo/screenshots/A18-4-fallback.png) |

The accounts in the screenshots are made-up test accounts at `example.com`.

## Notes and limits

- The "invalid session" and "offline" cases were made by changing the answer to one request in the browser. The database was not touched.
- A phone or emulator was not available. Only the web preview ran.
- The profile has no sign-out yet. That comes in Assignment 19, together with keeping the session after a restart. Until then the session lives in memory only.
- The A17 browser test looked for the old placeholder text, "You are signed in". The real profile replaced it, so that one check no longer applies. The A17 sign-in checks still pass on the new screen.
