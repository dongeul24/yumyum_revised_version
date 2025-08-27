import { SumNutrients } from '@/shared/utils/calendar/graph';

export interface ChartDataItem {
  nutrient: string;
  value: number;
  fill: string;
  color: string;
}

export interface GraphState {
  weight: string;
  ratioData: SumNutrients | null;
  isMonthSelected: boolean;
}

export interface PeriodSelectorProps {
  isMonthSelected: boolean;
  onToggle: (isMonth: boolean) => void;
}

export interface WeightInputProps {
  weight: string;
  setWeight: (value: string) => void;
}

export interface NutritionChartProps {
  chartData: ChartDataItem[];
}
