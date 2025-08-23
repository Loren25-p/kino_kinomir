import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Play, Heart, Plus, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '@/contexts/LanguageContext';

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

interface MovieCardProps {
  movie: Movie;
  showActions?: boolean;
  showGenres?: boolean;
  showRating?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ 
  movie, 
  showActions = true,
  showGenres = true,
  showRating = true
}) => {
  const { t, language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handleWatchLater = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWatchLater(!isWatchLater);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}ч ${mins}м` : `${mins}м`;
  };

  return (
    <motion.div
      className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/movies/${movie.id}`}>
        {/* Poster Image */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={movie.poster}
            alt={language === 'ru' ? movie.title : movie.titleEn}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/placeholder-movie.jpg';
            }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Play Button Overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              scale: isHovered ? 1 : 0.8 
            }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
              <Play className="w-8 h-8 text-gray-900 ml-1" />
            </div>
          </motion.div>

          {/* Action Buttons */}
          {showActions && (
            <div className="absolute top-3 right-3 flex flex-col space-y-2">
              <motion.button
                onClick={handleFavorite}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isFavorite 
                    ? 'bg-red-500 text-white shadow-lg' 
                    : 'bg-black/50 text-white hover:bg-black/70'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </motion.button>
              
              <motion.button
                onClick={handleWatchLater}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isWatchLater 
                    ? 'bg-blue-500 text-white shadow-lg' 
                    : 'bg-black/50 text-white hover:bg-black/70'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Eye className={`w-5 h-5 ${isWatchLater ? 'fill-current' : ''}`} />
              </motion.button>
            </div>
          )}

          {/* Rating Badge */}
          {showRating && (
            <div className="absolute top-3 left-3 bg-black/70 text-white px-2 py-1 rounded-lg flex items-center space-x-1 text-sm font-medium">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span>{movie.rating}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">
            {language === 'ru' ? movie.title : movie.titleEn}
          </h3>

          {/* Meta Info */}
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-3">
            <span>{movie.year}</span>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(movie.duration)}</span>
            </div>
          </div>

          {/* Genres */}
          {showGenres && movie.genres && (
            <div className="flex flex-wrap gap-1">
              {movie.genres.slice(0, 2).map((genre, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                >
                  {genre}
                </span>
              ))}
              {movie.genres.length > 2 && (
                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                  +{movie.genres.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;
