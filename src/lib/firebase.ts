import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

let app: ReturnType<typeof initializeApp> | null = null

function getApp() {
  if (typeof window === 'undefined') return null
  if (app) return app
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
    return app
  } catch {
    return null
  }
}

export function getFirebaseAuth() {
  const a = getApp()
  return a ? getAuth(a) : null
}

export function getFirebaseDb() {
  const a = getApp()
  return a ? getFirestore(a) : null
}
