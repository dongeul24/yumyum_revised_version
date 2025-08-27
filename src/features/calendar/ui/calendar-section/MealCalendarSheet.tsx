'use client';
import { CalendarDay } from '@/shared/utils/genCalendarDays';
import { useContext } from 'react';
import { SelectedDateContext } from '../../model/CalendarDateContext';
import useFetchMonthlyData from '@/shared/hooks/useFetchMonthlyData';
import { FaPlus } from 'react-icons/fa6';
import Swal from 'sweetalert2';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/shared/ui/tooltip';

interface MealCalendarWeekProps {
  weekInfo: CalendarDay[];
}
const MealCalendarWeek = ({ weekInfo }: MealCalendarWeekProps) => {
  const dateContext = useContext(SelectedDateContext);
  const { handleSelectedDate, handleModalVisibility } = dateContext;

  const handleOnDayClick = (day: number) => {
    handleSelectedDate({ day });
  };

  const handleOnModalOpen = () => {
    handleModalVisibility(true);
  };

  return (
    <div className="grid h-20 grid-cols-7">
      {weekInfo.map((curDay, i) => {
        const { day, kcal } = curDay;
        const key = day === null ? i : day + i;

        //주말은 날짜의 글자 색을 다르게 설정
        let textColor = 'text-black';
        if (i === 0) textColor = 'text-red-600';
        if (i === 6) textColor = 'text-blue-600';

        return (
          <div key={key} className="h-full border-b-2 border-gray-200">
            {day && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      className="relative z-[5] m-1 h-[92%] cursor-pointer p-2 hover:bg-slate-200"
                      onClick={(e) => {
                        handleOnDayClick(day);
                        if (e.target instanceof HTMLElement && e.target.tagName !== 'BUTTON') {
                          Swal.fire({
                            icon: 'success',
                            html: '날짜가 선택되었습니다.<br/>아래 영양 그래프를 확인해보세요!',
                          });
                        }
                      }}
                    >
                      <div className={`${textColor}`}>{day}</div>
                      <div className="text-center text-xs">{kcal && `${kcal}kcal`}</div>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            className="cusrsor-pointer absolute right-2 bottom-2 z-10 text-xs hover:text-red-500"
                            onClick={handleOnModalOpen}
                          >
                            <FaPlus size={16} className="cursor-pointer" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>섭취한 음식 추가하기</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>이 날 섭취한 음식 영양 그래프 보기</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        );
      })}
    </div>
  );
};

const MealCalendarSheet = () => {
  const dateContext = useContext(SelectedDateContext);
  const { selectedDate } = dateContext;
  const { year, month } = selectedDate;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const { data: weeks, isPending, isError } = useFetchMonthlyData({ year, month });

  if (isPending) return <div className="flex h-[20vh] items-center justify-center">로딩중입니다...</div>;
  if (isError) return <div>Error!</div>;

  return (
    <>
      <div className="grid h-10 grid-cols-7">
        {days.map((curDay) => (
          <div key={curDay} className="bg-white text-center">
            {curDay}
          </div>
        ))}
      </div>
      <div className="grid gap-px">
        {weeks && weeks.map((curWeekInfo, i) => <MealCalendarWeek key={i} weekInfo={curWeekInfo} />)}
      </div>
    </>
  );
};

export default MealCalendarSheet;
