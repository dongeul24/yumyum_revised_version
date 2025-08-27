'use client';
import { useSearch } from '@/shared/hooks/useSearch';
import FoodItem from './FoodItem';
import { FoodType } from '@/shared/types/Food';
import { useEffect, useRef, useCallback } from 'react';
import { SelectedFoodInfo } from '@/shared/types/SelectedFoodInfo';
import { Spinner } from '@/shared/ui';
import { useTranslations } from 'next-intl';

interface FoodListProps {
  keyword: string;
  isInModal?: boolean;
  onSelectFoodHandler?: (selectedFood: SelectedFoodInfo) => void;
}

const FoodList = ({ keyword, isInModal, onSelectFoodHandler }: FoodListProps) => {
  const observerRef = useRef<HTMLDivElement>(null);
  const isModal = isInModal ?? false;
  const onSelectFood = onSelectFoodHandler ?? null;
  const t = useTranslations('home.search.foodlist');

  const { data, fetchNextPage, hasNextPage, isPending, isError, refetch, isEnabled } = useSearch({ keyword });

  // 무한 스크롤 로직
  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasNextPage && !isPending) {
        fetchNextPage();
      }
    },
    [hasNextPage, isPending, fetchNextPage],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1, // 10%만 보여도 감지
      rootMargin: '100px', // 하단에서 100px 전에 미리 로드
    });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [handleIntersection]);

  // 재시도 핸들러
  const handleRetry = () => {
    refetch();
  };

  // 검색어를 입력하지 않은 경우 (가장 먼저 체크)
  if (!keyword.trim()) {
    return (
      <div className="flex h-40 flex-col items-center justify-center">
        <p className="text-gray-600">{t('default')}</p>
      </div>
    );
  }

  // 로딩 상태 (keyword가 있고 실제로 API 호출 중일 때만)
  if (isEnabled && isPending && !data) {
    return <Spinner size="xl" text={t('searching')} className="h-40" />;
  }

  // 에러 상태
  if (isError) {
    return (
      <div className="flex h-40 flex-col items-center justify-center">
        <p className="mb-4 text-red-500">{t('error')}</p>
        <button
          onClick={handleRetry}
          className="bg-primary hover:bg-primary-200 cursor-pointer rounded-lg px-4 py-2 text-white transition-colors"
        >
          {t('retry')}
        </button>
      </div>
    );
  }

  // 검색어를 입력했지만 데이터가 존재하지 않는 경우
  if (data && data.pages.length > 0 && (!data.pages[0].data || data.pages[0].data.length === 0)) {
    return (
      <div className="flex h-40 flex-col items-center justify-center">
        <p className="text-gray-600">{t('no-food')}</p>
        <p className="mt-2 text-sm text-gray-500">{t('retry-word')}</p>
      </div>
    );
  }

  // 데이터가 없는 경우
  if (!data || data.pages.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center">
        <p className="text-gray-600">{t('no-result')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {data.pages.map((page, pageIndex) =>
        page.data?.map((food: FoodType) => (
          <FoodItem
            key={`${food.FOOD_CD}-${pageIndex}`}
            data={food}
            isInModal={isModal}
            onSelectFoodHandler={onSelectFood}
          />
        )),
      )}

      {/* 다음 페이지 로딩 인디케이터 */}
      {hasNextPage && (
        <div ref={observerRef}>
          <Spinner size="sm" text={t('more-result')} />
        </div>
      )}

      {/* 모든 데이터 로드 완료 */}
      {!hasNextPage && data.pages.length > 0 && (
        <div className="py-4 text-center">
          <p className="text-sm text-gray-500">{t('all-results')}</p>
        </div>
      )}
    </div>
  );
};

export default FoodList;
