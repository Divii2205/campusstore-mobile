# Assignment 16 — Sign-up and sign-in form evidence

A form for creating an account and signing in. It checks the input on the device. It does not talk to any server yet.

## What was built

| Item | Where |
| --- | --- |
| Form screen with a Sign up / Sign in switch | `src/app/signup.tsx` |
| Form rules (pure functions, easy to test) | `src/auth/validation.ts` |
| Account icon, drawn with Views | `src/components/AccountIcon.tsx` |
| Account button in the Home header | `src/app/(tabs)/index.tsx` |
| Route registered | `src/app/_layout.tsx` |

## Form rules

| Field | Sign up | Sign in |
| --- | --- | --- |
| Full name | Required, spaces trimmed | Not shown |
| Email | Required, trimmed, must look like `name@college.edu` | Same |
| Password | At least 8 characters. Never trimmed or changed. | Only required (no length rule) |
| Confirm password | Must match the password exactly (case counts) | Not shown |

| Behaviour | How it works |
| --- | --- |
| Controlled inputs | Every field is stored in state with `value` and `onChangeText`. |
| Error text | Shown under the field and read out by screen readers (`role="alert"`). Editing a field removes only its own error. |
| Mode switch | Clears both passwords and all errors. The typed email and name stay (they are not secret). |
| Keyboard | Email keyboard for the email field, masked password fields, "next" moves to the next field, "done" submits. The form scrolls on small screens. |
| Valid submit | Shows a local green message only: "Your details look good… connected in the next step." It shows no email and no password, and it does not say the shopper is signed in. |
| Back | Returns to the previous screen, or Home if there is none. |

## Tests

| Test | Result |
| --- | --- |
| `npm test` (form rules, Node's test runner, no device) | ✅ 11 / 11 new tests. 37 / 37 in total with the basket tests. |
| Live browser test (`a16`), phone-size window | ✅ 23 / 23 |

The browser test covers:

| Check | Result |
| --- | --- |
| Home account button opens `/signup` | ✅ |
| Sign-up fields shown. Passwords masked. Email keyboard. | ✅ |
| A blank form shows four errors, all announced as alerts | ✅ |
| Malformed email, 7-character password and a mismatch are each blocked | ✅ |
| Editing a field clears only its own error | ✅ |
| Sign-in mode hides the name and confirmation fields | ✅ |
| Switching modes clears passwords and errors, and keeps the email | ✅ |
| A valid form shows a local message with no email and no password in it | ✅ |
| **No request is sent to the auth service** | ✅ |
| Back returns to Home | ✅ |
| 320 × 480 screen: the form scrolls and the submit button can be fully reached | ✅ |
| No page errors | ✅ |

`npx tsc --noEmit` and `npm run lint` also pass.

## Screenshots

| Valid sign-up form (passwords masked) | Three validation errors at once |
| --- | --- |
| ![Sign-up form](../../demo/screenshots/A16-1-signup-form.png) | ![Validation errors](../../demo/screenshots/A16-2-validation-errors.png) |

## Not tested

- A phone or emulator. The keyboard types (email, next, done) were set but only the web preview ran.
- Real sign-up and sign-in. They come in Assignment 17.
