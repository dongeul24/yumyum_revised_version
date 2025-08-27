'use client';

import { useContext, useEffect } from 'react';
import { SelectedDateContext } from '@/features/calendar/model/CalendarDateContext';
import useFetchDailyFoodTags from '@/shared/hooks/useFetchDailyFoodTags';
import { Json } from '@/shared/types/supabase';
import { FaPlus } from 'react-icons/fa6';
import { FoodTagBoxSkeleton } from '@/shared/ui/skeletons';

interface FoodTagBoxBtnProps {
  modalMode: 'showData' | 'addData';
  onModalModeSwitch: () => void;
}

const FoodTagBoxBtn = ({ modalMode, onModalModeSwitch }: FoodTagBoxBtnProps) => {
  if (modalMode === 'addData') return null;

  return (
    <button
      onClick={onModalModeSwitch}
      type="button"
      className="bg-primary text-primary-foreground hover:bg-primary/90 absolute -bottom-3 left-1/2 -translate-x-1/2 transform cursor-pointer rounded-full p-3 shadow-lg transition-colors duration-200 hover:shadow-xl"
      aria-label="음식 추가하기"
    >
      <FaPlus className="text-lg" />
    </button>
  );
};

interface FoodTagItemtagDataType {
  amount: number;
  calendar_id: string;
  calorie: number;
  created_at: string;
  food_code: number;
  id: string;
  name: string;
  nutritions: Json;
  serving_size: string;
}

interface FoodTagItemProps {
  tagData: FoodTagItemtagDataType[];
  setSelectedFoodTag: (id: string) => void;
}

const FoodTagItem = ({ tagData, setSelectedFoodTag }: FoodTagItemProps) => {
  return (
    <>
      {tagData.map(({ id, name, amount }) => {
        const tagName = amount > 1 ? `${name} x${amount}` : name;
        return (
          <button
            key={id}
            type="button"
            className="group border-primary/30 bg-primary/5 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground relative cursor-pointer rounded-lg border-2 px-2.5 py-1.5 text-sm font-medium shadow-sm transition-all duration-200 hover:scale-105 hover:shadow-md"
            onClick={() => setSelectedFoodTag(id)}
          >
            <span className="block">{tagName}</span>
          </button>
        );
      })}
    </>
  );
};

interface FoodTagBoxProps {
  modalMode: 'showData' | 'addData';
  onModalModeSwitch: () => void;
  setSelectedFoodTag: (id: string) => void;
  setHowManyTags: (num: number) => void;
}

const FoodTagBox = ({ modalMode, onModalModeSwitch, setSelectedFoodTag, setHowManyTags }: FoodTagBoxProps) => {
  const dateContext = useContext(SelectedDateContext);
  const { selectedDate } = dateContext;
  const { year, month, day } = selectedDate;
  const { data: tagData, isPending, isError } = useFetchDailyFoodTags({ year, month, day });

  useEffect(() => {
    if (tagData) setHowManyTags(tagData.length);
  }, [tagData, setHowManyTags]);

  if (isPending) {
    return <FoodTagBoxSkeleton />;
  }

  if (isError) {
    return (
      <section className="border-b">
        <div className="border-destructive/30 bg-destructive/5 relative m-auto mb-8 h-40 w-full rounded-xl border-2 border-dashed">
          <div className="flex h-full items-center justify-center">
            <span className="text-destructive text-sm">데이터를 불러오는 중 오류가 발생했습니다</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b">
      <div className="border-primary/30 bg-primary/5 relative m-auto mb-8 h-40 w-full rounded-xl border-2 border-dashed">
        <div className="flex h-full flex-wrap items-start gap-2 overflow-y-auto p-4">
          {tagData && tagData.length > 0 ? (
            <FoodTagItem tagData={tagData} setSelectedFoodTag={setSelectedFoodTag} />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <div className="text-center">
                <div className="text-muted-foreground mb-1 text-lg font-medium">아직 먹은 음식을 기록하지 않았어요</div>
                <div className="text-muted-foreground/70 text-sm">오늘 먹은 음식을 추가해보세요!</div>
              </div>
            </div>
          )}
        </div>
        <FoodTagBoxBtn modalMode={modalMode} onModalModeSwitch={onModalModeSwitch} />
      </div>
    </section>
  );
};

export default FoodTagBox;
