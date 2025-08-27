import { SumNutrients } from '@/shared/utils/calendar/graph';
import React from 'react';

interface GraphExplainProps {
  ratioData: SumNutrients;
}

// 평균값 및 상태 계산 함수
const getStatus = (value: number, name: string) => {
  if (value < 70) {
    return {
      color: 'bg-warning',
      message: `하루에 필요한 ${name}이 매우 부족합니다. 더 많은 ${name}을 식단에 추가해 보세요!`,
    };
  } else if (70 <= value && value < 90) {
    return { color: 'bg-warning', message: `${name}이 다소 부족해요.` };
  } else if (90 <= value && value < 110) {
    return { color: 'bg-success', message: `적정량의 ${name}을 섭취하고 있어요 😃` };
  } else if (110 <= value && value < 130) {
    return { color: 'bg-destructive', message: `${name}이 다소 많아요.` };
  } else {
    return {
      color: 'bg-destructive',
      message: `하루에 너무 많은 ${name}을 섭취하고 있어요! 조금 줄이는 것을 추천합니다.`,
    };
  }
};

export const GraphExplain: React.FC<GraphExplainProps> = ({ ratioData }) => {
  // 상태 계산
  const carbStatus = getStatus(ratioData?.carb, '탄수화물');
  const proteinStatus = getStatus(ratioData?.protein, '단백질');
  const fatStatus = getStatus(ratioData?.fat, '지방');

  return (
    <>
      <div className="w-full rounded-2xl bg-[#ECF9E3] p-8">
        <div className="flex flex-col items-start space-y-6 pl-[6%]">
          {/* 탄수화물 */}
          <div className="flex items-center space-x-2">
            <div className={`h-5 w-5 rounded-full ${carbStatus.color}`}></div>
            <span>{carbStatus.message}</span>
          </div>
          {/* 단백질 */}
          <div className="flex items-center space-x-2">
            <div className={`h-5 w-5 rounded-full ${proteinStatus.color}`}></div>
            <span>{proteinStatus.message}</span>
          </div>
          {/* 지방 */}
          <div className="flex items-center space-x-2">
            <div className={`h-5 w-5 rounded-full ${fatStatus.color}`}></div>
            <span>{fatStatus.message}</span>
          </div>
        </div>
      </div>
    </>
  );
};
