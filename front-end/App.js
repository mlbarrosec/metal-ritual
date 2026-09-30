import React, { useCallback } from 'react';

import { StatusBar, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

import Routes from './src/routes';
import AuthProvider from './src/contexts/auth';
import UserProvider from './src/contexts/userContext';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import * as SplashScreen from 'expo-splash-screen';

import {  useFonts } from 'expo-font';

SplashScreen.preventAutoHideAsync();

export default function App() {

  const [fontsLoaded, fontError] = useFonts({
    'Unbounded': require('./src/assets/fonts/Unbounded-Regular.ttf'),
    'Unbounded-Bold': require('./src/assets/fonts/Unbounded-Bold.ttf'),
    'Unbounded-Italic': require('./src/assets/fonts/Unbounded-Light.ttf'),
  })

  // callback esperando as fontes carregarem antes de esconder a tela de splash
  // useCallback é usado para criar uma função memoizada que será chamada quando o layout da raiz for montado.
  const onLayoutRootView = useCallback(async () => {    
    if(fontsLoaded || fontError) {      
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError])

  if (!fontsLoaded && !fontError) {
    return null; // Render nothing while fonts are loading
  }


  return (
    <View style={{ flex: 1 }} onReady={onLayoutRootView}>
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
    </View>
  );
}

// o App.js é o ponto de entrada da aplicação React Native. Ele configura a navegação, o contexto de autenticação e a barra de status do aplicativo. A função App retorna um componente que envolve toda a aplicação com o NavigationContainer, permitindo a navegação entre telas, e o AuthProvider e o UserProvider, fornecendo o contexto de autenticação e o contexto do usuário para os componentes filhos. A StatusBar é configurada para ter um fundo escuro e texto claro, garantindo uma boa visibilidade.
