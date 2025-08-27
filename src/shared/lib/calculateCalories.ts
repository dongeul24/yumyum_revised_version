import MealPlanData from '@/features/todaysmeal/model/types/MealPlanData';
import NutritionRecommendation from '@/features/todaysmeal/model/types/NutritionRecommendation';

export const calculateCalories = (data: MealPlanData): NutritionRecommendation | string => {
  const { height, weight, age, gender, activity, goal } = data;

  if (!height || !weight || !age || !gender || !activity || !goal) {
    return '에러 - 정보 부족';
  }

  // 기초 대사량 계산
  /* 미핀 세인트 젤 방정식을 기반으로 계산함.*/

  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // 활동대사량 계산 - 언어에 관계없이 작동하도록 수정
  let activityMultiplier = 1.2;

  // 활동 수준을 숫자로 변환하여 비교
  const activityLevel = activity.match(/\d+/)?.[0];
  if (activityLevel) {
    switch (activityLevel) {
      case '1':
        activityMultiplier = 1.2;
        break; // 활동이 거의 없고, 운동을 하지 않는다
      case '2':
        activityMultiplier = 1.375;
        break; // 가벼운 운동 (일주일 기준 1~3회 정도)
      case '3':
        activityMultiplier = 1.55;
        break; // 보통 이상의 활동 (일주일 기준 3~5회 정도)
      case '4':
        activityMultiplier = 1.725;
        break; // 적극적인 활동 & 큰 활동 (일주일 기준 6~7회)
      case '5':
        activityMultiplier = 1.9;
        break; // 운동선수 & 강도 높은 운동을 한다
      default:
        activityMultiplier = 1.2;
    }
  }

  const activityCalories = bmr * activityMultiplier;

  // 목표에 따른 칼로리 조정 - 언어에 관계없이 작동하도록 수정
  /*
  칼로리 조정 요소(adjusmentFactor)를 둬서 체중 목표별 칼로리 조정 요소 값을 넣어줌. 나중에 추천 칼로리를 산출하기 위해 활동대사량 칼로리에 곱해서 사용할 예정.
  */
  let adjustmentFactor = 0;

  // 목표를 숫자로 변환하여 비교
  const goalLevel = goal.match(/\d+/)?.[0];
  if (goalLevel) {
    switch (goalLevel) {
      case '1':
        adjustmentFactor = -0.2;
        break; // 확실한 체중 감량 (-20%)
      case '2':
        adjustmentFactor = -0.1;
        break; // 적당한 체중 감량 (-10%)
      case '3':
        adjustmentFactor = 0;
        break; // 체중 유지 (0%)
      case '4':
        adjustmentFactor = 0.1;
        break; // 적당한 체중 증량 (+10%)
      case '5':
        adjustmentFactor = 0.2;
        break; // 확실한 체중 증량 (+20%)
      default:
        adjustmentFactor = 0;
    }
  } else {
    // 숫자가 없는 경우 텍스트로 비교 (기존 방식 유지)
    if (goal.includes('감량')) {
      if (goal.includes('확실한')) adjustmentFactor = -0.2;
      else adjustmentFactor = -0.1;
    } else if (goal.includes('증량')) {
      if (goal.includes('확실한')) adjustmentFactor = 0.2;
      else adjustmentFactor = 0.1;
    } else if (goal.includes('유지')) {
      adjustmentFactor = 0;
    }
  }

  // 추천 칼로리량 = 전체 활동대사량에 adjustmentFactor만큼 증감된 칼로리를 고려해 추천 칼로리량 산출(소수점 버림)
  const recommendedCalories = Math.round(activityCalories * (1 + adjustmentFactor));

  // 탄단지 비율 추천 (기본: 탄수화물 50%, 단백질 30%, 지방 20%)
  /*
  macronutrients(탄단지)를 보통 carbs 50, protein 30, fat 20으로 비율 추천함.

  근데, 감량 할 때는 보통 프로틴을 증가하고, 탄수화물을 줄임. 
  증량은 지방을 조금 증가시키고, 프로틴을 조금 감소함.
  */
  let macrosPercentage = { carbs: 50, protein: 30, fat: 20 };

  if (adjustmentFactor < 0) {
    // 감량
    macrosPercentage = { carbs: 40, protein: 40, fat: 20 };
  } else if (adjustmentFactor > 0) {
    // 증량
    macrosPercentage = { carbs: 50, protein: 25, fat: 25 };
  }

  // g 단위 계산 - 사용하려는 api의 탄단지 정보가 g으로 표시됨
  const carbsGrams = Math.round((recommendedCalories * (macrosPercentage.carbs / 100)) / 4);
  const proteinGrams = Math.round((recommendedCalories * (macrosPercentage.protein / 100)) / 4);
  const fatGrams = Math.round((recommendedCalories * (macrosPercentage.fat / 100)) / 9);

  return {
    calories: recommendedCalories,
    macros: {
      carbs: { grams: carbsGrams, percentage: macrosPercentage.carbs },
      protein: { grams: proteinGrams, percentage: macrosPercentage.protein },
      fat: { grams: fatGrams, percentage: macrosPercentage.fat },
    },
  };
};
