'use client';

import React from 'react';
import { useForm, SubmitHandler, useWatch } from 'react-hook-form';
import NextButton from '../buttons/NextButton';
import PreviousButton from '../buttons/PreviousButton';
import { useTranslations } from 'next-intl';

interface Step3HeightWeightProps {
  heightData?: number;
  weightData?: number;
  onNext: (data: { height: number; weight: number }) => void;
  onPrev: () => void;
}

type FormData = {
  height: number;
  weight: number;
};

const Step3HeightWeight = ({ onNext, onPrev, heightData, weightData }: Step3HeightWeightProps) => {
  const t = useTranslations('mealplanner.step3');
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      height: heightData || undefined,
      weight: weightData || undefined,
    },
    mode: 'onChange',
  });

  const height = useWatch({ control, name: 'height' }); // height 값 감지
  const weight = useWatch({ control, name: 'weight' }); // weight 값 감지

  const onSubmit: SubmitHandler<FormData> = (data) => {
    onNext(data); // 유효한 데이터 전달
  };

  return (
    <div className="relative flex h-auto w-2/3 flex-col items-center justify-center overflow-hidden py-10">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full text-center">
        <div className="mb-4 text-center text-2xl font-bold">{t('title')}</div>
        <div className="mb-10 text-sm font-medium text-gray-500">{t('description')}</div>

        {/* 입력 필드 */}
        <div className="flex w-full flex-col space-y-6">
          {/* 키 입력 */}
          <div className="flex flex-col">
            <label htmlFor="height" className="mb-2 text-left text-lg font-semibold">
              {t('height')} (cm)
            </label>
            <input
              id="height"
              type="number"
              placeholder={t('height-placeholder')}
              min={60}
              max={300}
              {...register('height', {
                required: t('height-placeholder'),
                min: { value: 60, message: t('height-min') },
                max: { value: 300, message: t('height-max') },
              })}
              className="border-primary w-full rounded-md border-2 px-4 py-3 text-center"
            />
            {height?.toString().length > 0 && errors.height && (
              <p className="mt-1 text-sm text-red-500">{errors.height.message}</p>
            )}
          </div>

          {/* 체중 입력 */}
          <div className="flex flex-col">
            <label htmlFor="weight" className="mb-2 text-left text-lg font-semibold">
              {t('weight')} (kg)
            </label>
            <input
              id="weight"
              type="number"
              placeholder={t('weight-placeholder')}
              min={5}
              max={700}
              {...register('weight', {
                required: t('weight-placeholder'),
                min: { value: 5, message: t('weight-min') },
                max: { value: 700, message: t('weight-max') },
              })}
              className="border-primary w-full rounded-md border-2 px-4 py-3 text-center"
            />
            {weight?.toString().length > 0 && errors.weight && (
              <p className="mt-1 text-sm text-red-500">{errors.weight.message}</p>
            )}
          </div>
        </div>

        {/* 이전, 다음 버튼 */}
        <div className="mt-10 flex w-full justify-between">
          <PreviousButton onClick={onPrev} />
          <NextButton
            onClick={handleSubmit(onSubmit)}
            disabled={!height || !weight} // height 또는 weight가 없으면 disabled
          />
        </div>
      </form>
    </div>
  );
};

export default Step3HeightWeight;
