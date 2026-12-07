import { NextResponse, type NextRequest } from 'next/server';
import { isPrefixedLocale } from './app/i18n/config';

// Tells the root layout which language an address is in, so <html lang> is right on
// /de, /ja and the rest. English addresses carry no prefix and need no header.
export function middleware(request: NextRequest) {
  const first = request.nextUrl.pathname.split('/')[1] ?? '';
  const headers = new Headers(request.headers);

  headers.delete('x-locale');
  if (isPrefixedLocale(first)) headers.set('x-locale', first);

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/(de|ja|fr|ko|es|it)', '/(de|ja|fr|ko|es|it)/:path*'],
};
