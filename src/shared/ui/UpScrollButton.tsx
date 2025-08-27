'use client';

import { useState, useEffect } from 'react';
import { IoIosArrowUp } from 'react-icons/io';

interface UpScrollButtonProps {
  className?: string;
  scrollThreshold?: number; // 스크롤 버튼이 나타날 임계값
}

const UpScrollButton = ({ className = '', scrollThreshold = 300 }: UpScrollButtonProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > scrollThreshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, [scrollThreshold]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className={`bg-primary hover:bg-primary/90 focus:ring-primary fixed right-6 bottom-6 z-50 h-12 w-12 cursor-pointer rounded-full text-white shadow-lg transition-all duration-300 hover:scale-110 focus:ring-2 focus:ring-offset-2 focus:outline-none ${className} `}
      aria-label="맨 위로 스크롤"
    >
      <IoIosArrowUp className="mx-auto h-6 w-6" />
    </button>
  );
};

export default UpScrollButton;
