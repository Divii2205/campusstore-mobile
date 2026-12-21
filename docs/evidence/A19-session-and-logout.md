# Assignment 19 — Session persistence and logout evidence

A signed-in shopper stays signed in after reopening the app. Signing out removes the session, clears the basket and cannot be undone by Back or a link.

## What was built

| Item | Where |
| --- | --- |
| Client keeps the session (AsyncStorage on a phone, the SDK's own storage on the web) | `utils/supabase.ts` |
| Token refresh follows the app state, and the listener is removed on cleanup | `src/auth/autoRefresh.ts`, `src/app/_layout.tsx` |
| Sign out (local scope) that reports what really happened | `src/auth/authService.ts`, `src/auth/authMessages.ts` |
| Sign out button, locked while it runs, honest errors, basket clearing | `src/app/profile.tsx` |
| The profile checks the session again every time it comes back into focus | `src/app/profile.tsx` |
| Notice on the form after a sign-out the server did not hear about | `src/app/signup.tsx` |
| Notes on sessions, baskets and the limits of this setup | [docs/AUTH.md](../AUTH.md) |

## A finding that changed the design

In the SDK version used here, a local sign-out removes the stored session **before** it tells the server. So if the network is down, the device is already signed out, but the SDK still reports an error.

My first version said "you are still signed in" after any error. That would have been false. The browser test showed the stored session was gone. The app now looks at what is really stored after an error:

| Stored session after the error | Result |
| --- | --- |
| Gone | Signed out on this device. The form explains that the server was not reached. |
| Still there | A real failure. The profile says the shopper is still signed in. |

I also fixed a bug from Assignment 18: the profile removed the stored session after **any** error that was not a network error, even a temporary server error. Now only a session the server rejects (401 or 403 and similar) is removed.

## Tests

| Test | Result |
| --- | --- |
| `npm test` (11 new tests: token refresh lifecycle and sign-out results, 67 in all) | ✅ 67 / 67 |
| Live browser test against the real project (`a19`) | ✅ 30 / 30 |
| `npx tsc --noEmit`, `npm run lint` | ✅ Pass |

| Acceptance case | How it was checked | Result |
| --- | --- | --- |
| Sign in, close and reopen, open the profile: the session survives | A new page opened `/profile` directly and showed the same account. The server was asked who the user is first. (On the web, reloading stands in for reopening the app.) | ✅ |
| Sign out sends the shopper to the form, clears the basket, and Back or a link cannot reveal the old profile | The profile went to `/signup`. The cart bar disappeared. Forward, Back and a deep link to `/profile` never showed the old name or email. The stored session was removed. | ✅ |
| A second account shows only the second identity | The second account showed its own name and email. Nothing of the first account was on the screen. | ✅ |
| A failed sign-out shows an error and never claims success. Guest browsing still works. | Real failure (the device could not remove the session): the profile said "still signed in", stayed on the account, and the session stayed stored. Retrying worked. Server unreachable: signed out on this device with an honest notice. | ✅ |

More checks in the same run:

| Check | Result |
| --- | --- |
| Only the SDK's own storage key exists. No password is stored. No "logged in" flag. | ✅ |
| Coming back to the profile checks the session again (the user request count went from 1 to 2) | ✅ |
| Three quick taps on Sign out sent one request, with `scope=local` | ✅ |
| "Signing out…" and a locked button while it runs | ✅ |
| No old profile detail appeared while leaving | ✅ |
| Guest browsing works while signed out, and a basket can be filled | ✅ |
| No token or password in any console message. No write to our own tables. No page errors. | ✅ |

## Screenshots

| Profile with Sign out | A real sign-out failure |
| --- | --- |
| ![Profile](../../demo/screenshots/A19-1-profile-sign-out.png) | ![Failure](../../demo/screenshots/A19-2-signout-failed.png) |

| Second account | Signed out here, server not reached |
| --- | --- |
| ![Second account](../../demo/screenshots/A19-3-second-account.png) | ![Notice](../../demo/screenshots/A19-4-signed-out-here.png) |

The accounts in the screenshots are made-up test accounts at `example.com`.

## Earlier checks on this build

The Assignment 18 browser test was run again on the A19 build and passes **28 / 28**. Sessions now persist in the browser, so the test clears the browser storage when each page opens. Without that, a page that expects to be a guest would find the earlier page's session.

## Not tested

- **AsyncStorage on a phone**, and a real background and foreground cycle. No phone or emulator was available. The refresh logic was tested with fake objects only.
- A full close of the app process. On the web, a fresh page load was used.
- The "real failure" was made by making the browser's storage throw an error. It was not a natural failure.
