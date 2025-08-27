'use client';
import React, { useState, forwardRef } from 'react';
import SearchBar from '@/shared/components/SearchBar';
import FoodList from '@/shared/components/FoodList';
import { useTranslations } from 'next-intl';

const SearchSection = forwardRef<HTMLDivElement>((props, ref) => {
  const [keyword, setKeyword] = useState<string>('');
  const t = useTranslations('home.search');
  /* 검색 */
  const handleSubmit = (value: string) => {
    setKeyword(value);
  };

  return (
    <div ref={ref} className="mx-auto max-w-[1200px] px-10">
      <p className="common-title mb-12 text-center">{t('title')}</p>
      <div className="m-5 flex flex-col gap-5">
        <SearchBar handleSubmit={handleSubmit} />
        <FoodList keyword={keyword} />
      </div>
    </div>
  );
});

SearchSection.displayName = 'SearchSection';

export default SearchSection;
