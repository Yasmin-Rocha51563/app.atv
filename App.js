// App.js
import React, { useState } from 'react';
import Login from './Login';
import Receitas from './Receitas';

export default function App() {
  const [screen, setScreen] = useState('login'); // tela inicial

  const handleNavigation = (screenName) => {
    setScreen(screenName);
  };

  return screen === 'login' ? (
    <Login onNavigation={handleNavigation} />
  ) : (
    <Receitas onBack={() => handleNavigation('login')} />
  );
}
