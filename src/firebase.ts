import { initializeApp, getApp, getApps } from 'firebase/app'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'AIzaSyCiOqTRbJs-JUEUdqzX-Spvym7U8_zm2CI',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'greencourt-18b53.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'greencourt-18b53',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'greencourt-18b53.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '946098911265',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '1:946098911265:web:d7a9611acda987ca214b60',
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp()
export const db = getFirestore(app)

const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')

if (isLocalHost) {
  try {
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  } catch {
    // Firestore emulator connection may already be active.
  }
}
