import React from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Play, Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '@/contexts/LanguageContext';
import MovieCard from './MovieCard';

interface Movie {
  id: string;
  title: string;
  titleEn: string;
  poster: string;
  backdrop: string;
  rating: number;
  year: number;
  duration: number;
  genres: string[];
}

interface MovieGridProps {
  movies: Movie[];
  columns?: 2 | 3 | 4 | 5 | 6;
  showViewAll?: boolean;
  viewAllLink?: string;
}

const MovieGrid: React.FC<MovieGridProps> = ({ 
  movies, 
  columns = 4, 
  showViewAll = false,
  viewAllLink 
}) => {
  const { t, language } = useLanguage();

  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
    5: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6',
  };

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

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400">
          <p className="text-lg">Фильмы не найдены</p>
          <p className="text-sm">Попробуйте изменить параметры поиска</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className={`grid ${gridCols[columns]} gap-6`}>
        {movies.map((movie, index) => (
          <motion.div key={movie.id} variants={itemVariants}>
            <MovieCard movie={movie} />
          </motion.div>
        ))}
      </div>

      {showViewAll && viewAllLink && (
        <motion.div 
          className="text-center"
          variants={itemVariants}
        >
          <Link
            to={viewAllLink}
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            {t('common.view')} {t('common.all')}
            <Plus className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
};

export default MovieGrid;
