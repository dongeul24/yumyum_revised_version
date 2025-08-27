'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';

interface Step0StartProps {
  onNext: () => void;
}

const Step0Start = ({ onNext }: Step0StartProps) => {
  const t = useTranslations('mealplanner.step0');
  return (
    <div className="relative flex h-auto w-full flex-col items-center justify-center overflow-hidden px-4 py-10">
      {/* 제목 및 설명 */}
      <div className="mb-6 text-center">
        <div className="mb-4 text-3xl font-bold text-black">{t('title')}</div>
        <div className="text-lg text-gray-600">{t('subtitle')}</div>
      </div>

      {/* 이미지 요소 */}
      <div className="mb-8 flex justify-center">
        <Image
          src="/img/todaysmeal/mealplanner_main.webp"
          alt="meal planner 이미지"
          width={500}
          height={300}
          className="rounded-lg shadow-md"
          priority
        />
      </div>

      {/* 버튼 */}
      <div className="flex w-full justify-center">
        <button
          onClick={onNext}
          className="common-btn bg-primary hover:bg-primary-200 w-full max-w-xs cursor-pointer rounded-lg py-4 text-white shadow-lg transition-all duration-300 hover:scale-105 md:max-w-md md:text-lg lg:max-w-lg"
        >
          {t('button')}
        </button>
      </div>
    </div>
  );
};

export default Step0Start;
