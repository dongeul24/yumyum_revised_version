'use client';
import React, { ChangeEvent, KeyboardEvent, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useTranslations } from 'next-intl';

interface SearchBarProps {
  handleSubmit: (value: string) => void;
}

const SearchBar = ({ handleSubmit }: SearchBarProps) => {
  const [input, setInput] = useState<string>('');
  const t = useTranslations('home.search');
  /* 입력 값 변경 */
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  /* 입력 값 초기화 */
  const handleReset = () => {
    setInput('');
    handleSubmit('');
  };

  /* 검색 실행 */
  const handleSearch = () => {
    if (input.trim()) {
      handleSubmit(input.trim());
    }
  };

  /* Enter 키로 검색 */
  const handleEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="relative flex gap-2">
      <div className="relative flex-1">
        <input
          className="border-primary w-full rounded-full border-2 px-5 py-2 pr-12 text-sm focus:outline-none sm:text-base"
          type="text"
          placeholder={t('placeholder')}
          value={input}
          onChange={handleChange}
          onKeyDown={handleEnter}
        />
        {input && (
          <button
            className="absolute top-1/2 right-4 -translate-y-1/2 transform cursor-pointer text-gray-400 transition-colors duration-200 hover:text-gray-600"
            onClick={handleReset}
            aria-label="검색어 초기화"
          >
            <FaTimes className="cursor-pointer text-lg" />
          </button>
        )}
      </div>
      <button
        className="bg-primary hover:bg-primary-200 flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white transition-colors duration-200 sm:px-6 sm:text-base"
        onClick={handleSearch}
        disabled={!input.trim()}
        aria-label="검색하기"
      >
        <FaSearch className="text-sm sm:text-base" />
      </button>
    </div>
  );
};

export default SearchBar;
