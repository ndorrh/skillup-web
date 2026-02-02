import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    // Check for admin session cookie
    const session = request.cookies.get('admin_session')

    // If attempting to access dashboard without session, redirect to login
    if (request.nextUrl.pathname.startsWith('/admin/dashboard') && !session) {
        return NextResponse.redirect(new URL('/admin/login', request.url))
    }

    // If attempting to access login WITH session, redirect to dashboard
    if (request.nextUrl.pathname.startsWith('/admin/login') && session) {
        return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: '/admin/:path*',
}
