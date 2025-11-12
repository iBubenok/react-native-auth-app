/**
 * Компонент для отображения сообщений об ошибках
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {colors, typography, spacing, borderRadius} from '../theme';

interface ErrorMessageProps {
  message: string;
  type?: 'error' | 'warning' | 'info';
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  type = 'error',
}) => {
  const getBackgroundColor = () => {
    switch (type) {
      case 'error':
        return `${colors.error}15`;
      case 'warning':
        return `${colors.warning}15`;
      case 'info':
        return `${colors.info}15`;
      default:
        return `${colors.error}15`;
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'error':
        return colors.error;
      case 'warning':
        return colors.warning;
      case 'info':
        return colors.info;
      default:
        return colors.error;
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      default:
        return '❌';
    }
  };

  return (
    <View style={[styles.container, {backgroundColor: getBackgroundColor()}]}>
      <Text style={[styles.icon, {color: getIconColor()}]}>{getIcon()}</Text>
      <Text style={[styles.message, {color: getIconColor()}]}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: typography.fontSize.lg,
    marginRight: spacing.sm,
  },
  message: {
    flex: 1,
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * typography.lineHeight.normal,
  },
});
