# React Firebase Auth Starter

This project is a lightweight React + Vite starter tailored for future apps that need Firebase authentication quickly.

## Included features

- Email/password sign in and sign up
- Google OAuth sign in
- Forgot password flow
- Change password flow for signed-in users
- Single-page auth experience with UI separated into reusable components

## Project structure

- [src/components/AuthPage.jsx](src/components/AuthPage.jsx) — main auth screen and state handling
- [src/components/AuthForm.jsx](src/components/AuthForm.jsx) — sign in / sign up form UI
- [src/components/PasswordResetPanel.jsx](src/components/PasswordResetPanel.jsx) — password reset UI
- [src/firebase/authService.js](src/firebase/authService.js) — Firebase auth service methods
- [src/firebase/firebase.js](src/firebase/firebase.js) — Firebase initialization

## Setup

1. Copy [.env.local.example](.env.local.example) to `.env`
2. Fill in your Firebase client credentials:
   - `VITE_PUBLIC_FIREBASE_API_KEY`
   - `VITE_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `VITE_PUBLIC_FIREBASE_PROJECT_ID`
   - `VITE_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `VITE_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_PUBLIC_FIREBASE_APP_ID`
   - `VITE_PUBLIC_FIREBASE_MEASUREMENT_ID`
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Firebase configuration notes

To use the authentication flows for real, enable the following in your Firebase project:

- Authentication
- Email/password sign-in
- Google provider
- Password reset emails

## Verification

The project includes a basic test for the auth screen:

```bash
npm test -- --run
```
