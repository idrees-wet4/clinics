import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getAuth } from 'firebase-admin/auth'

let isInitialized = false

function initAdmin() {
  if (getApps().length > 0) return true
  if (isInitialized) return true

  const projectId = process.env.FIREBASE_PROJECT_ID
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!projectId || !clientEmail || !privateKey) {
    return false
  }

  initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
  })

  isInitialized = true
  return true
}

const ready = initAdmin()

export const adminDb = ready ? getFirestore() : null
export const adminAuth = ready ? getAuth() : null
