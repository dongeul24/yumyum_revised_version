'use client';
import { useRouter, useParams } from 'next/navigation';
import React, { startTransition, useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  useEffect(() => {
    console.error(error.message);
  }, [error]);

  const handleRetry = () => {
    startTransition(() => {
      // 현재 locale을 유지하면서 페이지 새로고침
      router.push(`/${locale}/todaysmeal`);
      reset();
    });
  };

  return (
    <div className="flex h-[calc(100vh-166px)] flex-col items-center justify-center md:h-[calc(100vh-142px)]">
      <h1 className="common-title">오늘의 식단 페이지 에러</h1>
      <p className="mt-5 mb-7">
        <strong>에러 내용 : </strong>
        {error.message}
      </p>
      <button onClick={handleRetry} className="border-primary text-primary rounded-full border px-5 py-2 font-bold">
        다시 시도하기
      </button>
    </div>
  );
}
