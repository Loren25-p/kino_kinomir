import React from 'react';
import { motion } from 'framer-motion';
import { Play, Star, Clock, Calendar } from 'lucide-react';

import { useLanguage } from '@/contexts/LanguageContext';
import HeroSection from '@/components/Home/HeroSection';
import MovieGrid from '@/components/Movies/MovieGrid';
import SectionHeader from '@/components/UI/SectionHeader';

const HomePage: React.FC = () => {
  const { t } = useLanguage();

  // Mock data - в реальном приложении будет загружаться с API
  const trendingMovies = [
    {
      id: '1',
      title: 'Интерстеллар',
      titleEn: 'Interstellar',
      poster: '/api/movies/1/poster',
      backdrop: '/api/movies/1/backdrop',
      rating: 8.6,
      year: 2014,
      duration: 169,
      genres: ['Фантастика', 'Драма', 'Приключения'],
    },
    {
      id: '2',
      title: 'Начало',
      titleEn: 'Inception',
      poster: '/api/movies/2/poster',
      backdrop: '/api/movies/2/backdrop',
      rating: 8.8,
      year: 2010,
      duration: 148,
      genres: ['Фантастика', 'Триллер', 'Боевик'],
    },
    {
      id: '3',
      title: 'Матрица',
      titleEn: 'The Matrix',
      poster: '/api/movies/3/poster',
      backdrop: '/api/movies/3/backdrop',
      rating: 8.7,
      year: 1999,
      duration: 136,
      genres: ['Фантастика', 'Боевик'],
    },
  ];

  const newReleases = [
    {
      id: '4',
      title: 'Дюна: Часть вторая',
      titleEn: 'Dune: Part Two',
      poster: '/api/movies/4/poster',
      backdrop: '/api/movies/4/backdrop',
      rating: 8.4,
      year: 2024,
      duration: 166,
      genres: ['Фантастика', 'Драма', 'Приключения'],
    },
    {
      id: '5',
      title: 'Бедные-несчастные',
      titleEn: 'Poor Things',
      poster: '/api/movies/5/poster',
      backdrop: '/api/movies/5/backdrop',
      rating: 7.9,
      year: 2023,
      duration: 141,
      genres: ['Комедия', 'Драма', 'Романтика'],
    },
  ];

  const recommendedMovies = [
    {
      id: '6',
      title: 'Оппенгеймер',
      titleEn: 'Oppenheimer',
      poster: '/api/movies/6/poster',
      backdrop: '/api/movies/6/backdrop',
      rating: 8.4,
      year: 2023,
      duration: 180,
      genres: ['Драма', 'История', 'Биография'],
    },
    {
      id: '7',
      title: 'Барби',
      titleEn: 'Barbie',
      poster: '/api/movies/7/poster',
      backdrop: '/api/movies/7/backdrop',
      rating: 6.9,
      year: 2023,
      duration: 114,
      genres: ['Комедия', 'Приключения', 'Фэнтези'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero Section */}
      <HeroSection />

      {/* Trending Movies */}
      <motion.section className="py-16 px-4" variants={itemVariants}>
        <div className="container mx-auto">
          <SectionHeader
            title={t('home.trending')}
            subtitle="Самые популярные фильмы прямо сейчас"
            viewAllLink="/movies?sort=trending"
          />
          <MovieGrid movies={trendingMovies} />
        </div>
      </motion.section>

      {/* New Releases */}
      <motion.section className="py-16 px-4 bg-white dark:bg-gray-800" variants={itemVariants}>
        <div className="container mx-auto">
          <SectionHeader
            title={t('home.newReleases')}
            subtitle="Свежие премьеры этого месяца"
            viewAllLink="/movies?sort=newest"
          />
          <MovieGrid movies={newReleases} />
        </div>
      </motion.section>

      {/* Recommended Movies */}
      <motion.section className="py-16 px-4" variants={itemVariants}>
        <div className="container mx-auto">
          <SectionHeader
            title={t('home.recommended')}
            subtitle="Персональные рекомендации для вас"
            viewAllLink="/movies?sort=recommended"
          />
          <MovieGrid movies={recommendedMovies} />
        </div>
      </motion.section>

      {/* Continue Watching */}
      <motion.section className="py-16 px-4 bg-white dark:bg-gray-800" variants={itemVariants}>
        <div className="container mx-auto">
          <SectionHeader
            title={t('home.continueWatching')}
            subtitle="Продолжите с того места, где остановились"
            viewAllLink="/watch-history"
          />
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400 mb-4">
              <Clock className="w-16 h-16 mx-auto mb-4" />
              <p className="text-lg">У вас пока нет истории просмотров</p>
              <p className="text-sm">Начните смотреть фильмы, чтобы продолжить позже</p>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default HomePage;
