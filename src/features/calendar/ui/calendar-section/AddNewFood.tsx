'use client';

import { ChangeEvent, FormEvent, useContext, useState } from 'react';
import SearchBar from '@/shared/components/SearchBar';
import FoodList from '@/shared/components/FoodList';
import { SearchedFood, SelectedFoodInfo } from '@/shared/types/SelectedFoodInfo';
import { SelectedDateContext } from '@/features/calendar/model/CalendarDateContext';
import useCreateCalendarRow from '@/shared/hooks/useCreateCalendarRow';
import useAddFoodTag from '@/shared/hooks/useAddFoodTag';
import { MdOutlineKeyboardDoubleArrowLeft } from 'react-icons/md';
import { Button } from '@/shared/ui/button';
import { SearchBarSkeleton } from '@/shared/ui/skeletons';

interface AddFoodFormProps {
  searchedFood: SearchedFood | null;
  howManyTags: number;
  setHowManyTags: (num: number) => void;
}

const AddFoodForm = ({ searchedFood, howManyTags, setHowManyTags }: AddFoodFormProps) => {
  const { selectedDate } = useContext(SelectedDateContext);
  const { year, month, day } = selectedDate;

  const [consumedAmount, setConsumedAmount] = useState<number>(1);
  const searchedFoodDefault = {
    nutritions: {
      protein: 0,
      fat: 0,
      carb: 0,
      sugar: 0,
      natrium: 0,
      calories: 0,
    },
    servingSize: '',
    calorie: 0,
    name: '',
  };
  const searchedFoodObj = searchedFood ? searchedFood : searchedFoodDefault;
  const foodTagData = { ...searchedFoodObj, amount: consumedAmount, year, month, day };

  //mutate 생성
  const createFirstTag = useCreateCalendarRow({ foodTagData, consumedAmount });
  const addFoodTag = useAddFoodTag({ foodTagData, consumedAmount });

  //amount 값 업데이트
  const onAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const amount = parseInt(e.target.value);
    setConsumedAmount(amount);
  };

  const onFoodSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchedFood) {
      if (howManyTags === 0) {
        // 기존에 존재하는 태그가 없다면 캘린더 생성, 새로운 태그 생성
        createFirstTag();
        setHowManyTags(howManyTags + 1);
        return;
      }
      // 기존에 존재하는 태그가 있다면 새로운 태그만 생성
      addFoodTag();
      setHowManyTags(howManyTags + 1);
    }
  };
  return (
    <form
      className="m-auto my-5 mt-5 flex justify-between"
      onSubmit={(e) => {
        onFoodSubmit(e);
      }}
    >
      <div className="m-auto flex w-3/5 items-center justify-between">
        <label htmlFor="selectedFoodAmount" className="text-center text-xl font-bold">
          {searchedFood ? searchedFood.name : '식품을 선택해주세요'}
        </label>
        <span> x </span>
        <input
          type="number"
          min={1}
          max={30}
          name="selectedFoodAmount"
          id="selectedFoodAmount"
          defaultValue="1"
          className="h-[2rem] w-[3rem] rounded border-2 border-gray-400 text-center"
          onChange={(e) => {
            onAmountChange(e);
          }}
        />
      </div>
      <Button type="submit" variant="default" size="sm" className="hover:bg-primary/50 m-auto cursor-pointer">
        추가
      </Button>
    </form>
  );
};

interface AddNewFoodProps {
  onModalModeSwitch: () => void;
  howManyTags: number;
  setHowManyTags: (num: number) => void;
}
const AddNewFood = ({ onModalModeSwitch, howManyTags, setHowManyTags }: AddNewFoodProps) => {
  const [keyword, setKeyword] = useState<string>('');
  const [searchedFood, setSearchedFood] = useState<SearchedFood | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  /* 검색 */
  const handleSubmit = (value: string) => {
    setIsSearching(true);
    setKeyword(value);
    // 검색 완료 후 로딩 상태 해제 (실제로는 API 응답 후에 해제)
    setTimeout(() => setIsSearching(false), 1000);
  };

  /* 음식 선택 */
  const onSelectFoodHandler = (foodInfo: SelectedFoodInfo) => {
    const { servingSize, calorie, name, data } = foodInfo;
    const nutritions = {
      protein: parseInt(data.AMT_NUM3),
      fat: parseInt(data.AMT_NUM4),
      carb: parseInt(data.AMT_NUM7),
      sugar: parseInt(data.AMT_NUM8),
      natrium: parseInt(data.AMT_NUM14),
      calories: calorie,
    };
    setSearchedFood({ servingSize, calorie, name, nutritions });
  };

  return (
    <>
      <button
        type="button"
        onClick={onModalModeSwitch}
        className="hover:text-primary hover:border-primary/30 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-all duration-200"
        aria-label="뒤로 가기"
      >
        <MdOutlineKeyboardDoubleArrowLeft size={18} />
        <span>뒤로 가기</span>
      </button>

      <div className="m-auto w-[90%]">
        {isSearching ? <SearchBarSkeleton /> : <SearchBar handleSubmit={handleSubmit} />}
        <div className="hide-scroll-y h-[14.5rem]">
          <FoodList keyword={keyword} isInModal={true} onSelectFoodHandler={onSelectFoodHandler} />
        </div>
      </div>

      <div className="border-t">
        <AddFoodForm searchedFood={searchedFood} howManyTags={howManyTags} setHowManyTags={setHowManyTags} />
      </div>
    </>
  );
};

export default AddNewFood;
