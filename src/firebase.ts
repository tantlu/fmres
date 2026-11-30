import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, collection, type Firestore } from 'firebase/firestore';
import { getAuth, type Auth } from 'firebase/auth';

const getGlobal = (key: string) => {
  if (typeof window !== 'undefined') return (window as unknown as Record<string, unknown>)[key];
  return undefined;
};

export const checkIsSandbox = () => typeof getGlobal('__firebase_config') !== 'undefined';

const YOUR_FIREBASE_CONFIG = {
  apiKey: (import.meta.env.VITE_FIREBASE_API_KEY as string) || '',
  authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string) || '',
  projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID as string) || '',
  storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string) || '',
  messagingSenderId: (import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string) || '',
  appId: (import.meta.env.VITE_FIREBASE_APP_ID as string) || '',
  measurementId: (import.meta.env.VITE_FIREBASE_MEASUREMENT_ID as string) || ''
};

const sandboxConfig = getGlobal('__firebase_config');
const firebaseConfig = checkIsSandbox() && typeof sandboxConfig === 'string' ? JSON.parse(sandboxConfig) : YOUR_FIREBASE_CONFIG;

export const isFirebaseConfigured = Boolean(firebaseConfig?.apiKey && firebaseConfig?.projectId);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (e) {
    console.warn('Firebase initialization skipped:', e);
    app = null;
    auth = null;
    db = null;
  }
}

export { app, auth, db };

const globalAppId = getGlobal('__app_id');
export const appId: string = typeof globalAppId === 'string' ? globalAppId : 'default-app-id';

export const getCollectionRef = () => {
  if (!db) return null;
  if (checkIsSandbox()) {
    return collection(db, 'artifacts', appId, 'public', 'data', 'fm_resources_v1');
  }
  return collection(db, 'fm_resources_v1');
};