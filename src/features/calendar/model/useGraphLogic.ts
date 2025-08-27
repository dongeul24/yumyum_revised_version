import { useContext, useEffect, useState } from 'react';
import { SelectedDateContext } from './CalendarDateContext';
import useAuthStore from '@/store/authStore';
import { useGraph } from '@/shared/hooks/useGraph';
import { calculateRatioNutrients, calculateTotalNutrients } from '@/shared/utils/calendar/graph';
import { GraphState } from './graphTypes';
import { checkEmptyData } from './graphUtils';

export const useGraphLogic = () => {
  const [weight, setWeight] = useState<string>('');
  const [ratioData, setRatioData] = useState<GraphState['ratioData']>(null);
  const [isMonthSelected, setIsMonthSelected] = useState<boolean>(true);

  const { selectedDate } = useContext(SelectedDateContext);
  const { year, month, day } = selectedDate;
  const { user } = useAuthStore();

  const { data, isPending, isError } = useGraph(isMonthSelected);

  const isEmptyData = checkEmptyData(data);

  useEffect(() => {
    const days: number = data?.length || 1;
    const totalData = data && !isEmptyData ? calculateTotalNutrients(data) : null;

    if (totalData) {
      const updatedRatioData = calculateRatioNutrients(totalData, days, weight ? Number(weight) : undefined);
      setRatioData(updatedRatioData);
    }
  }, [data, weight, isMonthSelected, isEmptyData]);

  return {
    weight,
    setWeight,
    ratioData,
    isMonthSelected,
    setIsMonthSelected,
    selectedDate: { year, month, day },
    user,
    data,
    isPending,
    isError,
    isEmptyData,
  };
};
