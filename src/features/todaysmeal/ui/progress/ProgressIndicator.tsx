'use client';

import React from 'react';
import { GiHotMeal } from 'react-icons/gi';
import { IoRocket } from 'react-icons/io5';

interface ProgressIndicatorProps {
  steps: string[];
  currentStepIndex: number;
}

const ProgressIndicator = ({ steps, currentStepIndex }: ProgressIndicatorProps) => {
  return (
    <div className="mt-4 flex w-full flex-col items-center px-2 md:mt-6">
      <div className="flex w-full max-w-4xl items-center justify-between">
        {steps.map((step, index) => (
          <div key={step} className={`flex items-center ${index === steps.length - 1 ? '' : 'flex-1'}`}>
            {/* 마지막은 사이 선 넣을 공간 없애기*/}
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs leading-none font-bold sm:h-10 sm:w-10 sm:text-sm md:h-12 md:w-12 md:text-base lg:text-lg ${
                index < currentStepIndex
                  ? 'bg-primary-800 text-white' // 지나간 단계: 진한 primary 색상
                  : index === currentStepIndex
                    ? 'bg-primary text-white' // 현재 단계: primary 색상
                    : 'bg-gray-200 text-gray-500' // 미래 단계: 회색
              }`}
            >
              {index === 0 ? (
                <IoRocket className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" /> // 시작 단계: 로켓 아이콘
              ) : index === steps.length - 1 ? (
                <GiHotMeal className="h-3 w-3 text-white sm:h-4 sm:w-4 md:h-5 md:w-5" /> // 마지막 단계: 요리 아이콘
              ) : (
                <span className="flex h-full w-full items-center justify-center">{index}</span> // 1부터 시작 (1, 2, 3...)
              )}
              {/* index 0은 로켓 아이콘, 마지막은 요리 아이콘, 나머지는 숫자 */}
            </div>

            {index < steps.length - 1 && (
              <div
                className={`mx-1 h-[1px] flex-1 sm:mx-2 sm:h-[2px] ${index < currentStepIndex ? 'bg-primary-800' : 'bg-gray-300'}`}
              ></div>
            )}
            {/* 마지막은 사이 선 만들 필요 없음 */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;
