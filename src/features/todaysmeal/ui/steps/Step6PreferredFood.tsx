'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import TodaysmealOption from '../todaysmeal-option/TodaysmealOption';
import { SelectedFoods } from '../../model/types/MealPlanData';
import PreviousButton from '../buttons/PreviousButton';
import NextButton from '../buttons/NextButton';
import { foodOptions } from '@/shared/constants';

interface Step6PreferredFoodProps {
  mealData?: string[]; // 끼니 리스트
  onNext: (preferredFoods: SelectedFoods) => void;
  onPrev: () => void;
}

const Step6PreferredFood = ({ mealData, onNext, onPrev }: Step6PreferredFoodProps) => {
  const t = useTranslations('mealplanner');
  const [selectedFoods, setSelectedFoods] = useState<SelectedFoods>({});

  // 주식 선택
  const handleMainSelect = (meal: string, main: string) => {
    setSelectedFoods((prev) => ({
      ...prev,
      [meal]: { main, side: undefined }, // 주식 변경 시 부식 초기화
    }));
  };

  // 부식 선택
  const handleSideSelect = (meal: string, side: string) => {
    setSelectedFoods((prev) => ({ ...prev, [meal]: { ...prev[meal], side } }));
  };

  //  every 사용해서 모든 meal 마다 main, side 다 있는지 확인! 다 있으면 true반환할거고 이거 기준으로 버튼 disabled할지 enable하게 될지 결정함함
  const isCompleted = mealData?.every((meal) => selectedFoods[meal]?.main && selectedFoods[meal]?.side);

  const handleNextClick = () => {
    if (selectedFoods) {
      onNext(selectedFoods);
    }
  };

  return (
    <div className="relative flex h-auto w-2/3 flex-col items-center justify-center overflow-hidden py-10">
      <div className="mb-6 w-full text-center">
        <div className="mb-4 text-center text-2xl font-bold">{t('step6.title')}</div>
        <div className="mb-10 text-sm font-medium text-gray-500">{t('step6.description')}</div>

        {/* 끼니별 주식 옵션 */}
        {mealData?.map((meal) => (
          <div key={meal} className="mb-10 rounded-xl bg-green-50 p-10">
            <div className="mb-10 inline-block border-b-2 border-yellow-500 text-lg font-semibold">🍚 {meal} 🍚</div>
            <div className="mt-4 mb-10 flex flex-wrap items-center justify-center gap-10 rounded-md p-2">
              {/* 배열로 바꿔서(map 이용할거임) 메인 옵션 생성*/}
              {Object.entries(foodOptions.main).map(([key, translationKey]) => (
                <TodaysmealOption
                  key={key}
                  label={t(translationKey)}
                  isSelected={selectedFoods[meal]?.main === key}
                  onClick={() => handleMainSelect(meal, key)}
                  className="w-auto px-6 py-3"
                />
              ))}
            </div>

            {/* 끼니별 선택된 주식에 어울리는 부식 옵션 */}
            {/* selectedFoods[meal].main ==> 이거는 해당 끼니의 메인(주메뉴), 즉, 01, 02, 03, 04 중 하나*/}
            {/* 즉, 메인 메뉴 선택 되면 !!! 아래 사이드 메뉴 옵션 보여줌*/}
            {selectedFoods[meal]?.main && (
              <div className="mt-10">
                <div className="text-md font-medium">{t('step6.sidedish')}</div>
                <div className="mt-2 flex max-h-52 flex-wrap gap-4 overflow-y-auto rounded-md border border-gray-200 p-2">
                  {/* 주메뉴와 어울리는 사이드 메뉴! 위쪽에 foodOption에서 정리해놓은거 하나씩 보여줌*/}
                  {Object.entries(foodOptions.side[selectedFoods[meal].main]).map(([key, translationKey]) => (
                    <TodaysmealOption
                      key={key}
                      label={t(translationKey)}
                      isSelected={selectedFoods[meal]?.side === key}
                      onClick={() => handleSideSelect(meal, key)}
                      className="w-auto px-2 py-1"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* 이전, 다음 버튼 */}
        <div className="mt-10 flex w-full justify-between">
          <PreviousButton onClick={onPrev} />
          <NextButton onClick={handleNextClick} disabled={!isCompleted} />
        </div>
      </div>
    </div>
  );
};

export default Step6PreferredFood;

/*
참고: 콘솔에 찍어보면 이런 형태.

선택 
{아침: {…}, 점심: {…}}
아침: {main: '03', side: '13'}
점심: {main: '02', side: '22'}
[[Prototype]]
: 
Object

*/
