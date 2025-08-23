import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'ru' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translations
const translations = {
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.movies': 'Фильмы',
    'nav.series': 'Сериалы',
    'nav.search': 'Поиск',
    'nav.profile': 'Профиль',
    'nav.favorites': 'Избранное',
    'nav.watchLater': 'Смотреть позже',
    'nav.watchHistory': 'История просмотров',
    'nav.login': 'Войти',
    'nav.register': 'Регистрация',
    'nav.logout': 'Выйти',

    // Common
    'common.loading': 'Загрузка...',
    'common.error': 'Произошла ошибка',
    'common.retry': 'Повторить',
    'common.cancel': 'Отмена',
    'common.save': 'Сохранить',
    'common.delete': 'Удалить',
    'common.edit': 'Редактировать',
    'common.add': 'Добавить',
    'common.search': 'Поиск',
    'common.filter': 'Фильтр',
    'common.sort': 'Сортировка',
    'common.view': 'Просмотр',
    'common.duration': 'Длительность',
    'common.rating': 'Рейтинг',
    'common.year': 'Год',
    'common.genre': 'Жанр',
    'common.country': 'Страна',

    // Home page
    'home.hero.title': 'Добро пожаловать в мир кино',
    'home.hero.subtitle': 'Откройте для себя лучшие фильмы и сериалы',
    'home.hero.cta': 'Начать просмотр',
    'home.trending': 'Популярное',
    'home.newReleases': 'Новинки',
    'home.recommended': 'Рекомендуемое',
    'home.continueWatching': 'Продолжить просмотр',

    // Movie details
    'movie.play': 'Смотреть',
    'movie.trailer': 'Трейлер',
    'movie.addToFavorites': 'В избранное',
    'movie.removeFromFavorites': 'Убрать из избранного',
    'movie.addToWatchLater': 'Смотреть позже',
    'movie.removeFromWatchLater': 'Убрать из списка',
    'movie.similar': 'Похожие фильмы',
    'movie.cast': 'В ролях',
    'movie.director': 'Режиссер',
    'movie.writer': 'Сценарист',
    'movie.reviews': 'Отзывы',
    'movie.addReview': 'Добавить отзыв',
    'movie.rating': 'Оценить',

    // Auth
    'auth.login.title': 'Вход в аккаунт',
    'auth.register.title': 'Регистрация',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.confirmPassword': 'Подтвердите пароль',
    'auth.firstName': 'Имя',
    'auth.lastName': 'Фамилия',
    'auth.forgotPassword': 'Забыли пароль?',
    'auth.rememberMe': 'Запомнить меня',
    'auth.noAccount': 'Нет аккаунта?',
    'auth.hasAccount': 'Уже есть аккаунт?',
    'auth.loginButton': 'Войти',
    'auth.registerButton': 'Зарегистрироваться',

    // Profile
    'profile.title': 'Профиль',
    'profile.editProfile': 'Редактировать профиль',
    'profile.changePassword': 'Изменить пароль',
    'profile.subscription': 'Подписка',
    'profile.settings': 'Настройки',
    'profile.notifications': 'Уведомления',
    'profile.privacy': 'Приватность',

    // Search
    'search.placeholder': 'Поиск фильмов, сериалов, актеров...',
    'search.results': 'Результаты поиска',
    'search.noResults': 'Ничего не найдено',
    'search.filters': 'Фильтры',
    'search.sortBy': 'Сортировать по',
    'search.genre': 'Жанр',
    'search.year': 'Год',
    'search.rating': 'Рейтинг',
    'search.duration': 'Длительность',
    'search.country': 'Страна',

    // Player
    'player.play': 'Воспроизвести',
    'player.pause': 'Пауза',
    'player.stop': 'Стоп',
    'player.fullscreen': 'Полноэкранный режим',
    'player.volume': 'Громкость',
    'player.subtitles': 'Субтитры',
    'player.quality': 'Качество',
    'player.speed': 'Скорость',
    'player.next': 'Следующий',
    'player.previous': 'Предыдущий',
    'player.rewind': 'Перемотка назад',
    'player.forward': 'Перемотка вперед',

    // Errors
    'error.notFound': 'Страница не найдена',
    'error.unauthorized': 'Необходима авторизация',
    'error.forbidden': 'Доступ запрещен',
    'error.serverError': 'Ошибка сервера',
    'error.networkError': 'Ошибка сети',
    'error.validationError': 'Ошибка валидации',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.movies': 'Movies',
    'nav.series': 'Series',
    'nav.search': 'Search',
    'nav.profile': 'Profile',
    'nav.favorites': 'Favorites',
    'nav.watchLater': 'Watch Later',
    'nav.watchHistory': 'Watch History',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.logout': 'Logout',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.retry': 'Retry',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.add': 'Add',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',
    'common.view': 'View',
    'common.duration': 'Duration',
    'common.rating': 'Rating',
    'common.year': 'Year',
    'common.genre': 'Genre',
    'common.country': 'Country',

    // Home page
    'home.hero.title': 'Welcome to the world of cinema',
    'home.hero.subtitle': 'Discover the best movies and series',
    'home.hero.cta': 'Start Watching',
    'home.trending': 'Trending',
    'home.newReleases': 'New Releases',
    'home.recommended': 'Recommended',
    'home.continueWatching': 'Continue Watching',

    // Movie details
    'movie.play': 'Watch',
    'movie.trailer': 'Trailer',
    'movie.addToFavorites': 'Add to Favorites',
    'movie.removeFromFavorites': 'Remove from Favorites',
    'movie.addToWatchLater': 'Add to Watch Later',
    'movie.removeFromWatchLater': 'Remove from Watch Later',
    'movie.similar': 'Similar Movies',
    'movie.cast': 'Cast',
    'movie.director': 'Director',
    'movie.writer': 'Writer',
    'movie.reviews': 'Reviews',
    'movie.addReview': 'Add Review',
    'movie.rating': 'Rate',

    // Auth
    'auth.login.title': 'Sign In',
    'auth.register.title': 'Sign Up',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.firstName': 'First Name',
    'auth.lastName': 'Last Name',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.rememberMe': 'Remember Me',
    'auth.noAccount': "Don't have an account?",
    'auth.hasAccount': 'Already have an account?',
    'auth.loginButton': 'Sign In',
    'auth.registerButton': 'Sign Up',

    // Profile
    'profile.title': 'Profile',
    'profile.editProfile': 'Edit Profile',
    'profile.changePassword': 'Change Password',
    'profile.subscription': 'Subscription',
    'profile.settings': 'Settings',
    'profile.notifications': 'Notifications',
    'profile.privacy': 'Privacy',

    // Search
    'search.placeholder': 'Search movies, series, actors...',
    'search.results': 'Search Results',
    'search.noResults': 'No results found',
    'search.filters': 'Filters',
    'search.sortBy': 'Sort by',
    'search.genre': 'Genre',
    'search.year': 'Year',
    'search.rating': 'Rating',
    'search.duration': 'Duration',
    'search.country': 'Country',

    // Player
    'player.play': 'Play',
    'player.pause': 'Pause',
    'player.stop': 'Stop',
    'player.fullscreen': 'Fullscreen',
    'player.volume': 'Volume',
    'player.subtitles': 'Subtitles',
    'player.quality': 'Quality',
    'player.speed': 'Speed',
    'player.next': 'Next',
    'player.previous': 'Previous',
    'player.rewind': 'Rewind',
    'player.forward': 'Forward',

    // Errors
    'error.notFound': 'Page not found',
    'error.unauthorized': 'Unauthorized',
    'error.forbidden': 'Forbidden',
    'error.serverError': 'Server error',
    'error.networkError': 'Network error',
    'error.validationError': 'Validation error',
  },
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'ru' || savedLanguage === 'en')) {
      return savedLanguage;
    }
    
    // Check browser language
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === 'ru') {
      return 'ru';
    }
    
    return 'en';
  });

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
