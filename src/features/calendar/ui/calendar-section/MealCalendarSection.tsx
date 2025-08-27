'use client';

import { useContext } from 'react';
import { SelectedDateContext } from '../../model/CalendarDateContext';
import MealCalendarSheet from './MealCalendarSheet';
import MealCalendarBtn from './MealCalendarBtn';

const MealCalendarSection = () => {
  const dateContext = useContext(SelectedDateContext);
  const { selectedDate } = dateContext;
  const { year, month } = selectedDate;

  return (
    <section>
      <div className="mb-4">
        <p className="mb-2 text-center text-lg font-bold">{year}년</p>
        <p className="relative text-center text-2xl font-bold">
          {month}월<span className="bg-primary absolute bottom-0 left-1/2 h-0.5 w-12 -translate-x-1/2 transform"></span>
        </p>
      </div>
      <div className="relative m-auto w-full max-w-[1000px]">
        <div className="m-auto w-10/12">
          <MealCalendarSheet />
        </div>
        <div className="absolute top-0 flex h-full w-full items-center justify-between">
          <MealCalendarBtn />
        </div>
      </div>
    </section>
  );
};

export default MealCalendarSection;
