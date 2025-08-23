import React from 'react';
import { motion } from 'framer-motion';
import { Play, Star, Clock, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '@/contexts/LanguageContext';
import Button from '@/components/UI/Button';

const HeroSection: React.FC = () => {
  const { t, language } = useLanguage();

  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: 0.2,
        ease: 'easeOut',
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/api/movies/1/backdrop')`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl">
          <motion.div
            className="text-white"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Movie Info */}
            <motion.div variants={contentVariants}>
              <div className="flex items-center space-x-4 mb-4">
                <span className="px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                  {language === 'ru' ? 'Фильм' : 'Movie'}
                </span>
                <span className="px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full backdrop-blur-sm">
                  2024
                </span>
                <span className="px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full backdrop-blur-sm">
                  PG-13
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                {language === 'ru' ? 'Дюна: Часть вторая' : 'Dune: Part Two'}
              </h1>

              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
                {language === 'ru' 
                  ? 'Пол Атрейдес объединяется с Чаньи и фременами, чтобы вести войну против заговорщиков, которые убили его семью.'
                  : 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.'
                }
              </p>

              {/* Movie Stats */}
              <div className="flex items-center space-x-6 mb-8 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-medium">8.4</span>
                  <span className="text-sm">/10</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>166 мин</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>2024</span>
                </div>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['Фантастика', 'Драма', 'Приключения'].map((genre, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-white/10 text-white text-sm rounded-full backdrop-blur-sm border border-white/20"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              variants={buttonVariants}
            >
              <Button
                size="lg"
                className="text-lg px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white"
                icon={<Play className="w-6 h-6" />}
              >
                {t('movie.play')}
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10"
                icon={<Play className="w-6 h-6" />}
              >
                {t('movie.trailer')}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
