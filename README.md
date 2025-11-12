# AuthApp - Экран авторизации

Реализация экрана авторизации для React Native с комплексной обработкой ошибок и валидацией форм.

**Автор:** Yan Bubenok ([yan@bubenok.com](mailto:yan@bubenok.com))

## Обзор

AuthApp представляет собой полнофункциональное решение для авторизации пользователей в мобильном приложении. Реализация включает:

- ✅ Валидацию форм в реальном времени
- ✅ Комплексную обработку всех типов ошибок API
- ✅ Переиспользуемые UI компоненты
- ✅ Типизацию TypeScript
- ✅ Интеграцию с React Query для управления состоянием
- ✅ Мок API с различными сценариями ошибок
- ✅ Адаптивный дизайн и поддержку клавиатуры

## Требования

- Node.js >= 18
- React Native CLI
- Xcode (для iOS)
- Android Studio (для Android)

## Установка

### 1. Установка зависимостей

```bash
cd AuthApp
npm install
```

### 2. Установка iOS зависимостей (только для macOS)

```bash
cd ios
pod install
cd ..
```

## Запуск приложения

### Android

```bash
npm run android
```

### iOS

```bash
npm run ios
```

### Metro Bundler

Если Metro не запустился автоматически:

```bash
npm start
```

## Структура проекта

```
AuthApp/
├── src/
│   ├── api/                    # API и React Query хуки
│   │   ├── mockAuth.ts         # Мок API с различными сценариями
│   │   ├── authHooks.ts        # React Query хуки для авторизации
│   │   └── index.ts
│   ├── components/             # Переиспользуемые компоненты
│   │   ├── Input.tsx           # Компонент поля ввода
│   │   ├── Button.tsx          # Компонент кнопки
│   │   ├── ErrorMessage.tsx    # Компонент отображения ошибок
│   │   └── index.ts
│   ├── screens/                # Экраны приложения
│   │   ├── LoginScreen.tsx     # Экран авторизации
│   │   └── index.ts
│   ├── theme/                  # Система дизайна
│   │   ├── colors.ts           # Цветовая палитра
│   │   ├── typography.ts       # Типографика
│   │   ├── spacing.ts          # Система отступов
│   │   └── index.ts
│   ├── types/                  # TypeScript типы
│   │   ├── auth.types.ts       # Типы для авторизации
│   │   └── index.ts
│   └── utils/                  # Утилиты
│       ├── validation.ts       # Валидация форм
│       └── index.ts
├── App.tsx                     # Главный компонент приложения
├── index.js                    # Точка входа
└── package.json
```

## Использование

### Базовый сценарий

1. Запустите приложение
2. Введите тестовые данные или используйте кнопку "Использовать тестовые данные":
   - Email: `test@example.com`
   - Пароль: `Password123!`
3. Нажмите "Войти"

### Тестирование различных сценариев ошибок

На экране авторизации доступна панель для быстрого переключения между различными сценариями:

- **Успех** - успешная авторизация
- **Неверные данные** - неверный email или пароль
- **Сеть** - ошибка сетевого подключения
- **Сервер** - внутренняя ошибка сервера
- **Timeout** - превышено время ожидания
- **Rate Limit** - слишком много попыток входа
- **Блокировка** - аккаунт заблокирован
- **Обслуживание** - сервис на техническом обслуживании

### Валидация

Приложение выполняет валидацию в реальном времени:

**Email:**
- Обязательное поле
- Корректный формат email

**Пароль:**
- Минимум 8 символов
- Хотя бы одна заглавная буква
- Хотя бы одна строчная буква
- Хотя бы одна цифра

## API

### Мок API

Мок API имитирует реальное поведение сервера с задержками и различными сценариями ответов.

```typescript
import { mockLoginApi, setMockScenario, MockScenario } from './src/api';

// Установка сценария
setMockScenario(MockScenario.INVALID_CREDENTIALS);

// Выполнение запроса
const response = await mockLoginApi({
  email: 'test@example.com',
  password: 'Password123!',
});
```

### React Query хук

```typescript
import { useLogin } from './src/api';

const loginMutation = useLogin();

const handleLogin = async () => {
  try {
    const result = await loginMutation.mutateAsync({
      email,
      password,
    });
    console.log('Success:', result);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

## Компоненты

### Input

Переиспользуемый компонент поля ввода с поддержкой валидации и ошибок.

```typescript
<Input
  label="Email"
  placeholder="example@mail.com"
  value={email}
  onChangeText={setEmail}
  error={errors.email}
  touched={touched.email}
  keyboardType="email-address"
/>
```

### Button

Гибкий компонент кнопки с различными вариантами и состояниями.

```typescript
<Button
  title="Войти"
  onPress={handleSubmit}
  loading={isLoading}
  disabled={isDisabled}
  variant="primary"
  size="large"
  fullWidth
/>
```

### ErrorMessage

Компонент для отображения сообщений об ошибках.

```typescript
<ErrorMessage
  message="Неверный email или пароль"
  type="error"
/>
```

## Обработка ошибок

Все типы ошибок обрабатываются централизованно:

```typescript
enum AuthErrorCode {
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  NETWORK_ERROR = 'NETWORK_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  TIMEOUT_ERROR = 'TIMEOUT_ERROR',
  RATE_LIMIT_ERROR = 'RATE_LIMIT_ERROR',
  ACCOUNT_LOCKED = 'ACCOUNT_LOCKED',
  MAINTENANCE_MODE = 'MAINTENANCE_MODE',
}
```

Каждая ошибка имеет понятное пользователю сообщение на русском языке.

## Производительность

- Оптимизированный рендеринг компонентов
- Мемоизация вычислений
- Эффективное управление состоянием через React Query
- Кеширование и повторные запросы для сетевых ошибок

## Доступность

- Поддержка автозаполнения
- Корректные типы контента для автозаполнения
- Адаптация под клавиатуру
- Безопасный ввод пароля с переключением видимости

## Безопасность

- Валидация на стороне клиента
- Безопасное хранение паролей (secureTextEntry)
- Отсутствие хранения чувствительных данных в коде
- Подготовка для интеграции с реальным API

## Развертывание

### Подготовка к продакшену

1. Замените мок API на реальный эндпоинт:

```typescript
// src/api/authHooks.ts
export const useLogin = () => {
  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const response = await fetch('https://api.example.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      return response.json();
    },
  });
};
```

2. Удалите или скройте панель тестовых сценариев
3. Настройте переменные окружения для API endpoints
4. Добавьте обработку токенов и сессий

## Поддержка

По вопросам и предложениям обращайтесь к автору:

**Yan Bubenok**
Email: [yan@bubenok.com](mailto:yan@bubenok.com)

## Лицензия

Проект создан в рамках тестового задания.
