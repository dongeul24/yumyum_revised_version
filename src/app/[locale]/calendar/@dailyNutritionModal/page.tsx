'use client';

import AddNewFood from '@/features/calendar/ui/calendar-section/AddNewFood';
import { SelectedDateContext } from '@/features/calendar/model/CalendarDateContext';
import FoodTagBox from '@/features/calendar/ui/calendar-section/FoodTagBox';
import ShowDailyMealData from '@/features/calendar/ui/calendar-section/ShowDailyMealData';
import { useContext, useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shared/ui/sheet';

type ModalModeType = 'showData' | 'addData';

const Modal = () => {
  const { modalVisibility, handleModalVisibility } = useContext(SelectedDateContext);
  const [modalMode, setModalMode] = useState<ModalModeType>('showData');

  //태그 데이터 갯수로 캘린더 없음과 있음을을 판단할 수 있다.
  const [howManyTags, setHowManyTags] = useState<number>(0);

  const [selectedFoodTag, setSelectedFoodTag] = useState<string>('');

  const onModalModeSwitch = () => {
    const switchTo = modalMode === 'showData' ? 'addData' : 'showData';
    setModalMode(switchTo);
  };

  const handleClose = () => {
    handleModalVisibility(false);
    setSelectedFoodTag('');
    setHowManyTags(0);
    setModalMode('showData'); // 모달 닫을 때 초기 상태로 리셋
  };

  if (!modalVisibility) return null;

  return (
    <Sheet open={modalVisibility} onOpenChange={handleClose}>
      <SheetContent
        side="bottom"
        className="mx-auto h-[calc(100vh-128px)] w-[calc(100vw-48px)] max-w-[500px] rounded-t-3xl rounded-b-none border-0"
        onInteractOutside={handleClose}
      >
        <SheetHeader className="relative mx-4 my-4">
          <SheetTitle className="mb-3 text-center text-2xl font-bold">섭취한 음식 추가</SheetTitle>
        </SheetHeader>

        <div className="px-4 pb-8">
          <FoodTagBox
            modalMode={modalMode}
            onModalModeSwitch={onModalModeSwitch}
            setSelectedFoodTag={setSelectedFoodTag}
            setHowManyTags={setHowManyTags}
          />
          {modalMode === 'showData' ? (
            <ShowDailyMealData
              selectedFoodTag={selectedFoodTag}
              howManyTags={howManyTags}
              setHowManyTags={setHowManyTags}
            />
          ) : (
            <AddNewFood
              onModalModeSwitch={onModalModeSwitch}
              howManyTags={howManyTags}
              setHowManyTags={setHowManyTags}
            />
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Modal;
