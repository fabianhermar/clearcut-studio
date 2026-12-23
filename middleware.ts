import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { match } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';
import { locales, defaultLocale, type Locale } from './lib/dictionaries';

function getLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && locales.includes(cookieLocale as Locale)) {
    return cookieLocale as Locale;
  }

  const acceptLanguage = request.headers.get('accept-language')?.trim();
  if (!acceptLanguage || acceptLanguage === '*') {
    return defaultLocale;
  }

  try {
    const rawLanguages = new Negotiator({
      headers: { 'accept-language': acceptLanguage },
    }).languages();

    const validLanguages: string[] = [];
    for (const lang of rawLanguages) {
      const trimmed = lang.trim();
      if (!trimmed || trimmed === '*') {
        continue;
      }
      try {
        const canonical = Intl.getCanonicalLocales(trimmed);
        if (canonical.length > 0) {
          validLanguages.push(canonical[0]);
        }
      } catch {
        // Ignore invalid locale tags
      }
    }

    if (validLanguages.length === 0) {
      return defaultLocale;
    }

    const matched = match(validLanguages, locales, defaultLocale);
    return locales.includes(matched as Locale) ? (matched as Locale) : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/auth') ||
    pathname.startsWith('/monitoring') ||
    pathname.startsWith('/static') ||
    pathname.startsWith('/google-drive-callback') ||
    pathname.startsWith('/offline') ||
    pathname.includes('.')
  ) {
    return;
  }

  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  if (pathnameIsMissingLocale) {
    const locale = getLocale(request);
    const normalizedPath = pathname.replace(/^\/+/, '');
    const suffix = normalizedPath ? `/${normalizedPath}` : '';
    const newUrl = new URL(`/${locale}${suffix}${request.nextUrl.search}`, request.url);
    const response = NextResponse.redirect(newUrl);
    response.cookies.set('NEXT_LOCALE', locale, {
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production',
    });
    return response;
  }

  const pathLocale = pathname.split('/')[1];
  if (locales.includes(pathLocale as any)) {
    const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
    if (cookieLocale !== pathLocale) {
      const response = NextResponse.next();
      response.cookies.set('NEXT_LOCALE', pathLocale, {
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
      });
      return response;
    }
  }
}

export const config = {
  matcher: [
    // Only run on page URLs: skip internal routes, pages without locale and any file (has a dot)
    '/((?!(?:api|auth|monitoring|offline|google-drive-callback|_next|logos|demos|wasm|workers)(?:/|$)|.*\\.).*)',
  ],
};
