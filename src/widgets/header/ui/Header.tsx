import Image from 'next/image';
import { Link as I18nLink } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import HeaderClient from './HeaderClient';

const Header = async () => {
  const t = await getTranslations('header');

  return (
    <header className="sticky top-0 z-50 bg-white px-5 py-4 shadow-md xl:px-0">
      <div className="relative mx-auto flex max-w-[1200px] items-center justify-between">
        {/* 로고 */}
        <I18nLink href="/">
          <Image src="/img/logo.svg" alt="냠냠로그 로고" width={40} height={40} priority />
        </I18nLink>

        {/* 네비게이션 - 모바일에서는 숨김 */}
        <nav className="mx-auto hidden gap-3 md:flex lg:gap-5">
          <I18nLink href="/calendar" className="hover:text-primary transition-colors">
            {t('menu.calendar')}
          </I18nLink>
          <span aria-hidden className="text-gray-300">
            |
          </span>
          <I18nLink href="/todaysmeal" className="hover:text-primary transition-colors">
            {t('menu.mealplan')}
          </I18nLink>
          {/* <span aria-hidden className="text-gray-300">|</span>
          <I18nLink href="/todaysmeal" className="hover:text-primary transition-colors">냠냠이의 조언</I18nLink> */}
        </nav>

        <HeaderClient />
      </div>
    </header>
  );
};

export default Header;
