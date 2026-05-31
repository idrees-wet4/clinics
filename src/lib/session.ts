import { cookies } from 'next/headers'
import { adminAuth } from './firebase-admin'

const SESSION_COOKIE_NAME = 'session'

export async function createSessionCookie(idToken: string): Promise<string> {
  if (!adminAuth) throw new Error('Firebase Admin غير مهيأ')
  const expiresIn = 60 * 60 * 24 * 5 * 1000
  return adminAuth.createSessionCookie(idToken, { expiresIn })
}

export async function verifySession(): Promise<{ uid: string; email?: string } | null> {
  if (!adminAuth) return null
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value
    if (!sessionCookie) return null

    const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true)
    return { uid: decodedClaims.uid, email: decodedClaims.email }
  } catch {
    return null
  }
}

export async function clearSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  })
}
