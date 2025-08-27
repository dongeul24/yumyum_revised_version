'use client';

import { IoIosArrowForward } from 'react-icons/io';
import { useTranslations } from 'next-intl';

interface NextButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

const NextButton = ({ onClick, disabled = false }: NextButtonProps) => {
  const t = useTranslations('mealplanner');
  return (
    <button
      type="submit" // 엔터치면 next버튼이 실행됨(버튼 타입 sumbit)
      className="common-btn bg-primary hover:bg-primary-200 inline-flex w-1/3 cursor-pointer items-center justify-center space-x-2 rounded-md p-4 py-3 transition-all duration-300 hover:scale-95"
      onClick={onClick}
      disabled={disabled}
    >
      <span className="hidden sm:inline">{t('next')}</span>
      <IoIosArrowForward className="text-lg" />
    </button>
  );
};

export default NextButton;
