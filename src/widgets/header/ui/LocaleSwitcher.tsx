'use client';

import { Link as I18nLink } from '@/i18n/navigation';

const LocaleSwitcher = () => {
  return (
    <div className="flex items-center gap-2 font-light">
      <I18nLink href="/" locale="ko" className="hover:text-primary transition-colors" aria-label="한국어">
        한국어
      </I18nLink>
      <span aria-hidden className="text-gray-300">
        |
      </span>
      <I18nLink href="/" locale="en" className="hover:text-primary transition-colors" aria-label="English">
        English
      </I18nLink>
      <span aria-hidden className="text-gray-300">
        |
      </span>
      <I18nLink href="/" locale="jp" className="hover:text-primary transition-colors" aria-label="日本語">
        日本語
      </I18nLink>
    </div>
  );
};

export default LocaleSwitcher;
