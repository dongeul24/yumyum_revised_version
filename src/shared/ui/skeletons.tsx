import { Skeleton } from '@/shared/ui/skeleton';

// 음식 아이템 스켈레톤
export const FoodItemSkeleton = () => (
  <div className="border-primary flex flex-col gap-2 border-b p-5">
    <Skeleton className="bg-primary-100 h-6 w-3/4" />
    <Skeleton className="bg-primary-100 h-4 w-20" />
    <div className="flex flex-wrap gap-x-4 gap-y-2">
      <Skeleton className="bg-primary-100 h-4 w-16" />
      <Skeleton className="bg-primary-100 h-4 w-20" />
      <Skeleton className="bg-primary-100 h-4 w-18" />
      <Skeleton className="bg-primary-100 h-4 w-22" />
    </div>
    <Skeleton className="bg-primary-100 h-8 w-16 self-start rounded" />
  </div>
);

// 음식 정보 박스 스켈레톤
export const FoodInfoBoxSkeleton = () => (
  <div className="space-y-3">
    <Skeleton className="bg-primary-100 mx-auto h-6 w-32" />
    <Skeleton className="bg-primary-100 mx-auto h-4 w-20" />
    <Skeleton className="bg-primary-100 mx-auto h-4 w-24" />
    <div className="space-y-2">
      <Skeleton className="bg-primary-100 mx-auto h-4 w-24" />
      <Skeleton className="bg-primary-100 mx-auto h-4 w-20" />
      <Skeleton className="bg-primary-100 mx-auto h-4 w-28" />
    </div>
    <Skeleton className="bg-primary-100 mx-auto h-8 w-16 rounded" />
  </div>
);

// 음식 태그 박스 스켈레톤
export const FoodTagBoxSkeleton = () => (
  <div className="border-primary/30 flex h-40 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed p-4">
    <div className="w-full space-y-3">
      <Skeleton className="bg-primary-100 mx-auto h-4 w-32" />
      <div className="flex flex-wrap justify-center gap-2">
        <Skeleton className="bg-primary-100 h-6 w-16 rounded-lg" />
        <Skeleton className="bg-primary-100 h-6 w-20 rounded-lg" />
        <Skeleton className="bg-primary-100 h-6 w-18 rounded-lg" />
      </div>
    </div>
  </div>
);

// 그래프 스켈레톤
export const GraphSkeleton = () => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <Skeleton className="bg-primary-100 h-8 w-24" />
      <Skeleton className="bg-primary-100 h-8 w-32" />
    </div>
    <Skeleton className="bg-primary-100 h-64 w-full rounded-lg" />
    <div className="flex justify-center space-x-4">
      <Skeleton className="bg-primary-100 h-4 w-16" />
      <Skeleton className="bg-primary-100 h-4 w-20" />
      <Skeleton className="bg-primary-100 h-4 w-18" />
    </div>
  </div>
);

// 검색바 스켈레톤
export const SearchBarSkeleton = () => (
  <div className="flex gap-2">
    <Skeleton className="bg-primary-100 h-10 flex-1 rounded-lg" />
    <Skeleton className="bg-primary-100 h-10 w-20 rounded-lg" />
  </div>
);

// 캘린더 섹션 스켈레톤
export const CalendarSectionSkeleton = () => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <Skeleton className="bg-primary-100 h-8 w-32" />
      <Skeleton className="bg-primary-100 h-8 w-24" />
    </div>
    <div className="grid grid-cols-7 gap-2">
      {Array.from({ length: 35 }).map((_, i) => (
        <Skeleton key={i} className="bg-primary-100 h-16 w-full rounded-lg" />
      ))}
    </div>
  </div>
);

// 페이지 로딩 스켈레톤
export const PageSkeleton = () => (
  <div className="space-y-6 p-4">
    <Skeleton className="bg-primary-100 h-8 w-48" />
    <Skeleton className="bg-primary-100 h-64 w-full rounded-lg" />
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Skeleton className="bg-primary-100 h-32 w-full rounded-lg" />
      <Skeleton className="bg-primary-100 h-32 w-full rounded-lg" />
    </div>
  </div>
);
