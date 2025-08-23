import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import Layout from '@/components/Layout/Layout';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import ProtectedRoute from '@/components/Auth/ProtectedRoute';

// Lazy load pages for code splitting
const HomePage = React.lazy(() => import('@/pages/HomePage'));
const MoviesPage = React.lazy(() => import('@/pages/MoviesPage'));
const MovieDetailPage = React.lazy(() => import('@/pages/MovieDetailPage'));
const SeriesPage = React.lazy(() => import('@/pages/SeriesPage'));
const SearchPage = React.lazy(() => import('@/pages/SearchPage'));
const ProfilePage = React.lazy(() => import('@/pages/ProfilePage'));
const FavoritesPage = React.lazy(() => import('@/pages/FavoritesPage'));
const WatchLaterPage = React.lazy(() => import('@/pages/WatchLaterPage'));
const WatchHistoryPage = React.lazy(() => import('@/pages/WatchHistoryPage'));
const LoginPage = React.lazy(() => import('@/pages/LoginPage'));
const RegisterPage = React.lazy(() => import('@/pages/RegisterPage'));
const NotFoundPage = React.lazy(() => import('@/pages/NotFoundPage'));

const App: React.FC = () => {
  return (
    <AnimatePresence mode="wait">
      <Layout>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/movies" element={<MoviesPage />} />
            <Route path="/movies/:id" element={<MovieDetailPage />} />
            <Route path="/series" element={<SeriesPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <FavoritesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/watch-later"
              element={
                <ProtectedRoute>
                  <WatchLaterPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/watch-history"
              element={
                <ProtectedRoute>
                  <WatchHistoryPage />
                </ProtectedRoute>
              }
            />

            {/* 404 page */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </AnimatePresence>
  );
};

export default App;
