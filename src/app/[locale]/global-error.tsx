'use client';

const GlobalError = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {
  return (
    <html>
      <body className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 p-4">
        <div className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow-lg">
          <div className="mb-6">
            <svg
              className="text-primary mx-auto mb-4 h-16 w-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <h2 className="mb-2 text-2xl font-bold text-gray-800">문제가 발생했습니다😱</h2>
            <p className="mb-6 text-gray-600">에러 내용 : {error.message}</p>
          </div>
          <button onClick={() => reset()} className="bg-primary rounded-md px-6 py-2 font-semibold text-white">
            다시 시도하기
          </button>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
