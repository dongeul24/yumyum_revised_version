'use client';

import { useContext } from 'react';
import { SelectedDateContext } from '../../model/CalendarDateContext';
import { IoIosArrowBack } from 'react-icons/io';
import { IoIosArrowForward } from 'react-icons/io';

const MealCalendarBtn = () => {
  const dateContext = useContext(SelectedDateContext);
  const { selectedDate, handleSelectedDate } = dateContext;
  const { year, month } = selectedDate;

  const onPrevMonthClick = () => {
    const newMonth = month === 1 ? 12 : month - 1;
    const newYear = month === 1 && newMonth === 12 ? year - 1 : year;
    const newDate = { year: newYear, month: newMonth };
    handleSelectedDate(newDate);
  };
  const onNextMonthClick = () => {
    const newMonth = month === 12 ? 1 : month + 1;
    const newYear = month === 12 && newMonth === 1 ? year + 1 : year;
    const newDate = { year: newYear, month: newMonth };
    handleSelectedDate(newDate);
  };
  return (
    <>
      <button type="button" onClick={onPrevMonthClick}>
        <IoIosArrowBack className="text-primary cursor-pointer text-3xl" />
      </button>
      <button type="button" onClick={onNextMonthClick}>
        <IoIosArrowForward className="text-primary cursor-pointer text-3xl" />
      </button>
    </>
  );
};

export default MealCalendarBtn;
