'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { IoMdLogIn } from 'react-icons/io';
import { IoIosMenu, IoMdClose } from 'react-icons/io';
import { Link as I18nLink } from '@/i18n/navigation';
import MyPageModal from '@/features/mypage/MyPageModal';
import useAuthStore from '@/store/authStore';
import useAuthListener from '@/shared/hooks/useAuthListener';
import { handleLogout } from '@/app/[locale]/signin/actions';
import UserMenu from './UserMenu';
import MobileMenu from './MobileMenu';
import LocaleSwitcher from './LocaleSwitcher';

const HeaderClient = () => {
  const { isLogin, logOut } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('header');

  useAuthListener();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleClientLogout = async () => {
    await handleLogout();
    logOut();
    window.location.href = '/';
  };

  return (
    <>
      {/* 데스크톱 메뉴 */}
      <div className="hidden items-center gap-4 md:flex">
        {/* 로그인/사용자 메뉴 */}
        {!isLogin ? (
          <I18nLink href="/signin" className="hover:text-primary flex items-center gap-2 transition-colors">
            <IoMdLogIn className="mb-[2px]" />
            {t('login')}
          </I18nLink>
        ) : (
          <UserMenu onOpenMyPage={() => setIsModalOpen(true)} onLogout={handleClientLogout} />
        )}

        <div className="hidden md:block">
          <LocaleSwitcher />
        </div>
      </div>

      {/* 모바일 햄버거 버튼 - 헤더 오른쪽에 위치 */}
      <button
        className="cursor-pointer rounded-md p-2 transition-colors hover:bg-gray-100 md:hidden"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="모바일 메뉴"
      >
        {isMobileMenuOpen ? <IoMdClose className="text-xl" /> : <IoIosMenu className="text-xl" />}
      </button>

      {/* 모바일 메뉴 */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onOpenChange={setIsMobileMenuOpen}
        isLogin={isLogin}
        onOpenMyPage={() => setIsModalOpen(true)}
        onLogout={handleClientLogout}
      />

      {/* 마이페이지 모달 */}
      <MyPageModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default HeaderClient;
