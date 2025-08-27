'use client';

import { Bar, BarChart, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/ui/card';
import { GraphExplain } from './GraphExplain';
import { GraphSkeleton } from '@/shared/ui/skeletons';
import {
  useGraphLogic,
  createChartData,
  CHART_MARGIN,
  type PeriodSelectorProps,
  type WeightInputProps,
  type NutritionChartProps,
} from '@/features/calendar/model';

// 월/일 선택 버튼 컴포넌트
const PeriodSelector = ({ isMonthSelected, onToggle }: PeriodSelectorProps) => (
  <div className="mx-auto mt-20 mb-2 flex w-full max-w-[1000px] justify-start gap-2 px-4 sm:px-0">
    <button
      onClick={() => onToggle(true)}
      className={`cursor-pointer rounded-3xl border-2 px-6 py-2.5 text-sm font-bold transition-all duration-200 sm:px-8 sm:py-1 sm:text-base ${
        isMonthSelected
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-card text-primary border-primary hover:bg-muted/50 hover:scale-105'
      }`}
    >
      월
    </button>
    <button
      onClick={() => onToggle(false)}
      className={`cursor-pointer rounded-3xl border-2 px-6 py-2.5 text-sm font-bold transition-all duration-200 sm:px-8 sm:py-1 sm:text-base ${
        !isMonthSelected
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-card text-primary border-primary hover:bg-muted/50 hover:scale-105'
      }`}
    >
      일
    </button>
  </div>
);

// 에러 상태 컴포넌트
const ErrorState = () => (
  <div className="border-softly bg-muted text-foreground mx-auto my-14 flex w-full max-w-[1000px] flex-col items-center justify-center rounded-xl border px-6 py-8 text-center">
    <h2 className="text-destructive mb-4 text-xl font-semibold">오류 발생</h2>
    <p className="text-muted-foreground">그래프 데이터를 가져오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.</p>
  </div>
);

// 빈 데이터 상태 컴포넌트
const EmptyDataState = ({ isMonthSelected, onToggle }: PeriodSelectorProps) => (
  <>
    <PeriodSelector isMonthSelected={isMonthSelected} onToggle={onToggle} />
    <div className="border-softly bg-muted mx-auto mb-14 flex w-full max-w-[1000px] flex-col items-center justify-center rounded-xl border px-40 py-14">
      <div className="text-muted-foreground text-lg">달력에 식단 데이터를 추가해 보세요.</div>
    </div>
  </>
);

// 차트 컴포넌트
const NutritionChart = ({ chartData }: NutritionChartProps) => (
  <div className="h-[280px] w-full sm:h-[350px]">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} layout="vertical" margin={CHART_MARGIN}>
        <YAxis
          dataKey="nutrient"
          type="category"
          tickLine={false}
          tickMargin={8}
          axisLine={false}
          fontSize={12}
          width={60}
          tick={{ fill: 'var(--color-gray-600)' }}
        />
        <XAxis dataKey="value" type="number" hide />
        <Tooltip
          formatter={(v) => [`${v}%`, '섭취율']}
          labelStyle={{
            color: 'var(--color-gray-800)',
            fontWeight: 'bold',
          }}
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: `1px solid var(--color-border)`,
            borderRadius: '8px',
            fontSize: '14px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          }}
        />
        <Bar dataKey="value" layout="vertical" radius={4} barSize={50} fill="var(--color-primary)">
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
);

// 범례 컴포넌트
const Legend = () => (
  <div className="mb-8 flex w-full justify-center gap-2 leading-none font-medium sm:mb-10">
    <span className="bg-warning rounded p-2" /> 미달
    <span className="bg-success ml-2 rounded p-2" /> 적정
    <span className="bg-destructive ml-2 rounded p-2" /> 초과
  </div>
);

// 몸무게 입력 컴포넌트
const WeightInput = ({ weight, setWeight }: WeightInputProps) => (
  <div className="flex w-full flex-col">
    <div className="flex w-full justify-center p-3 sm:p-4">
      <div className="flex w-full max-w-[300px] flex-col items-center space-y-3 sm:flex-row sm:space-y-0">
        <label
          htmlFor="weight"
          className="text-foreground w-full text-center text-sm font-medium sm:mr-2 sm:w-auto sm:text-left sm:text-base"
        >
          몸무게 (kg)
        </label>
        <input
          id="weight"
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="bg-input border-border text-foreground placeholder-muted-foreground focus:ring-ring hover:border-primary/50 w-full rounded-lg border px-3 py-2.5 text-center text-base transition-colors duration-200 focus:border-transparent focus:ring-2 focus:outline-none sm:w-[70%] sm:text-left"
          min="30"
          max="500"
          placeholder="65"
        />
      </div>
    </div>
    <div className="flex w-full justify-center px-4">
      <span className="text-muted-foreground text-center text-xs">
        ※ 몸무게를 입력하지 않은 경우, 평균값(65kg)을 기준으로 계산합니다.
      </span>
    </div>
  </div>
);

export const Graph = () => {
  const {
    weight,
    setWeight,
    ratioData,
    isMonthSelected,
    setIsMonthSelected,
    selectedDate: { year, month, day },
    user,
    isPending,
    isError,
    isEmptyData,
  } = useGraphLogic();

  const chartData = ratioData ? createChartData(ratioData) : [];

  if (isPending) {
    return <GraphSkeleton />;
  }
  if (isError || !user) return <ErrorState />;
  if (isEmptyData || !ratioData) {
    return <EmptyDataState isMonthSelected={isMonthSelected} onToggle={setIsMonthSelected} />;
  }

  return (
    <>
      <PeriodSelector isMonthSelected={isMonthSelected} onToggle={setIsMonthSelected} />

      <div className="border-softly mx-auto mb-14 flex w-full max-w-[1000px] flex-col items-center justify-center rounded-xl border px-4 py-8 sm:px-5 sm:py-14 md:px-16 lg:px-24">
        {isMonthSelected ? (
          <>
            <div className="mb-2 text-center text-xl font-bold text-[#333333] sm:text-2xl">
              지난 30일간 영양소 평균 섭취율
            </div>
            <span className="mb-4 text-center text-xs text-gray-400 sm:text-sm">{`(${year}년 ${month}월 ${day}일 기준)`}</span>
          </>
        ) : (
          <div className="mb-6 text-center text-xl font-bold text-[#333333] sm:mb-8 sm:text-2xl">
            {`${year}년 ${month}월 ${day}일`} 섭취한 영양소
          </div>
        )}

        <Card className="w-full">
          <CardHeader className="px-4 sm:px-6">
            <CardTitle className="text-lg sm:text-xl">
              {isMonthSelected ? '하루 평균 칼로리' : '하루 중 섭취한 칼로리'}
            </CardTitle>
            <CardDescription className="text-base sm:text-lg">{ratioData?.calories} kcal</CardDescription>
          </CardHeader>

          <CardContent className="px-4 sm:px-6">
            <NutritionChart chartData={chartData} />
          </CardContent>

          <CardFooter className="flex-col items-start gap-2 px-4 text-sm sm:px-20">
            <Legend />
            <GraphExplain ratioData={ratioData} />
            <WeightInput weight={weight} setWeight={setWeight} />
          </CardFooter>
        </Card>
      </div>
    </>
  );
};
