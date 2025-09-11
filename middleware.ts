import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Liste der privaten Pfade, die geschützt werden sollen
const protectedRoutes = ['/games', '/settings', '/dashboard'];

// Liste der öffentlichen Pfade, die für eingeloggte User gesperrt sind
const publicRoutes = ['/', '/login', '/signup'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get('better-auth.session_token');

  // Punkt 1: Private Routen schützen
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!sessionToken) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Punkt 2: Öffentliche Routen für eingeloggte User sperren
  if (sessionToken && publicRoutes.some((route) => pathname === route)) {
    // Eingeloggt: Weiterleitung zu /games
    return NextResponse.redirect(new URL('/games', request.url));
  }

  // Standard: Request weiterreichen
  return NextResponse.next();
}

export const config = {
  matcher: ['/games/:path*', '/settings/:path*', '/dashboard/:path*'],
};
