import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const protectedPaths = ['/admin']
const publicPaths = ['/admin/login']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p))
  const isPublic = publicPaths.some((p) => pathname.startsWith(p))

  if (!isProtected) return NextResponse.next()

  const sessionCookie = request.cookies.get('session')?.value

  if (!sessionCookie && !isPublic) {
    const loginUrl = new URL('/admin/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
