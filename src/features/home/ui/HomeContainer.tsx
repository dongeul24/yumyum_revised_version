'use client';

import { useRef } from 'react';
import HeroSection from './HeroSection';
import SearchSection from '@/features/home/ui/SearchSection';
import { UpScrollButton } from '@/shared/ui';

const HomeContainer = () => {
  const searchSectionRef = useRef<HTMLDivElement>(null);

  // SearchSection으로 스크롤하는 함수
  const scrollToSearch = () => {
    searchSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <HeroSection onScrollToSearch={scrollToSearch} />
      <SearchSection ref={searchSectionRef} />
      <UpScrollButton scrollThreshold={500} />
    </>
  );
};

export default HomeContainer;
