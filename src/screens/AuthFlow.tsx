/**
 * Флоу авторизации с навигацией между экранами
 * Sign In → Two-Factor Authentication
 */

import React, {useState} from 'react';
import {LoginScreenFigma} from './LoginScreenFigma';
import {TwoFactorScreen} from './TwoFactorScreen';

type Screen = 'login' | '2fa';

export const AuthFlow: React.FC = () => {
  const [currentScreen] = useState<Screen>('login');

  if (currentScreen === '2fa') {
    return <TwoFactorScreen />;
  }

  return <LoginScreenFigma />;
};
