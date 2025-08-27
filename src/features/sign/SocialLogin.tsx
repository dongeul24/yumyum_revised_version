'use client';

import Image from 'next/image';
import useSocialLogin from '@/shared/hooks/useSocialLogin';

const SocialLogin = () => {
  const { handleGoogleLogin, handleGithubLogin } = useSocialLogin();

  return (
    <>
      <button
        type="button"
        onClick={handleGoogleLogin}
        className="border-softly my-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border py-2"
      >
        <p className="max-w-7">
          <Image src="/img/signin/logo_google.svg" alt="구글 로고" width={24} height={24} />
        </p>
        <strong>구글 로그인</strong>
      </button>
      <button
        type="button"
        onClick={handleGithubLogin}
        className="my-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border py-2"
      >
        <p className="max-w-7">
          <Image src="/img/signin/logo_github.svg" alt="깃허브 로고" width={24} height={24} />
        </p>
        <strong>깃허브 로그인</strong>
      </button>
    </>
  );
};

export default SocialLogin;
