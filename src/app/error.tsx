'use client';
import { useRouter } from 'next/navigation';
import React, { startTransition, useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error.message);
  }, [error]);

  return (
    <div className="flex h-[calc(100vh-166px)] flex-col items-center justify-center md:h-[calc(100vh-142px)]">
      <h1 className="common-title">페이지 에러가 발생했습니다</h1>
      <p className="mt-5 mb-7">
        <strong>에러 내용 : </strong>
        {error.message}
      </p>
      <button
        onClick={() => {
          startTransition(() => {
            router.refresh();
            reset();
          });
        }}
        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full border px-5 py-2 font-bold transition-colors duration-200"
      >
        다시 시도하기
      </button>
    </div>
  );
}
