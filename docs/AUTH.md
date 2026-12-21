# Sign-in, sessions and sign-out

How accounts work in CampusStore, in plain words. It was built in Assignments 16 to 19.

## The parts

| Part | File | Job |
| --- | --- | --- |
| Form rules | `src/auth/validation.ts` | Checks name, email, password and confirmation on the device |
| Reading answers | `src/auth/authMessages.ts` | Decides what a Supabase answer means. Only a real session counts as signed in. |
| Auth calls | `src/auth/authService.ts` | `signUp`, `signInWithPassword` and `signOut` (local scope) |
| Profile rules | `src/auth/profileRules.ts` | Name, initials, date and error type for the profile |
| Token refresh | `src/auth/autoRefresh.ts` | Starts and stops token refresh when the app comes to the front or goes to the back |
| Client | `utils/supabase.ts` | One Supabase client with the public URL and publishable key |

## Keeping the session

| Where it runs | Where the session is kept | Who writes it |
| --- | --- | --- |
| Phone (Android, iOS) | AsyncStorage | The Supabase SDK only |
| Web | The browser's localStorage | The Supabase SDK only |

| Rule | How |
| --- | --- |
| No extra storage | The app never writes a token or a password by itself. It also never saves an "is logged in" flag. |
| One key | The browser test found exactly one stored key, the SDK's own `sb-<project>-auth-token`. |
| Truth comes from the SDK | The profile asks `getSession()`, then asks the server with `getUser()`. A stored value is never trusted alone. |
| Closing and reopening | The session is read from storage again. The profile loads for the same account if the network allows. |

## Token refresh on a phone

The SDK cannot see when a phone app goes to the background. The root layout tells it:

| App state | What the app does |
| --- | --- |
| On screen | `startAutoRefresh()` |
| In the background or inactive | `stopAutoRefresh()` |
| Layout removed | The listener is removed and refresh stops |

This logic lives in `src/auth/autoRefresh.ts` and is tested with fake objects. On the web, the browser does this itself.

## Signing out

Sign out uses `supabase.auth.signOut({ scope: 'local' })`. It signs out this device only.

The SDK removes the stored session first. Only then does it tell the server. So after an error, the stored session tells the truth:

| What happened | What the shopper sees |
| --- | --- |
| Everything worked | The form opens. The basket is cleared. |
| The server could not be reached, but the device was signed out | The form opens with a green note: "You are signed out on this device. We could not reach the server to end the session there, so it will end on its own later." The basket is cleared. |
| The device could not remove the session (a real failure) | An error on the profile: "Could not sign you out, so you are still signed in." The shopper stays signed in and can try again. |

While a sign-out runs, the button is locked and shows progress. Extra taps send no second request.

When the shopper signs out, the basket is cleared with `clearCart()`. The next account must not see the last shopper's picks.

## Session storage and basket storage are different

| | Session | Basket |
| --- | --- | --- |
| Kept after the app closes? | Yes, by the SDK | **No.** It is plain memory. |
| Where | AsyncStorage or localStorage | React state in `CartProvider` |
| Cleared on sign out | Yes | Yes |
| Why | A shopper should stay signed in | Saving a basket is a separate feature that is not built |

## What this setup does not do

This is a classroom setup. It is **not** a complete production security solution.

| Limit | What a real product would add |
| --- | --- |
| AsyncStorage is not encrypted | Keep tokens in secure storage (for example the device keychain through Expo SecureStore, with the SDK storage adapter) |
| A rooted or stolen phone can read app storage | Short token lifetimes, device checks and a way to revoke sessions |
| Screen guards only change what is shown | The real protection is the database: grants and row level security. Writes are not granted to anyone here. |
| User metadata (the name) can be edited by the user | Never use it to decide who may do what |
| Test accounts | Keep "Confirm email" on in a real project |

## Testing notes

| Checked | How |
| --- | --- |
| The session survives a fresh page load | Browser test (web uses localStorage) |
| Sign out, basket clearing, account switching, failures | Browser test against the real project |
| App state handling | Unit tests with fake objects |
| AsyncStorage on a phone, and a real background and foreground cycle | **Not tested.** No phone or emulator was available. |
