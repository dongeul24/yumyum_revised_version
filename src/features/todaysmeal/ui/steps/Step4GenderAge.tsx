'use client';

import React, { useState } from 'react';
import { useForm, SubmitHandler, useWatch } from 'react-hook-form';
import NextButton from '../buttons/NextButton';
import PreviousButton from '../buttons/PreviousButton';
import TodaysmealOption from '../todaysmeal-option/TodaysmealOption';
import { useTranslations } from 'next-intl';

interface Step4GenderAgeProps {
  genderData?: string;
  ageData?: number;
  onNext: (data: { gender: string; age: number }) => void;
  onPrev: () => void;
}

type FormData = {
  age: number;
};

const Step4GenderAge = ({ onNext, onPrev, genderData, ageData }: Step4GenderAgeProps) => {
  const t = useTranslations('mealplanner.step4');
  const [gender, setGender] = useState<string | null>(genderData ?? null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      age: ageData || undefined,
    },
    mode: 'onChange',
  });

  const age = useWatch({ control, name: 'age' });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    if (gender) {
      onNext({ gender, age: data.age });
    }
  };

  return (
    <div className="relative flex h-auto w-2/3 flex-col items-center justify-center overflow-hidden py-10">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full text-center">
        <div className="mb-4 text-center text-2xl font-bold">{t('title')}</div>
        <div className="mb-10 text-sm font-medium text-gray-500">{t('description')}</div>

        {/* 성별 옵션 */}
        <div className="mb-4 flex w-full justify-around gap-10">
          <TodaysmealOption
            label={t('male')}
            isSelected={gender === 'male'}
            onClick={() => setGender('male')}
            className="w-1/3 px-6 py-3"
          />
          <TodaysmealOption
            label={t('female')}
            isSelected={gender === 'female'}
            onClick={() => setGender('female')}
            className="w-1/3 px-6 py-3"
          />
        </div>

        {/* 나이 입력 */}
        <div className="mt-10 flex w-full flex-col">
          <label htmlFor="age" className="mb-2 text-left text-lg font-semibold">
            {t('age')}
          </label>
          <input
            type="number"
            placeholder={t('age-placeholder')}
            min={10}
            max={130}
            {...register('age', {
              required: t('age-placeholder'),
              min: { value: 10, message: t('age-min') },
              max: { value: 130, message: t('age-max') },
            })}
            className="border-primary w-full rounded-md border-2 px-4 py-3 text-center"
          />
          {age?.toString().length > 0 && errors.age && (
            <p className="mt-1 text-sm text-red-500">{errors.age.message}</p>
          )}
        </div>

        {/* 이전, 다음 버튼 */}
        <div className="mt-10 flex w-full justify-between">
          <PreviousButton onClick={onPrev} />
          <NextButton
            onClick={handleSubmit(onSubmit)}
            disabled={!gender || !age} // 성별과 나이가 모두 있어야 활성화
          />
        </div>
      </form>
    </div>
  );
};

export default Step4GenderAge;
