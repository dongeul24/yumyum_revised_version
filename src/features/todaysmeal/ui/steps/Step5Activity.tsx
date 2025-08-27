'use client';

import React, { useState } from 'react';
import NextButton from '../buttons/NextButton';
import PreviousButton from '../buttons/PreviousButton';
import TodaysmealOption from '../todaysmeal-option/TodaysmealOption';
import { useTranslations } from 'next-intl';

interface Step5ActivityProps {
  activityData?: string;
  onNext: (activityLevel: string) => void;
  onPrev: () => void;
}

const Step5Activity = ({ onNext, onPrev, activityData }: Step5ActivityProps) => {
  const t = useTranslations('mealplanner.step5');

  const activities = [t('activity-1'), t('activity-2'), t('activity-3'), t('activity-4'), t('activity-5')];

  const [selectedActivity, setSelectedActivity] = useState<string | null>(activityData ?? null); //선택한 활동 옵션 상태 관리

  const handleActivitySelect = (activity: string) => {
    setSelectedActivity(activity);
  };

  const handleNextClick = () => {
    if (selectedActivity) {
      onNext(selectedActivity);
    }
  };

  return (
    <div className="relative flex h-auto w-2/3 flex-col items-center justify-center overflow-hidden py-10">
      <div className="mb-6 w-full text-center">
        <div className="mb-4 text-center text-2xl font-bold">{t('title')}</div>
        <div className="mb-10 text-sm font-medium text-gray-500">{t('description')}</div>

        {/* 활동량 옵션 */}
        <div className="flex w-full flex-col space-y-4">
          {activities.map((activity) => (
            <TodaysmealOption
              key={activity}
              label={activity}
              isSelected={selectedActivity === activity}
              onClick={() => handleActivitySelect(activity)}
            />
          ))}
        </div>

        {/* 이전, 다음 버튼 */}
        <div className="mt-10 flex w-full justify-between">
          <PreviousButton onClick={onPrev} />
          <NextButton onClick={handleNextClick} disabled={!selectedActivity} />
        </div>
      </div>
    </div>
  );
};

export default Step5Activity;
