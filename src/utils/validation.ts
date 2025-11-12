/**
 * Утилиты для валидации форм
 */

import {ValidationErrors} from '../types';

/**
 * Проверка корректности email адреса
 */
export const validateEmail = (email: string): string | undefined => {
  if (!email) {
    return 'Email обязателен для заполнения';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Введите корректный email адрес';
  }

  return undefined;
};

/**
 * Проверка корректности пароля
 */
export const validatePassword = (password: string): string | undefined => {
  if (!password) {
    return 'Пароль обязателен для заполнения';
  }

  if (password.length < 8) {
    return 'Пароль должен содержать минимум 8 символов';
  }

  if (!/[A-Z]/.test(password)) {
    return 'Пароль должен содержать хотя бы одну заглавную букву';
  }

  if (!/[a-z]/.test(password)) {
    return 'Пароль должен содержать хотя бы одну строчную букву';
  }

  if (!/[0-9]/.test(password)) {
    return 'Пароль должен содержать хотя бы одну цифру';
  }

  return undefined;
};

/**
 * Валидация всей формы авторизации
 */
export const validateLoginForm = (
  email: string,
  password: string,
): ValidationErrors => {
  const errors: ValidationErrors = {};

  const emailError = validateEmail(email);
  if (emailError) {
    errors.email = emailError;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
};
