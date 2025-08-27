import { FoodType } from '@/shared/types/Food';
import { PaginationType } from '@/shared/types/Pagination';
import { useInfiniteQuery } from '@tanstack/react-query';

interface SearchProps {
  keyword: string;
}

export const useSearch = ({ keyword }: SearchProps) => {
  const fetchData = async ({ pageParam = 1 }) => {
    try {
      const res = await fetch(`/api/search?page=${pageParam}&keyword=${encodeURIComponent(keyword)}`);

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data: PaginationType<FoodType> = await res.json();
      return data;
    } catch (error) {
      console.error('Search API error:', error);
      throw error;
    }
  };

  // keyword가 실제로 의미있는 값일 때만 활성화
  const shouldEnable = keyword.trim().length > 0;

  const { data, fetchNextPage, hasNextPage, isPending, isError, refetch } = useInfiniteQuery({
    queryKey: ['search', keyword],
    queryFn: fetchData,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    enabled: shouldEnable, // 공백 제거 후 길이 체크
    retry: 2, // 실패 시 2번 재시도
    retryDelay: 1000, // 재시도 간격 1초
    staleTime: 5 * 60 * 1000, // 5분간 데이터 캐시 유지
    gcTime: 10 * 60 * 1000, // 10분간 캐시 유지
  });

  return {
    data,
    fetchNextPage,
    hasNextPage,
    isPending,
    isError,
    refetch,
    isEnabled: shouldEnable, // 추가: 쿼리가 활성화되었는지 확인
  };
};
