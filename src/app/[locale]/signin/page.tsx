import SignForm from '@/features/sign/SignForm';
import SocialLogin from '@/features/sign/SocialLogin';

const Signin = () => {
  return (
    <div className="flex h-[calc(100vh-166px)] flex-col justify-center md:h-[calc(100vh-142px)]">
      <h1 className="common-title">로그인</h1>
      <div className="border-softly mx-5 rounded-xl border p-[30px] shadow-md md:mx-auto md:w-full md:max-w-[500px]">
        <SignForm isLoginMode={true} />
        <SocialLogin />
      </div>
    </div>
  );
};

export default Signin;
