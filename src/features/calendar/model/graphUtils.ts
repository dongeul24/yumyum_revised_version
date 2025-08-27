import { SumNutrients } from '@/shared/utils/calendar/graph';
import { ChartDataItem } from './graphTypes';
import { NUTRIENT_LABELS, NUTRIENT_COLORS } from './graphConstants';

export const createChartData = (ratioData: SumNutrients): ChartDataItem[] => [
  {
    nutrient: NUTRIENT_LABELS.carb,
    value: ratioData.carb,
    fill: NUTRIENT_COLORS.carb,
    color: NUTRIENT_COLORS.carb,
  },
  {
    nutrient: NUTRIENT_LABELS.protein,
    value: ratioData.protein,
    fill: NUTRIENT_COLORS.protein,
    color: NUTRIENT_COLORS.protein,
  },
  {
    nutrient: NUTRIENT_LABELS.fat,
    value: ratioData.fat,
    fill: NUTRIENT_COLORS.fat,
    color: NUTRIENT_COLORS.fat,
  },
  {
    nutrient: NUTRIENT_LABELS.sugar,
    value: ratioData.sugar,
    fill: NUTRIENT_COLORS.sugar,
    color: NUTRIENT_COLORS.sugar,
  },
  {
    nutrient: NUTRIENT_LABELS.natrium,
    value: ratioData.natrium,
    fill: NUTRIENT_COLORS.natrium,
    color: NUTRIENT_COLORS.natrium,
  },
];

export const checkEmptyData = (data: unknown): boolean => {
  return (
    !data ||
    (Array.isArray(data) && data.length === 0) ||
    (typeof data === 'object' && data !== null && !Array.isArray(data) && Object.keys(data).length === 0)
  );
};
