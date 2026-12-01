import React, { useCallback, useEffect } from 'react';

import { StatusBar, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

import Routes from './src/routes';
import AuthProvider from './src/contexts/auth';
import UserProvider from './src/contexts/userContext';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import * as SplashScreen from 'expo-splash-screen';

import {  useFonts } from 'expo-font';

import './src/i18n'; // importa a configuração do i18next para internacionalização

// Notificações
import { scheduleDailyNotification } from './src/services/notifications';

SplashScreen.preventAutoHideAsync();

export default function App() {

  const [fontsLoaded, fontError] = useFonts({
    'Unbounded': require('./src/assets/fonts/Unbounded-Regular.ttf'),
    'Unbounded-Bold': require('./src/assets/fonts/Unbounded-Bold.ttf'),
    'Unbounded-Italic': require('./src/assets/fonts/Unbounded-Light.ttf'),
    'Cookie-Regular': require('./src/assets/fonts/Cookie-Regular.ttf')
  })

  // callback esperando as fontes carregarem antes de esconder a tela de splash
  // useCallback é usado para criar uma função memoizada que será chamada quando o layout da raiz for montado.
  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
    scheduleDailyNotification();    
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }


  return (    
    <NavigationContainer>      
      <AuthProvider>
        <UserProvider>
          <SafeAreaProvider>
            <StatusBar backgroundColor="#1a1a1a" barStyle="light-content"></StatusBar>                        
              <Routes />            
          </SafeAreaProvider>
        </UserProvider>
      </AuthProvider>
    </NavigationContainer>    
  );
}

// o App.js é o ponto de entrada da aplicação React Native. Ele configura a navegação, o contexto de autenticação e a barra de status do aplicativo. A função App retorna um componente que envolve toda a aplicação com o NavigationContainer, permitindo a navegação entre telas, e o AuthProvider e o UserProvider, fornecendo o contexto de autenticação e o contexto do usuário para os componentes filhos. A StatusBar é configurada para ter um fundo escuro e texto claro, garantindo uma boa visibilidade.
