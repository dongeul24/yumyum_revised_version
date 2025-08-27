'use client';

import { MdOutlinePersonOutline } from 'react-icons/md';
import { IoCalendarNumberOutline } from 'react-icons/io5';
import { IoFastFood } from 'react-icons/io5';
import { IoMdLogIn, IoMdLogOut } from 'react-icons/io';
import { Link as I18nLink } from '@/i18n/navigation';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shared/ui/sheet';
import LocaleSwitcher from './LocaleSwitcher';
import { useTranslations } from 'next-intl';

interface MobileMenuProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  isLogin: boolean;
  onOpenMyPage: () => void;
  onLogout: () => void;
}

const MobileMenu = ({ isOpen, onOpenChange, isLogin, onOpenMyPage, onLogout }: MobileMenuProps) => {
  const t = useTranslations('header');

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[80vw] sm:w-[360px]">
        <SheetHeader>
          <SheetTitle>{t('menu.menu')}</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-6 pt-6">
          {/* 네비게이션 메뉴 */}
          <nav className="flex flex-col gap-4">
            <I18nLink
              href="/calendar"
              className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-gray-100"
              onClick={() => onOpenChange(false)}
            >
              <IoCalendarNumberOutline className="text-xl" />
              {t('menu.calendar')}
            </I18nLink>

            <I18nLink
              href="/todaysmeal"
              className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-gray-100"
              onClick={() => onOpenChange(false)}
            >
              <IoFastFood className="text-xl" />
              {t('menu.mealplan')}
            </I18nLink>
          </nav>

          {/* 언어 전환 */}
          <div className="border-t pt-6">
            <h3 className="mb-3 text-sm font-medium text-gray-500">{t('lang')}</h3>
            <div className="p-3">
              <LocaleSwitcher />
            </div>
          </div>

          {/* 사용자 메뉴 */}
          {isLogin && (
            <div className="border-t pt-6">
              <h3 className="mb-3 text-sm font-medium text-gray-500">{t('account')}</h3>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    onOpenMyPage();
                    onOpenChange(false);
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-gray-100"
                >
                  <MdOutlinePersonOutline className="text-xl" />
                  {t('mypage')}
                </button>

                <button
                  onClick={() => {
                    onLogout();
                    onOpenChange(false);
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 text-left text-red-600 transition-colors hover:bg-gray-100"
                >
                  <IoMdLogOut className="text-xl" />
                  {t('logout')}
                </button>
              </div>
            </div>
          )}

          {/* 로그인 버튼 */}
          {!isLogin && (
            <div className="border-t pt-6">
              <I18nLink
                href="/signin"
                className="bg-primary hover:bg-primary/90 flex items-center gap-3 rounded-lg p-3 text-white transition-colors"
                onClick={() => onOpenChange(false)}
              >
                <IoMdLogIn className="text-xl" />
                {t('login')}
              </I18nLink>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
