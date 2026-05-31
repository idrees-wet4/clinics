import { NextResponse } from 'next/server'
import { createSessionCookie, clearSessionCookie } from '@/lib/session'

export async function POST(request: Request) {
  try {
    const { idToken } = await request.json()
    if (!idToken) {
      return NextResponse.json({ error: 'idToken مطلوب' }, { status: 400 })
    }

    const sessionCookie = await createSessionCookie(idToken)

    const response = NextResponse.json({ success: true })
    response.cookies.set('session', sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 5,
      path: '/',
    })

    return response
  } catch {
    return NextResponse.json({ error: 'فشل إنشاء الجلسة' }, { status: 401 })
  }
}

export async function DELETE() {
  await clearSessionCookie()
  return NextResponse.json({ success: true })
}
