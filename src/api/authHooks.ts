/**
 * React Query хуки для авторизации
 */

import {useMutation, UseMutationResult} from '@tanstack/react-query';
import {LoginCredentials, LoginResponse, ApiError} from '../types';
import {mockLoginApi, parseApiError} from './mockAuth';

/**
 * Хук для авторизации пользователя
 */
export const useLogin = (): UseMutationResult<
  LoginResponse,
  ApiError,
  LoginCredentials
> => {
  return useMutation<LoginResponse, ApiError, LoginCredentials>({
    mutationFn: async (credentials: LoginCredentials) => {
      try {
        return await mockLoginApi(credentials);
      } catch (error) {
        const apiError = parseApiError(error);
        throw apiError;
      }
    },
    retry: (failureCount, error) => {
      // Повторять попытку только для сетевых ошибок, максимум 2 раза
      if (error.code === 'NETWORK_ERROR' && failureCount < 2) {
        return true;
      }
      return false;
    },
    retryDelay: attemptIndex => {
      // Экспоненциальная задержка: 1s, 2s
      return Math.min(1000 * 2 ** attemptIndex, 30000);
    },
  });
};
