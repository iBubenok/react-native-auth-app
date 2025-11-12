/**
 * Экран авторизации с полной валидацией и обработкой ошибок
 */

import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {Input, Button, ErrorMessage} from '../components';
import {useLogin, MockScenario, setMockScenario} from '../api';
import {validateLoginForm} from '../utils';
import {ValidationErrors, AuthErrorCode} from '../types';
import {colors, typography, spacing} from '../theme';

export const LoginScreen: React.FC = () => {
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

  // Валидация в реальном времени
  const validateForm = useCallback(() => {
    const errors = validateLoginForm(email, password);
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [email, password]);

  // Обработка изменения email
  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (touched.email) {
      validateForm();
    }
  };

  // Обработка изменения пароля
  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (touched.password) {
      validateForm();
    }
  };

  // Обработка потери фокуса
  const handleEmailBlur = () => {
    setTouched(prev => ({...prev, email: true}));
    validateForm();
  };

  const handlePasswordBlur = () => {
    setTouched(prev => ({...prev, password: true}));
    validateForm();
  };

  // Отправка формы
  const handleSubmit = async () => {
    // Отметить все поля как touched
    setTouched({email: true, password: true});

    // Валидация
    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    // Отправка запроса
    try {
      const result = await loginMutation.mutateAsync({
        email,
        password,
      });

      if (result.success) {
        console.log('Login successful:', result.user);
        // Здесь можно добавить навигацию или другую логику
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  // Быстрая установка тестовых данных
  const fillTestCredentials = () => {
    setEmail('test@example.com');
    setPassword('Password123!');
  };

  // Получение сообщения об ошибке API
  const getErrorMessage = () => {
    if (loginMutation.error) {
      return loginMutation.error.message;
    }
    return null;
  };

  // Получение типа сообщения об ошибке
  const getErrorType = (): 'error' | 'warning' | 'info' => {
    if (loginMutation.error?.code === AuthErrorCode.MAINTENANCE_MODE) {
      return 'info';
    }
    if (loginMutation.error?.code === AuthErrorCode.RATE_LIMIT_ERROR) {
      return 'warning';
    }
    return 'error';
  };

  const errorMessage = getErrorMessage();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Добро пожаловать</Text>
            <Text style={styles.subtitle}>
              Войдите в свой аккаунт, чтобы продолжить
            </Text>
          </View>

          <View style={styles.form}>
            {errorMessage && (
              <ErrorMessage message={errorMessage} type={getErrorType()} />
            )}

            <Input
              label="Email"
              placeholder="example@mail.com"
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
              label="Пароль"
              placeholder="Введите пароль"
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
              title="Войти"
              onPress={handleSubmit}
              loading={loginMutation.isPending}
              disabled={loginMutation.isPending}
              fullWidth
              size="large"
              style={styles.submitButton}
            />

            <TouchableOpacity
              onPress={fillTestCredentials}
              style={styles.testButton}
              disabled={loginMutation.isPending}>
              <Text style={styles.testButtonText}>
                Использовать тестовые данные
              </Text>
            </TouchableOpacity>
          </View>

          {/* Панель для тестирования различных сценариев */}
          <View style={styles.testPanel}>
            <Text style={styles.testPanelTitle}>Тестовые сценарии:</Text>
            <View style={styles.testScenarios}>
              <TestScenarioButton
                title="Успех"
                scenario={MockScenario.SUCCESS}
                disabled={loginMutation.isPending}
              />
              <TestScenarioButton
                title="Неверные данные"
                scenario={MockScenario.INVALID_CREDENTIALS}
                disabled={loginMutation.isPending}
              />
              <TestScenarioButton
                title="Сеть"
                scenario={MockScenario.NETWORK_ERROR}
                disabled={loginMutation.isPending}
              />
              <TestScenarioButton
                title="Сервер"
                scenario={MockScenario.SERVER_ERROR}
                disabled={loginMutation.isPending}
              />
              <TestScenarioButton
                title="Timeout"
                scenario={MockScenario.TIMEOUT}
                disabled={loginMutation.isPending}
              />
              <TestScenarioButton
                title="Rate Limit"
                scenario={MockScenario.RATE_LIMIT}
                disabled={loginMutation.isPending}
              />
              <TestScenarioButton
                title="Блокировка"
                scenario={MockScenario.ACCOUNT_LOCKED}
                disabled={loginMutation.isPending}
              />
              <TestScenarioButton
                title="Обслуживание"
                scenario={MockScenario.MAINTENANCE}
                disabled={loginMutation.isPending}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// Компонент кнопки для выбора тестового сценария
interface TestScenarioButtonProps {
  title: string;
  scenario: MockScenario;
  disabled: boolean;
}

const TestScenarioButton: React.FC<TestScenarioButtonProps> = ({
  title,
  scenario,
  disabled,
}) => {
  const handlePress = () => {
    setMockScenario(scenario);
  };

  return (
    <Button
      title={title}
      onPress={handlePress}
      variant="outline"
      size="small"
      disabled={disabled}
      style={styles.scenarioButton}
      textStyle={styles.scenarioButtonText}
    />
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing['2xl'],
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing['2xl'],
  },
  title: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    lineHeight: typography.fontSize.base * typography.lineHeight.normal,
  },
  form: {
    marginBottom: spacing.xl,
  },
  submitButton: {
    marginTop: spacing.md,
  },
  testButton: {
    marginTop: spacing.md,
    alignItems: 'center',
    padding: spacing.sm,
  },
  testButtonText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  testPanel: {
    marginTop: spacing.xl,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 8,
  },
  testPanelTitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  testScenarios: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  scenarioButton: {
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  scenarioButtonText: {
    fontSize: typography.fontSize.xs,
  },
});
