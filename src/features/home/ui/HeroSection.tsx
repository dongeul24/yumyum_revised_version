'use client';

import Image from 'next/image';
import { FaArrowDown } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

interface HeroSectionProps {
  onScrollToSearch: () => void;
}

const HeroSection = ({ onScrollToSearch }: HeroSectionProps) => {
  const t = useTranslations('home');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const,
      },
    },
  };

  const arrowVariants = {
    bounce: {
      y: [0, -10, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  };

  return (
    <section className="relative h-[calc(100vh-75px)] w-full overflow-hidden">
      <Image
        src="/img/home/home_main.webp"
        alt="home main image"
        fill
        priority
        className="object-cover brightness-[80%]"
        sizes="100vw"
        style={{
          objectPosition: 'center center',
        }}
      />

      {/* 메인 콘텐츠 */}
      <motion.div
        className="relative z-10 mx-auto mt-[100px] flex max-w-[1200px] flex-col gap-2 px-4 drop-shadow-[0_2px_2px_rgba(0,0,0,1)] sm:mt-[150px] sm:gap-4 sm:px-6 md:mt-[200px] md:px-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 메인 타이틀 */}
        <motion.div className="flex flex-wrap justify-center sm:justify-start" variants={itemVariants}>
          <p className="mt-2 text-center text-2xl font-bold text-white sm:text-left sm:text-3xl md:text-4xl lg:text-5xl">
            {t('main.title1')}&nbsp;
          </p>
          <p className="mt-2 text-center text-2xl font-bold text-white sm:text-left sm:text-3xl md:text-4xl lg:text-5xl">
            {t('main.title2')}
          </p>
        </motion.div>

        {/* 첫 번째 서브타이틀 */}
        <motion.div className="flex flex-wrap justify-center sm:justify-start" variants={itemVariants}>
          <p className="text-center text-base font-bold text-white sm:text-left sm:text-lg md:text-xl">
            {t('main.subtitle-first1')}&nbsp;
          </p>
          <p className="text-center text-base font-bold text-white sm:text-left sm:text-lg md:text-xl">
            {t('main.subtitle-first2')}
          </p>
        </motion.div>

        {/* 두 번째 서브타이틀 */}
        <motion.div className="flex flex-wrap justify-center sm:justify-start" variants={itemVariants}>
          <p className="text-center text-base font-bold text-white sm:text-left sm:text-lg md:text-xl">
            {t('main.subtitle-second1')}&nbsp;
          </p>
          <p className="text-center text-base font-bold text-white sm:text-left sm:text-lg md:text-xl">
            {t('main.subtitle-second2')}
          </p>
        </motion.div>
      </motion.div>

      {/* 하단 화살표 */}
      <motion.div
        className="absolute bottom-6 z-10 flex w-screen flex-col items-center gap-2 sm:bottom-8 sm:gap-4 md:bottom-10"
        variants={itemVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          className="text-primary text-center text-base font-bold drop-shadow-[0_2px_2px_rgba(0,0,0,1)] sm:text-lg md:text-xl"
          variants={itemVariants}
        >
          {t('main.search')}
        </motion.p>

        <motion.button
          className="border-primary hover:bg-primary-100 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 bg-white transition-colors duration-300 sm:h-10 sm:w-10"
          variants={arrowVariants}
          animate="bounce"
          onClick={onScrollToSearch}
          aria-label="검색 섹션으로 스크롤"
        >
          <FaArrowDown className="text-primary text-lg sm:text-xl" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
