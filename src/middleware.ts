import { NextResponse, type NextRequest } from 'next/server';
import { isLocale, localeCookieName } from '@/i18n/config';
import { negotiateLocale } from '@/i18n/negotiate';

/**
 * Every page lives under a locale segment (`/en/...`, `/ar/...`). Requests
 * without one are redirected using, in order: the remembered language cookie,
 * the browser's Accept-Language header, then the default locale.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segment = pathname.split('/')[1] ?? '';

  if (isLocale(segment)) {
    return NextResponse.next();
  }

  const remembered = request.cookies.get(localeCookieName)?.value;
  const locale = remembered && isLocale(remembered) ? remembered : negotiateLocale(request.headers.get('accept-language'));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
