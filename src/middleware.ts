import { NextResponse, NextRequest } from 'next/server';
import { updateSession } from './shared/utils/supabase/middleware';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const handleI18nRouting = createMiddleware(routing);

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // 1) i18n 처리
  const i18nResponse = handleI18nRouting(request);

  // 2) OAuth 콜백 경로는 바로 통과
  if (pathname.startsWith('/auth/callback')) {
    return NextResponse.next();
  }

  // 3) API 경로는 locale 고려 없이 바로 통과
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // 4) 공개 경로 (홈, signin, signup)
  const publicPaths = ['/', '/signin', '/signup'];
  const isPublicPath = publicPaths.some((path) => {
    if (path === '/') {
      return pathname === '/' || pathname === '/ko' || pathname === '/en' || pathname === '/jp';
    }
    return pathname.startsWith(path);
  });

  if (isPublicPath) {
    return i18nResponse || NextResponse.next();
  }

  // 5) 보호된 경로는 updateSession으로 처리 (locale 고려)
  return await updateSession(request);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
