/**
 * auth.routes.js
 *
 * Define as rotas de autenticação do aplicativo.
 * Utiliza o Stack Navigator para gerenciar a navegação entre
 * a tela de login (SignInScreen) e a tela de cadastro (SignUpScreen).
 * Essas rotas são exibidas quando o usuário não está autenticado.
 */

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SignInScreen from "../pages/SignInScreen";
import SignUpScreen from "../pages/SignUpScreen";
import ForgotPassword from "../pages/ForgotPassword";

const AuthStack = createNativeStackNavigator();

function AuthRoutes() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen 
        name="SignInScreen" 
        component={SignInScreen} 
        options={{ headerShown: false }}    
    />


      <AuthStack.Screen 
        name="SignUpScreen" 
        component={SignUpScreen} 
        options={{ headerShown: false }}    
      />

      <AuthStack.Screen 
        name="ForgotPassword" 
        component={ForgotPassword} 
        options={{ headerShown: false }}    
      />      
    </AuthStack.Navigator>
  );
}

export default AuthRoutes;