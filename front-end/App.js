import React from 'react';

import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

import Routes from './src/routes';
import AuthProvider from './src/contexts/auth';
import UserProvider from './src/contexts/userContext';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <NavigationContainer>      
      <AuthProvider>
        <UserProvider>
          <SafeAreaProvider>
            <StatusBar backgroundColor="#1a1a1a" barStyle="dark-content"></StatusBar>
            <SafeAreaView style={{ flex: 1 }}>              
              <Routes />
            </SafeAreaView>
          </SafeAreaProvider>
        </UserProvider>
      </AuthProvider>
    </NavigationContainer>
  );
}

// o App.js é o ponto de entrada da aplicação React Native. Ele configura a navegação, o contexto de autenticação e a barra de status do aplicativo. A função App retorna um componente que envolve toda a aplicação com o NavigationContainer, permitindo a navegação entre telas, e o AuthProvider e o UserProvider, fornecendo o contexto de autenticação e o contexto do usuário para os componentes filhos. A StatusBar é configurada para ter um fundo escuro e texto claro, garantindo uma boa visibilidade.
