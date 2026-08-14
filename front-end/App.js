import React from 'react';

import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

import Routes from './src/routes';
import AuthProvider from './src/contexts/auth';

export default function App() {
  return (
    <NavigationContainer>      
      <AuthProvider>
        <StatusBar backgroundColor="#1a1a1a" barStyle="dark-content"></StatusBar>
        <Routes />
      </AuthProvider>
    </NavigationContainer>
  );
}

// o App.js é o ponto de entrada da aplicação React Native. Ele configura a navegação, o contexto de autenticação e a barra de status do aplicativo. A função App retorna um componente que envolve toda a aplicação com o NavigationContainer, permitindo a navegação entre telas, e o AuthProvider, fornecendo o contexto de autenticação para os componentes filhos. A StatusBar é configurada para ter um fundo escuro e texto claro, garantindo uma boa visibilidade.
