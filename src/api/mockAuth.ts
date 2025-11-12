/**
 * Мок API для авторизации с различными сценариями ошибок
 */

import {
  LoginCredentials,
  LoginResponse,
  ApiError,
  AuthErrorCode,
} from '../types';

/**
 * Конфигурация для тестирования различных сценариев
 */
export enum MockScenario {
  SUCCESS = 'SUCCESS',
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  NETWORK_ERROR = 'NETWORK_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
  TIMEOUT = 'TIMEOUT',
  RATE_LIMIT = 'RATE_LIMIT',
  ACCOUNT_LOCKED = 'ACCOUNT_LOCKED',
  MAINTENANCE = 'MAINTENANCE',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
}

/**
 * Текущий сценарий для тестирования (можно менять в runtime)
 */
let currentScenario: MockScenario = MockScenario.SUCCESS;

export const setMockScenario = (scenario: MockScenario) => {
  currentScenario = scenario;
};

export const getCurrentScenario = (): MockScenario => {
  return currentScenario;
};

/**
 * Тестовые учетные данные
 */
const VALID_CREDENTIALS = {
  email: 'test@example.com',
  password: 'Password123!',
};

/**
 * Имитация задержки сети
 */
const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Мок API функция для авторизации
 */
export const mockLoginApi = async (
  credentials: LoginCredentials,
): Promise<LoginResponse> => {
  // Имитация задержки сети (500ms - 1500ms)
  const delayTime = Math.random() * 1000 + 500;
  await delay(delayTime);

  // Обработка различных сценариев
  switch (currentScenario) {
    case MockScenario.SUCCESS:
      if (
        credentials.email === VALID_CREDENTIALS.email &&
        credentials.password === VALID_CREDENTIALS.password
      ) {
        return {
          success: true,
          token: 'mock-jwt-token-' + Date.now(),
          user: {
            id: '1',
            email: credentials.email,
            name: 'Тестовый Пользователь',
            avatar: 'https://i.pravatar.cc/150?img=1',
          },
        };
      } else {
        throw new Error(
          JSON.stringify({
            code: AuthErrorCode.INVALID_CREDENTIALS,
            message: 'Неверный email или пароль',
          } as ApiError),
        );
      }

    case MockScenario.INVALID_CREDENTIALS:
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.INVALID_CREDENTIALS,
          message:
            'Неверный email или пароль. Проверьте данные и попробуйте снова.',
        } as ApiError),
      );

    case MockScenario.NETWORK_ERROR:
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.NETWORK_ERROR,
          message:
            'Ошибка подключения к сети. Проверьте интернет-соединение и повторите попытку.',
        } as ApiError),
      );

    case MockScenario.SERVER_ERROR:
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.SERVER_ERROR,
          message:
            'Внутренняя ошибка сервера. Пожалуйста, попробуйте позже или обратитесь в поддержку.',
        } as ApiError),
      );

    case MockScenario.TIMEOUT:
      await delay(10000); // Имитация долгого ответа
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.TIMEOUT_ERROR,
          message:
            'Превышено время ожидания ответа от сервера. Проверьте соединение и попробуйте снова.',
        } as ApiError),
      );

    case MockScenario.RATE_LIMIT:
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.RATE_LIMIT_ERROR,
          message:
            'Слишком много попыток входа. Пожалуйста, подождите 5 минут и попробуйте снова.',
        } as ApiError),
      );

    case MockScenario.ACCOUNT_LOCKED:
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.ACCOUNT_LOCKED,
          message:
            'Ваш аккаунт был заблокирован из-за подозрительной активности. Обратитесь в службу поддержки.',
        } as ApiError),
      );

    case MockScenario.MAINTENANCE:
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.MAINTENANCE_MODE,
          message:
            'Сервис временно недоступен из-за технического обслуживания. Пожалуйста, попробуйте позже.',
        } as ApiError),
      );

    case MockScenario.VALIDATION_ERROR:
      throw new Error(
        JSON.stringify({
          code: AuthErrorCode.VALIDATION_ERROR,
          message: 'Ошибка валидации данных',
          field: 'email',
        } as ApiError),
      );

    default:
      return {
        success: true,
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: '1',
          email: credentials.email,
          name: 'Тестовый Пользователь',
        },
      };
  }
};

/**
 * Утилита для парсинга ошибок API
 */
export const parseApiError = (error: unknown): ApiError => {
  if (error instanceof Error) {
    try {
      const parsed = JSON.parse(error.message);
      return parsed as ApiError;
    } catch {
      return {
        code: AuthErrorCode.NETWORK_ERROR,
        message: error.message || 'Неизвестная ошибка',
      };
    }
  }

  return {
    code: AuthErrorCode.NETWORK_ERROR,
    message: 'Неизвестная ошибка',
  };
};
