import SignForm from '@/features/sign/SignForm';

const Signup = () => {
  return (
    <div className="flex h-[calc(100vh-166px)] flex-col justify-center md:h-[calc(100vh-142px)]">
      <h1 className="common-title">회원가입</h1>
      <div className="border-softly mx-5 rounded-xl border p-[30px] shadow-md md:mx-auto md:w-full md:max-w-[500px]">
        <SignForm isLoginMode={false} />
      </div>
    </div>
  );
};

export default Signup;
