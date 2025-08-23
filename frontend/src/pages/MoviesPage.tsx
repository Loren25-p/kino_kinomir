import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import MovieGrid from '@/components/Movies/MovieGrid';
import { mockMovies } from '@/data/mockData';

const MoviesPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl font-bold mb-8 text-gray-900 dark:text-white"
        >
          {t('movies')}
        </motion.h1>
        
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 mb-6">
            <select className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option value="">{t('allGenres')}</option>
              <option value="action">Action</option>
              <option value="comedy">Comedy</option>
              <option value="drama">Drama</option>
            </select>
            
            <select className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option value="">{t('allYears')}</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
            
            <select className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
              <option value="">{t('sortBy')}</option>
              <option value="rating">{t('rating')}</option>
              <option value="year">{t('year')}</option>
              <option value="title">{t('title')}</option>
            </select>
          </div>
        </div>

        <MovieGrid movies={mockMovies} />
      </div>
    </motion.div>
  );
};

export default MoviesPage;
