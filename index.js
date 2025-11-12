/**
 * @format
 */

import {AppRegistry} from 'react-native';
// import App from './App'; // Оригинальная версия с панелью тестирования
import AppFigma from './AppFigma'; // Версия по дизайну Figma
import {name as appName} from './app.json';

// Используем версию Figma по умолчанию
// Для возврата к оригинальной версии раскомментируйте App и замените AppFigma на App
AppRegistry.registerComponent(appName, () => AppFigma);
