import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Liste der privaten Pfade, die geschützt werden sollen
const protectedRoutes = ['/games'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Prüfe, ob die Route geschützt ist
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    // Prüfe, ob das better-auth Session-Cookie existiert
    const sessionToken = request.cookies.get('better-auth.session_token');
    if (!sessionToken) {
      // Kein Token: Weiterleitung zur Login-Seite
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Standard: Request weiterreichen
  return NextResponse.next();
}

export const config = {
  matcher: ['/games'],
};
