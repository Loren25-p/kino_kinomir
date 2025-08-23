import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Github
} from 'lucide-react';

import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: language === 'ru' ? 'О нас' : 'About Us', href: '/about' },
      { name: language === 'ru' ? 'Карьера' : 'Careers', href: '/careers' },
      { name: language === 'ru' ? 'Пресс-центр' : 'Press', href: '/press' },
      { name: language === 'ru' ? 'Блог' : 'Blog', href: '/blog' },
    ],
    support: [
      { name: language === 'ru' ? 'Помощь' : 'Help Center', href: '/help' },
      { name: language === 'ru' ? 'Контакты' : 'Contact Us', href: '/contact' },
      { name: language === 'ru' ? 'Сообщество' : 'Community', href: '/community' },
      { name: language === 'ru' ? 'Статус' : 'Status', href: '/status' },
    ],
    legal: [
      { name: language === 'ru' ? 'Условия использования' : 'Terms of Service', href: '/terms' },
      { name: language === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy', href: '/privacy' },
      { name: language === 'ru' ? 'Права и безопасность' : 'Rights & Safety', href: '/rights' },
      { name: language === 'ru' ? 'Cookies' : 'Cookies', href: '/cookies' },
    ],
    features: [
      { name: language === 'ru' ? 'Фильмы' : 'Movies', href: '/movies' },
      { name: language === 'ru' ? 'Сериалы' : 'Series', href: '/series' },
      { name: language === 'ru' ? 'Жанры' : 'Genres', href: '/genres' },
      { name: language === 'ru' ? 'Коллекции' : 'Collections', href: '/collections' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'YouTube', href: '#', icon: Youtube },
    { name: 'GitHub', href: '#', icon: Github },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center space-x-2 mb-6">
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-white font-bold text-xl">K</span>
              </motion.div>
              <span className="text-2xl font-bold">Kino Kinomir</span>
            </Link>
            
            <p className="text-gray-400 mb-6 max-w-md">
              {language === 'ru' 
                ? 'Откройте для себя мир кино с нашим онлайн-кинотеатром. Тысячи фильмов и сериалов в высоком качестве, доступные в любое время и в любом месте.'
                : 'Discover the world of cinema with our online movie theater. Thousands of movies and series in high quality, available anytime and anywhere.'
              }
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5" />
                <span>support@kinokinomir.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5" />
                <span>+7 (800) 555-0123</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>{language === 'ru' ? 'Москва, Россия' : 'Moscow, Russia'}</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'ru' ? 'Компания' : 'Company'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'ru' ? 'Поддержка' : 'Support'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'ru' ? 'Правовая информация' : 'Legal'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              <p>
                © {currentYear} Kino Kinomir. {language === 'ru' ? 'Все права защищены.' : 'All rights reserved.'}
              </p>
              <p className="mt-1">
                {language === 'ru' 
                  ? 'Сделано с ❤️ для любителей кино'
                  : 'Made with ❤️ for movie lovers'
                }
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary-600 transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
