'use client';

import React, { useState } from 'react';
import NextButton from '@/features/todaysmeal/ui/buttons/NextButton';
import PreviousButton from '@/features/todaysmeal/ui/buttons/PreviousButton';
import { TodaysmealOption } from '@/shared/ui';
import { useTranslations } from 'next-intl';

interface Step1GoalProps {
  goalData?: string;
  onNext: (goal: string) => void;
  onPrev: () => void;
}

const Step1Goal = ({ onNext, onPrev, goalData }: Step1GoalProps) => {
  const t = useTranslations('mealplanner.step1');
  const goals = [t('lose1'), t('lose2'), t('stay'), t('gain1'), t('gain2')];

  const [selectedGoal, setSelectedGoal] = useState<string | null>(goalData ?? null); // 선택 옵션 상태관리

  const handleGoalSelect = (goal: string) => {
    setSelectedGoal(goal); // 선택한 목표 저장
  };

  const handleNextClick = () => {
    if (selectedGoal) {
      onNext(selectedGoal); // 선택한 목표를 전달하고 다음으로 이동.
    }
  };

  return (
    <div className="relative flex h-auto w-2/3 flex-col items-center justify-center overflow-hidden py-10">
      {/* 제목 및 설명 */}
      <div className="mb-6 w-full text-center">
        <div className="mb-4 text-center text-2xl font-bold">{t('title')}</div>
        <div className="mb-10 text-sm font-medium text-gray-500">{t('description')}</div>
        {/* 목표 옵션 목록 */}
        <div className="flex w-full flex-col space-y-4">
          {goals.map((goal) => (
            <TodaysmealOption
              key={goal}
              label={goal}
              isSelected={selectedGoal === goal}
              onClick={() => handleGoalSelect(goal)}
            />
          ))}
        </div>

        {/* 이전, 다음 버튼 */}
        <div className="mt-10 flex w-full justify-between">
          <PreviousButton onClick={onPrev} />
          <NextButton onClick={handleNextClick} disabled={!selectedGoal} />
        </div>
      </div>
    </div>
  );
};

export default Step1Goal;
