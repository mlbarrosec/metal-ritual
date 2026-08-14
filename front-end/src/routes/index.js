import React, { useEffect, useState, useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';

import AuthRoutes from './auth.routes';
import AppRoutes from './app.route';

import InitialScreen from '../pages/InitialScreen';
import { AuthContext } from '../contexts/auth';

function Routes() {
  const isLoading = false; 
  
  const [isInitialScreen, setIsInitialScreen] = useState(true);
  const { isAuthenticated } = useContext(AuthContext);
  
  useEffect(() => {
    // Simulação de carregamento inicial para exibição da tela inicial
    const timer = setTimeout(() => {
      setIsInitialScreen(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (

    isInitialScreen ? (
      <InitialScreen />
    ) :
    isAuthenticated ? (
        <AppRoutes />
    ) : (
        <AuthRoutes />
    )
  )

}

export default Routes;


/**
 * Componente principal de rotas da aplicação.
 *
 * Este arquivo é responsável por controlar qual conjunto de rotas será exibido
 * ao usuário com base no estado de autenticação.
 *
 * - Se o usuário estiver autenticado (`isAuthenticated = true`), as rotas
 *   autenticadas (área logada) serão renderizadas.
 * - Caso contrário, as rotas de autenticação (`AuthRoutes`) serão exibidas,
 *   como as telas de login e cadastro.
 *
 * O estado `isLoading` pode ser utilizado para exibir um indicador de
 * carregamento enquanto as informações de autenticação são verificadas.
 * 
 * AppRoutes: Contém as rotas acessíveis apenas para usuários autenticados.
 * AuthRoutes: Contém as rotas de autenticação, como login e cadastro.
 * InitialScreen: Tela inicial exibida antes da verificação de autenticação.
 */

