import { lazy } from 'react';

// import { SearchPage } from '@/comics/pages/search/SearchPage';
export const SearchPage = lazy(
  () => import('@/heroes/pages/search/SearchPage'),
);