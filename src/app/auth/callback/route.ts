import { createClient } from '@/shared/utils/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const locale = searchParams.get('locale') || 'ko'; // locale 파라미터 추출

  const next = searchParams.get('next') ?? '/';

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const forwardedHost = request.headers.get('x-forwarded-host');
      const isLocalEnv = process.env.NODE_ENV === 'development';

      // locale을 포함한 리다이렉트 URL 생성
      const redirectUrl = isLocalEnv
        ? `${origin}/${locale}${next}`
        : forwardedHost
          ? `https://${forwardedHost}/${locale}${next}`
          : `${origin}/${locale}${next}`;

      console.log('✅ 인증 성공, 리다이렉트:', redirectUrl);
      return NextResponse.redirect(redirectUrl);
    }
  }

  // 에러 시에도 locale을 포함한 경로로 리다이렉트
  const errorRedirectUrl = `${origin}/${locale}/signin?error=auth_failed`;
  console.log('❌ 인증 실패, 에러 페이지로 리다이렉트:', errorRedirectUrl);
  return NextResponse.redirect(errorRedirectUrl);
}
