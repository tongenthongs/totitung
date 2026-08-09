import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { initializeFirestore, getFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';
import rawFirebaseConfig from '../../firebase-applet-config.json';

const env = (import.meta as any).env || {};

// Tentukan domain penangan auth berdasarkan environment aktif
const resolveAuthDomain = () => {
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    // Jika diakses dari domain web publik (bukan localhost / AI Studio preview)
    if (hostname !== 'localhost' && hostname !== '127.0.0.1' && !hostname.includes('aistudio.google.com')) {
      return hostname;
    }
  }
  return env.VITE_FIREBASE_AUTH_DOMAIN || rawFirebaseConfig.authDomain || "gen-lang-client-0399652335.firebaseapp.com";
};

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || rawFirebaseConfig.apiKey,
  authDomain: resolveAuthDomain(),
  projectId: env.VITE_FIREBASE_PROJECT_ID || rawFirebaseConfig.projectId,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || rawFirebaseConfig.storageBucket,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || rawFirebaseConfig.messagingSenderId,
  appId: env.VITE_FIREBASE_APP_ID || rawFirebaseConfig.appId,
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || rawFirebaseConfig.measurementId
};

export const config = firebaseConfig;

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

let dbInstance;
try {
  const dbId = rawFirebaseConfig.firestoreDatabaseId || '(default)';
  dbInstance = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager()
    }),
    experimentalForceLongPolling: true,
  }, dbId);
} catch (e) {
  const dbId = rawFirebaseConfig.firestoreDatabaseId || '(default)';
  dbInstance = getFirestore(app, dbId);
}

export const db = dbInstance;
export const auth = getAuth(app);
export const messaging = null;

try {
  setPersistence(auth, browserLocalPersistence).catch((err) => {
    console.warn('Firebase setPersistence error:', err);
  });
} catch (e) {
  console.warn('Firebase setPersistence failed:', e);
}

console.log("🔥 Cloud Database Initialized Successfully (Entong Store Auth Domain)");

