import { initializeApp } from "firebase/app";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFunctionsEmulator, getFunctions } from "firebase/functions";

const useEmulators = import.meta.env.DEV;
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID || (useEmulators ? "demo-tripplanner" : undefined);

if (!projectId) {
  throw new Error("Missing required environment variable: VITE_FIREBASE_PROJECT_ID");
}

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || (useEmulators ? "demo-api-key" : undefined),
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || (useEmulators ? `${projectId}.firebaseapp.com` : undefined),
  projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

if (!useEmulators) {
  const requiredKeys = ["apiKey", "authDomain", "storageBucket", "messagingSenderId", "appId"] as const;
  const missingKeys = requiredKeys.filter((key) => !firebaseConfig[key]);
  if (missingKeys.length > 0) {
    throw new Error(`Missing Firebase environment configuration: ${missingKeys.join(", ")}`);
  }
}

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const functions = getFunctions(app);

if (useEmulators) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
}
