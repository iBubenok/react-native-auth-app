# 🤝 Contributing to AuthApp

Спасибо за интерес к проекту! Мы рады любому вкладу.

## 📋 Как внести вклад

### 1. Fork репозитория

Нажмите кнопку "Fork" в правом верхнем углу GitHub.

### 2. Клонируйте ваш fork

```bash
git clone https://github.com/iBubenok/react-native-auth-app
cd react-native-auth-app
```

### 3. Создайте ветку для изменений

```bash
git checkout -b feature/your-feature-name
# или
git checkout -b fix/your-bugfix-name
```

### 4. Внесите изменения

- Следуйте существующему стилю кода
- Добавьте комментарии на русском языке
- Убедитесь что TypeScript компилируется без ошибок
- Проверьте ESLint

### 5. Проверьте код

```bash
# TypeScript проверка
npx tsc --noEmit

# ESLint проверка
npm run lint

# Запустите приложение и протестируйте
npm run android  # или npm run ios
```

### 6. Закоммитьте изменения

```bash
git add .
git commit -m "feat: описание вашей фичи

Детальное описание что было сделано и почему."
```

**Формат коммитов:**
- `feat:` - новая функциональность
- `fix:` - исправление бага
- `docs:` - изменения в документации
- `style:` - форматирование кода
- `refactor:` - рефакторинг кода
- `test:` - добавление тестов
- `chore:` - изменения в конфигурации

### 7. Отправьте изменения

```bash
git push origin feature/your-feature-name
```

### 8. Создайте Pull Request

1. Перейдите на страницу оригинального репозитория
2. Нажмите "New Pull Request"
3. Выберите вашу ветку
4. Опишите ваши изменения
5. Нажмите "Create Pull Request"

## 📝 Гайдлайны

### Стиль кода

- Используйте TypeScript
- Следуйте существующим ESLint правилам
- Форматируйте код с Prettier
- Комментарии на русском языке

### Именование

- Компоненты: `PascalCase` (например, `LoginScreen`)
- Функции: `camelCase` (например, `handleSubmit`)
- Константы: `UPPER_SNAKE_CASE` (например, `API_URL`)
- Файлы компонентов: `PascalCase.tsx`
- Файлы утилит: `camelCase.ts`

### Структура компонентов

```typescript
/**
 * Описание компонента
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface ComponentProps {
  // props описание
}

export const Component: React.FC<ComponentProps> = ({prop1, prop2}) => {
  // логика

  return (
    <View style={styles.container}>
      {/* JSX */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // стили
  },
});
```

## 🐛 Сообщение о багах

При обнаружении бага создайте Issue с:
- Описанием проблемы
- Шагами для воспроизведения
- Ожидаемым поведением
- Фактическим поведением
- Скриншотами (если применимо)
- Версией React Native и ОС

## 💡 Предложение идей

Хотите предложить новую функцию? Создайте Issue с:
- Описанием функции
- Обоснованием необходимости
- Примерами использования
- Возможной реализацией

## ✅ Checklist перед Pull Request

- [ ] Код компилируется без ошибок TypeScript
- [ ] ESLint не показывает предупреждений
- [ ] Приложение запускается и работает
- [ ] Добавлены комментарии к новому коду
- [ ] Обновлена документация (если нужно)
- [ ] Соблюден стиль кода проекта

## 📞 Контакты

**Автор проекта:** Yan Bubenok
**Email:** [yan@bubenok.com](mailto:yan@bubenok.com)

Если у вас есть вопросы, не стесняйтесь спрашивать!

---

**Спасибо за вклад в проект! 🎉**
