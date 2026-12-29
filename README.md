# Trip Planner

## Local development

The Vite development server (`npm run dev`) automatically connects Firebase Auth, Firestore, and Functions to the local emulators. It uses the demo project ID `demo-tripplanner`, so local development does not need production Firebase credentials.

Start the emulators in another terminal (the first run uses `npx` to download Firebase CLI if needed):

```sh
npm run emulators
```

The Emulator UI is available at http://127.0.0.1:4000. The emulator ports are Auth `9099`, Firestore `8080`, and Functions `5001`.

## Production build

Production builds (`npm run build`) connect to the Firebase project configured with these Vite environment variables:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Set these variables in the build environment (for example, GitHub Actions Secrets). Vite embeds `VITE_*` values into the client bundle, so they configure the web app but must not contain private server credentials.
