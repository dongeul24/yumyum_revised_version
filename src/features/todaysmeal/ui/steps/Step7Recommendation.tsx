'use client';

import { useState, useEffect } from 'react';
import useRecommend from '@/shared/hooks/useRecommend';
import MealPlanData from '@/features/todaysmeal/model/types/MealPlanData';
import { calculateCalories } from '@/shared/lib/calculateCalories';
import ProgressLoadingAnimation from '@/features/todaysmeal/ui/todaysmeal-lottie/ProgressLoadingAnimation';
import ResultAnimation from '@/features/todaysmeal/ui/todaysmeal-lottie/ResultAnimation';
import FoodNutrition from '@/shared/types/FoodNutrition';
import FoodDetails from '@/features/todaysmeal/ui/foodDetails/FoodDetails';
import Recommend from '@/features/todaysmeal/model/types/Recommend';
import { useRouter } from 'next/navigation';
import NutritionRecommendation from '@/features/todaysmeal/model/types/NutritionRecommendation';
import { useTranslations } from 'next-intl';

interface Step7RecommendationProps {
  data: MealPlanData;
}

const Step7Recommendation = ({ data }: Step7RecommendationProps) => {
  const [selectedFood, setSelectedFood] = useState<FoodNutrition | null>(null); // 선택된 요리 상세 정보 상태 관리
  const [recommendations, setRecommendations] = useState<Recommend | null>(null);
  const router = useRouter();
  const { goal, height, weight, gender, age, activity, preferredFoods } = data;
  const t = useTranslations('mealplanner.step7');

  // 활동 대사량 및 탄단지 비율 계산
  // result 안에는 지금 추천 calories 있고, macros 반환하는데 carbs, protein, fat 있음.
  // 그리고 각각에는 grams, percentage 있음.
  const result = calculateCalories({ height, weight, age, gender, activity, goal }) as NutritionRecommendation;
  // 이 step까지 왔으면 result에 필요한 정보가 없을 수가 없음(이미 앞 step에서 받았기 때문에)... 즉, string 반환 못함...
  // 해서 as로 NutritionRecommendation 타입 명시해줌

  // 추천 식단 데이터 가져오기
  const {
    recommendations: fetchedRecommendations,
    isPending,
    isError,
  } = useRecommend(preferredFoods || {}, result.calories);

  // 추천 식단을 로컬 상태에 저장
  useEffect(() => {
    if (!recommendations && fetchedRecommendations) {
      setRecommendations(fetchedRecommendations);
    }
  }, [fetchedRecommendations, recommendations]);

  const handleFoodClick = (food: FoodNutrition | null) => {
    if (food) {
      setSelectedFood(food);
    }
  };

  const closeFoodDetails = () => {
    setSelectedFood(null);
  };

  const handleReset = () => {
    // 추천 데이터를 초기 상태(null)로 리셋(리렌더링이 되면서 자동 생성)
    setRecommendations(null);
  };

  if (isPending) {
    return (
      <div className="flex min-h-screen w-2/3 flex-col items-center justify-center gap-5">
        <ProgressLoadingAnimation></ProgressLoadingAnimation>
        {/* lottie 애니메이션 활용함 */}
        <div className="text-primary text-2xl font-bold">{t('loading')}</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen text-center text-red-500">
        {t('data-fail')}
        <br></br>
        {t('retry')}
      </div>
    );
  }

  return (
    <div className="relative flex h-auto w-2/3 flex-col items-center justify-center overflow-hidden py-10">
      <div className="mb-3 w-full text-center">
        <div className="mb-4 text-center text-2xl font-bold">{t('description1')}</div>
        <div className="mb-10 text-sm leading-6 font-medium text-gray-500">
          {t('description2')}
          <br />
          {t('description3')}
          <br />
          {t('description4')}
          <br />
          {t('description5')}
          <br />
          {t('description6')}
        </div>
      </div>
      <ResultAnimation></ResultAnimation>

      {/* 추천 식단 */}
      <div className="mx-auto mt-8 max-w-xl lg:max-w-2xl">
        <div className="mb-6 inline-block border-b-4 border-yellow-500 text-center text-lg font-bold md:text-2xl">
          🍴 {t('recommend-meal')}
        </div>
        <ul className="space-y-6">
          {recommendations &&
            Object.entries(recommendations).map(([meal, combinations]) => {
              const totalCalories =
                (combinations[0]?.mains?.reduce((sum, main) => sum + Number(main.enerc), 0) || 0) +
                (combinations[0]?.sides?.reduce((sum, side) => sum + Number(side.enerc), 0) || 0);

              return (
                <li key={meal} className="rounded-lg bg-gray-100 p-4 shadow-md">
                  <div className="mb-6 text-base font-semibold text-gray-800 md:text-lg">
                    🥗 {meal} <span className="text-sm text-gray-500">({totalCalories} kcal)</span>
                  </div>
                  {combinations[0]?.mains && combinations[0].mains.length > 0 ? (
                    <div className="mb-4">
                      <div className="mb-2 font-medium text-gray-700">메인 메뉴:</div>
                      <ul className="space-y-2">
                        {combinations[0].mains.map((main, index) => (
                          <li
                            key={index}
                            className="cursor-pointer rounded-lg bg-white p-3 shadow-sm hover:bg-yellow-50"
                            onClick={() => handleFoodClick(main)}
                          >
                            <span className="text-gray-700">{main.foodNm}</span>
                            <span className="ml-2 text-sm text-gray-500">({main.enerc} kcal)</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="text-sm text-red-500">{t('no-menu')}</div>
                  )}
                  {combinations[0]?.sides && combinations[0].sides.length > 0 ? (
                    <div className="mt-4">
                      <div className="mb-2 font-medium text-gray-700">{t('sidemenu')}</div>
                      <ul className="space-y-2">
                        {combinations[0].sides.map((side, index) => (
                          <li
                            key={index}
                            className="cursor-pointer rounded-lg bg-white p-3 shadow-sm hover:bg-yellow-50"
                            onClick={() => handleFoodClick(side)}
                          >
                            <span className="text-gray-700">{side.foodNm}</span>
                            <span className="ml-2 text-sm text-gray-500">({side.enerc} kcal)</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="text-sm text-red-500">{t('no-sidemenu')}</div>
                  )}
                </li>
              );
            })}
        </ul>
      </div>

      {/* 칼로리 및 탄단지 비율 */}
      <div className="mt-10 flex w-full flex-col items-center justify-center">
        <div className="w-full rounded-lg bg-gray-100 p-5 text-center text-base shadow-md md:w-3/4 md:text-xl lg:w-2/3">
          <div className="border-primary mb-5 inline-block border-b-4 text-lg md:text-2xl">
            <strong>{t('recommend-calories')}:</strong> {result.calories} kcal
          </div>
          <div className="mb-2 text-sm md:text-lg">
            <strong>{t('recommend-carbs')}:</strong> {result.macros.carbs.grams}g
          </div>
          <div className="mb-2 text-sm md:text-lg">
            <strong>{t('recommend-protein')}:</strong> {result.macros.protein.grams}g
          </div>
          <div className="mb-2 text-sm md:text-lg">
            <strong>{t('recommend-fat')}:</strong> {result.macros.fat.grams}g
          </div>
        </div>
      </div>

      {/* 버튼 그룹 */}
      <div className="mt-8 flex justify-center gap-4">
        {/* 재생성 버튼 */}
        <button
          onClick={handleReset}
          className="cursor-pointer rounded-lg bg-yellow-500 px-4 py-2 font-bold text-white shadow-md transition duration-300 ease-in-out hover:bg-yellow-600"
        >
          {t('regenerate')}
        </button>

        {/* 홈으로 버튼 */}
        <button
          onClick={() => router.push('/')} // router를 사용하여 홈으로 이동
          className="bg-primary hover:bg-primary/90 cursor-pointer rounded-lg px-4 py-2 text-center font-bold text-white shadow-md transition duration-300 ease-in-out"
        >
          {t('home')}
        </button>
      </div>

      {/* 상세 정보 모달 */}
      {selectedFood && <FoodDetails food={selectedFood} onClose={closeFoodDetails} />}
    </div>
  );
};

export default Step7Recommendation;
