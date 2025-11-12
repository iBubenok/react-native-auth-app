/**
 * Главный компонент приложения
 * @author Yan Bubenok <yan@bubenok.com>
 */

import React from 'react';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {LoginScreen} from './src/screens';

// Создаем экземпляр QueryClient с оптимальными настройками
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 минут
      gcTime: 10 * 60 * 1000, // 10 минут (ранее cacheTime)
    },
    mutations: {
      retry: false,
    },
  },
});

function App(): React.JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>
      <LoginScreen />
    </QueryClientProvider>
  );
}

export default App;
