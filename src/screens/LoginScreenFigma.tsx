/**
 * Экран авторизации по дизайну из Figma
 * Минималистичный дизайн с центрированной карточкой
 */

import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {Input, Button, ErrorMessage} from '../components';
import {useLogin} from '../api';
import {validateLoginForm} from '../utils';
import {ValidationErrors} from '../types';
import {colors, typography, spacing} from '../theme';

export const LoginScreenFigma: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {},
  );

  const loginMutation = useLogin();

  const validateForm = useCallback(() => {
    const errors = validateLoginForm(email, password);
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [email, password]);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (touched.email) {
      validateForm();
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (touched.password) {
      validateForm();
    }
  };

  const handleEmailBlur = () => {
    setTouched(prev => ({...prev, email: true}));
    validateForm();
  };

  const handlePasswordBlur = () => {
    setTouched(prev => ({...prev, password: true}));
    validateForm();
  };

  const handleSubmit = async () => {
    setTouched({email: true, password: true});

    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    try {
      const result = await loginMutation.mutateAsync({
        email,
        password,
      });

      if (result.success) {
        console.log('Login successful:', result.user);
        // Переход на экран 2FA или главный экран
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const getErrorMessage = () => {
    if (loginMutation.error) {
      return loginMutation.error.message;
    }
    return null;
  };

  const errorMessage = getErrorMessage();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F7" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Центрированная карточка */}
          <View style={styles.card}>
            {/* Логотип */}
            <View style={styles.logoContainer}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoIconText}>C</Text>
              </View>
              <Text style={styles.logoText}>Connect</Text>
            </View>

            {/* Заголовок */}
            <Text style={styles.title}>Sign in to your account to</Text>
            <Text style={styles.title}>continue</Text>

            {/* Форма */}
            <View style={styles.form}>
              {errorMessage && (
                <ErrorMessage message={errorMessage} type="error" />
              )}

              <Input
                label="Email address"
                placeholder="Enter your email"
                value={email}
                onChangeText={handleEmailChange}
                onBlur={handleEmailBlur}
                error={validationErrors.email}
                touched={touched.email}
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                editable={!loginMutation.isPending}
              />

              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={handlePasswordChange}
                onBlur={handlePasswordBlur}
                error={validationErrors.password}
                touched={touched.password}
                secureTextEntry
                autoComplete="password"
                textContentType="password"
                editable={!loginMutation.isPending}
              />

              <Button
                title="Sign in"
                onPress={handleSubmit}
                loading={loginMutation.isPending}
                disabled={loginMutation.isPending}
                fullWidth
                size="large"
                style={styles.submitButton}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing['2xl'],
    paddingHorizontal: spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.background,
    borderRadius: 16,
    padding: spacing['2xl'],
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  logoIconText: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.inverse,
  },
  logoText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    textAlign: 'center',
    lineHeight: typography.fontSize.xl * 1.3,
  },
  form: {
    marginTop: spacing.xl,
  },
  submitButton: {
    marginTop: spacing.md,
  },
});
