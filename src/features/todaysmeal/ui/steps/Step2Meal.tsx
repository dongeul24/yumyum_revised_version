'use client';

import React, { useState } from 'react';
import NextButton from '../buttons/NextButton';
import PreviousButton from '../buttons/PreviousButton';
import TodaysmealOption from '../todaysmeal-option/TodaysmealOption';
import { useTranslations } from 'next-intl';

interface Step2MealProps {
  mealData?: string[];
  onNext: (selectedMeals: string[]) => void;
  onPrev: () => void;
}

const Step2Meal = ({ onNext, onPrev, mealData }: Step2MealProps) => {
  const t = useTranslations('mealplanner.step2');
  const meals = [t('breakfast'), t('lunch'), t('dinner')];

  const [selectedMeals, setSelectedMeals] = useState<string[]>(mealData ?? []); // 복수 선택 상태관리

  const handleMealToggle = (meal: string) => {
    setSelectedMeals((prev) => {
      const updated = prev.includes(meal)
        ? prev.filter((m) => m !== meal) // 선택된 게 있으면 제거
        : [...prev, meal]; // 선택된 게 없으면 추가

      // 항상 정렬된 상태로 반환(아침, 점심, 저녁 순으로 )
      return updated.sort((a, b) => {
        // 아침, 점심, 저녁 순으로 sort해주기
        const order = ['아침', '점심', '저녁'];
        return order.indexOf(a) - order.indexOf(b);
      });
    });
    // 선택한 게 이미 선택 리스트에 있으면 빼버리고, 없으면 추가
  };

  const handleNextClick = () => {
    onNext(selectedMeals); // 선택된 끼니를 전달
  };

  return (
    <div className="relative flex h-auto w-2/3 flex-col items-center justify-center overflow-hidden py-10">
      <div className="mb-6 w-full text-center">
        <div className="mb-4 text-center text-2xl font-bold">{t('title')}</div>
        <div className="mb-10 text-sm font-medium text-gray-500">{t('description')}</div>

        {/* 끼니 옵션 */}
        <div className="flex w-full flex-col space-y-4">
          {meals.map((meal) => (
            <TodaysmealOption
              key={meal}
              label={meal}
              isSelected={selectedMeals.includes(meal)}
              onClick={() => handleMealToggle(meal)}
            />
          ))}
        </div>

        {/* 이전, 다음 버튼 */}
        <div className="mt-10 flex w-full justify-between">
          <PreviousButton onClick={onPrev} />
          <NextButton onClick={handleNextClick} disabled={selectedMeals.length === 0} />
        </div>
      </div>
    </div>
  );
};

export default Step2Meal;
