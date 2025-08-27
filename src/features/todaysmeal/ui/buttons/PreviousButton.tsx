'use client';
import { IoIosArrowBack } from 'react-icons/io';
import { useTranslations } from 'next-intl';
interface PreviousButtonProps {
  onClick: () => void;
}

const PreviousButton = ({ onClick }: PreviousButtonProps) => {
  const t = useTranslations('mealplanner');
  return (
    <button
      type="button"
      className="flex w-1/3 cursor-pointer items-center justify-center space-x-2 rounded-md bg-gray-500 p-4 text-white transition-all duration-300 hover:scale-95 hover:bg-gray-300"
      onClick={onClick}
    >
      <IoIosArrowBack className="text-lg" />
      <span className="hidden sm:inline">{t('previous')}</span>
    </button>
  );
};

export default PreviousButton;
