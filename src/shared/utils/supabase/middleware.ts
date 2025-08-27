import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function updateSession(request: NextRequest) {
  const supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // 보호된 경로에 접근하려 할 때 locale을 고려하여 signin으로 리다이렉트
    if (request.nextUrl.pathname.includes('/calendar') || request.nextUrl.pathname.includes('/todaysmeal')) {
      // locale 추출 (/ko/calendar → ko)
      const match = request.nextUrl.pathname.match(/^\/(ko|en|jp)/);
      const locale = match ? match[1] : 'ko';

      const redirectUrl = new URL(`/${locale}/signin`, request.url);
      console.log('❌ 인증 실패, locale 고려하여 리다이렉트:', redirectUrl.toString());
      return NextResponse.redirect(redirectUrl);
    }
  } else {
    // 로그인된 사용자가 signin/signup 페이지에 접근할 때
    if (['/signin', '/signup'].some((path) => request.nextUrl.pathname.includes(path))) {
      // locale 추출하여 홈으로 리다이렉트
      const match = request.nextUrl.pathname.match(/^\/(ko|en|jp)/);
      const locale = match ? match[1] : 'ko';

      const redirectUrl = new URL(`/${locale}`, request.url);
      console.log('✅ 로그인된 사용자, 홈으로 리다이렉트:', redirectUrl.toString());
      return NextResponse.redirect(redirectUrl);
    }
    return NextResponse.next();
  }

  return supabaseResponse;
}
