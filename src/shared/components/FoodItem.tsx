'use client';
import { FoodType } from '@/shared/types/Food';
import { SelectedFoodInfo } from '@/shared/types/SelectedFoodInfo';
import { FORMATTED_NUTRIENTS } from '@/shared/utils/formatNutrients';
import { Button } from '@/shared/ui/button';
import { FoodItemSkeleton } from '@/shared/ui/skeletons';

interface FoodItemProps {
  data: FoodType;
  isInModal: boolean;
  onSelectFoodHandler: ((selectedFood: SelectedFoodInfo) => void) | null;
  isLoading?: boolean;
}

const FoodItem = ({ data, isInModal, onSelectFoodHandler, isLoading = false }: FoodItemProps) => {
  if (isLoading) {
    return <FoodItemSkeleton />;
  }

  const amountNumericValue = parseInt(data.Z10500);
  const kcalNumericValue = Math.floor((parseInt(data.Z10500) / 100) * parseInt(data.AMT_NUM1));
  const amount = `${amountNumericValue}g`;
  const kcal = `${kcalNumericValue}kcal`;

  const foodInfo = { servingSize: amount, calorie: kcalNumericValue, name: data.FOOD_NM_KR, data };

  return (
    <div className="border-primary flex flex-col gap-2 border-b p-5">
      <p className="font-bold">
        {data.FOOD_NM_KR} <span className="text-sm text-gray-400">{amount}</span>
      </p>
      <p className="text-primary">{kcal}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {Object.entries(data).map(
          ([key, value]) =>
            key in FORMATTED_NUTRIENTS && (
              <p key={key}>{`${FORMATTED_NUTRIENTS[key].name} ${value}${FORMATTED_NUTRIENTS[key].unit}`}</p>
            ),
        )}
      </div>
      {isInModal && onSelectFoodHandler && (
        <Button
          variant="default"
          size="sm"
          className="hover:bg-primary/50 cursor-pointer transition-colors duration-200"
          onClick={() => {
            onSelectFoodHandler(foodInfo);
          }}
        >
          선택
        </Button>
      )}
    </div>
  );
};

export default FoodItem;
