import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Heart, Clock, Star, Calendar, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Button from '@/components/UI/Button';
import { mockMovies } from '@/data/mockData';

const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  
  // In a real app, fetch movie by ID
  const movie = mockMovies[0]; // Mock movie for demo

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {t('movieNotFound')}
          </h2>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        
        <div className="absolute bottom-0 left-0 right-0 z-20 p-8">
          <div className="container mx-auto">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl"
            >
              <h1 className="text-5xl font-bold text-white mb-4">{movie.title}</h1>
              
              <div className="flex items-center gap-4 mb-6 text-white/90">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{movie.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-5 h-5" />
                  <span>{movie.year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-5 h-5" />
                  <span>{movie.duration}</span>
                </div>
              </div>

              <p className="text-lg text-white/90 mb-8 leading-relaxed">
                {movie.description}
              </p>

              <div className="flex gap-4">
                <Button size="lg" className="bg-primary-600 hover:bg-primary-700">
                  <Play className="w-5 h-5 mr-2" />
                  {t('watch')}
                </Button>
                <Button variant="secondary" size="lg">
                  <Heart className="w-5 h-5 mr-2" />
                  {t('addToFavorites')}
                </Button>
                <Button variant="secondary" size="lg">
                  <Clock className="w-5 h-5 mr-2" />
                  {t('watchLater')}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8"
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {t('description')}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {movie.description}
              </p>
            </motion.div>

            {/* Genres */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                {t('genres')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                {t('movieInfo')}
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t('rating')}:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{movie.rating}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t('year')}:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{movie.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t('duration')}:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{movie.duration}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieDetailPage;
