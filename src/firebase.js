import { initializeApp } from 'firebase/app';
import { initializeAuth, inMemoryPersistence } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';

const config = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const configurado = Boolean(config.apiKey && config.projectId && config.appId);
export const demo = !configurado && __DEV__ && process.env.EXPO_PUBLIC_DEMO === 'true';
const app = configurado ? initializeApp(config) : null;
export const db = app ? initializeFirestore(app, { experimentalForceLongPolling: true }) : null;
export const auth = app ? initializeAuth(app, { persistence: inMemoryPersistence }) : null;
