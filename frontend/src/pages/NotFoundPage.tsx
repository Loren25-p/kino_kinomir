import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Button from '@/components/UI/Button';

const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-9xl font-bold text-primary-600 dark:text-primary-400 mb-4">
            404
          </h1>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {t('pageNotFound')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {t('pageNotFoundDescription')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <Link to="/">
            <Button fullWidth>
              <Home className="w-5 h-5 mr-2" />
              {t('goHome')}
            </Button>
          </Link>
          
          <Link to="/search">
            <Button variant="secondary" fullWidth>
              <Search className="w-5 h-5 mr-2" />
              {t('searchMovies')}
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
