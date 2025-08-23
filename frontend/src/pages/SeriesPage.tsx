import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const SeriesPage: React.FC = () => {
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
          {t('series')}
        </motion.h1>
        
        <div className="text-center py-16">
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('comingSoon')}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default SeriesPage;
