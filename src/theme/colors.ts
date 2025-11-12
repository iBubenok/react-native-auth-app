/**
 * Цветовая палитра приложения
 */

export const colors = {
  // Основные цвета
  primary: '#007AFF',
  primaryDark: '#0056B3',
  primaryLight: '#3395FF',

  // Цвета состояний
  success: '#34C759',
  error: '#FF3B30',
  warning: '#FF9500',
  info: '#5AC8FA',

  // Нейтральные цвета
  background: '#FFFFFF',
  surface: '#F2F2F7',
  border: '#E5E5EA',

  // Текстовые цвета
  text: {
    primary: '#000000',
    secondary: '#8E8E93',
    disabled: '#C7C7CC',
    inverse: '#FFFFFF',
  },

  // Цвета для инпутов
  input: {
    background: '#F2F2F7',
    border: '#E5E5EA',
    borderFocused: '#007AFF',
    borderError: '#FF3B30',
    placeholder: '#8E8E93',
  },

  // Оверлеи
  overlay: 'rgba(0, 0, 0, 0.3)',
  disabled: 'rgba(0, 0, 0, 0.1)',
};

export type Colors = typeof colors;
