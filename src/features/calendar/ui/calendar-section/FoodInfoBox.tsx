import useDeleteFoodTag from '@/shared/hooks/useDeleteFoodTag';
import { useContext } from 'react';
import { SelectedDateContext } from '../../model/CalendarDateContext';
import { Tables } from '@/shared/types/supabase';
import { NutrientsJson } from '@/shared/types/NutrientsJson';
import useDeleteCalendarRow from '@/shared/hooks/useDeleteCalendarRow';
import { Button } from '@/shared/ui/button';
import { FoodInfoBoxSkeleton } from '@/shared/ui/skeletons';

interface FoodInfoBoxProps {
  selectedFood: Tables<'consumed_foods'>;
  howManyTags: number;
  setHowManyTags: (num: number) => void;
  isLoading?: boolean;
}
interface NutritionNamesType {
  [name: string]: string;
}
const FoodInfoBox = ({ selectedFood, howManyTags, setHowManyTags, isLoading = false }: FoodInfoBoxProps) => {
  const { selectedDate } = useContext(SelectedDateContext);
  const { year, month, day } = selectedDate;
  const { id: tagId, name, amount, nutritions, serving_size: servingSize } = selectedFood;
  const deleteCalendarRow = useDeleteCalendarRow({ year, month, day });
  const deleteTag = useDeleteFoodTag({ year, month, day, tagId, consumedAmount: amount });

  if (isLoading) {
    return <FoodInfoBoxSkeleton />;
  }

  const onDeleteClick = () => {
    deleteTag();
    if (howManyTags === 1) {
      deleteCalendarRow();
      setHowManyTags(0);
    }
  };

  const nutritionsKRName: NutritionNamesType = {
    fat: '지방',
    carb: '탄수화물',
    sugar: '당류',
    natrium: '나트륨',
    protein: '단백질',
  };
  const nutritionInfo = { ...(nutritions as NutrientsJson) };
  const nutritionsArr = Object.entries(nutritionInfo);
  const calories = nutritionsArr.pop() ?? ['calories', 0];

  const foodName = amount > 1 ? `${name} x${amount}` : name;
  const foddCalories = calories[1] * amount;

  return (
    <>
      <div>
        <h3 className="mb-1 text-center text-base font-bold">{foodName}</h3>
        <h4 className="text-center text-base font-bold text-gray-400">{`${foddCalories}kcal`}</h4>
        <h4 className="text-center text-xs font-bold text-gray-400">{`1인분 ${servingSize}`}</h4>
      </div>
      <table className="m-auto mt-3 mb-3">
        <tbody>
          {nutritionsArr.map(([nutrition, quantity]) => {
            return (
              <tr key={nutrition}>
                <td className="text-right text-sm">{nutritionsKRName[nutrition]}</td>
                <td className="px-4 text-left text-sm">{`${quantity * amount}`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Button
        variant="destructive"
        size="sm"
        className="hover:bg-destructive/50 m-auto block cursor-pointer"
        onClick={onDeleteClick}
      >
        삭제
      </Button>
    </>
  );
};

export default FoodInfoBox;
