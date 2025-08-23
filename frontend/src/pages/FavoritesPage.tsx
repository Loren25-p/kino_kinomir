import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import MovieGrid from '@/components/Movies/MovieGrid';
import { mockMovies } from '@/data/mockData';

const FavoritesPage: React.FC = () => {
  const { t } = useLanguage();
  const favoriteMovies = mockMovies.slice(0, 3); // Mock favorites

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-3 mb-8"
        >
          <Heart className="w-8 h-8 text-red-500" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            {t('favorites')}
          </h1>
        </motion.div>
        
        {favoriteMovies.length > 0 ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {favoriteMovies.length} {t('moviesInFavorites')}
            </p>
            <MovieGrid movies={favoriteMovies} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center py-16"
          >
            <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {t('noFavorites')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {t('noFavoritesDescription')}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default FavoritesPage;
