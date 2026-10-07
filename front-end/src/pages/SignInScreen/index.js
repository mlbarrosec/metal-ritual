// Tela de login do aplicativo, onde o usuário pode inserir suas credenciais para acessar sua conta.
import React, { useState, useContext } from 'react';
import { Platform, ActivityIndicator, Keyboard } from 'react-native';

import { 
  Container, 
  Page,
  AreaInput, 
  Input, 
  SubmitButton, 
  ButtonText, 
  LinkText, 
  LinkButton } from '../../globalStyles';

import { LoginButtonContainer, LoginGoogleButton, LoginGoogleButtonText, GoogleIcon } from './style';

import { PageTitle } from './style';

import Logo from '../../components/Logo';
import ErrorServicesComponent from '../../components/ErrorServicesComponent';

import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../contexts/auth';

import { useTranslation } from 'react-i18next';

export default function SignInScreen() {

  const navigation = useNavigation();
  const [emailField, setEmailField] = useState('');
  const [passwordField, setPasswordField] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);

  const { signIn, loadingAuth, setLoadingAuth, loginFailed, setLoginFailed , loginWithGoogle, setLoadingGoogleAuth, loadingGoogleAuth } = useContext(AuthContext);

  const { t } = useTranslation();

  // Função para lidar com o login do usuário
  // Utiliza as funções de autenticação do contexto AuthContext para realizar o login com e-mail e senha.
  function handleLogin() {
    if (emailField === '' || passwordField === '')  return;

    validateEmail(emailField) ? setIsEmailValid(true) : setIsEmailValid(false);

    if (!emailField) return;

    Keyboard.dismiss();
    setLoadingAuth(true);
    signIn(emailField, passwordField);
  };

  // Função para lidar com o login do usuário usando o Google
  // Utiliza as funções de autenticação do contexto AuthContext para realizar o login com a conta do Google.
  function handleLoginWithGoogle() {
    setLoadingGoogleAuth(true);
    loginWithGoogle();
  }

  // Função para validar o formato do e-mail usando uma expressão regular
  function validateEmail(text) {
    let email = text;
    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    return regex.test(email);
  }

  return (
    <Page>
      <Container behavior={Platform.OS === 'ios' ? 'padding' : ''} enabled>

        <Logo size="medium" />

        <PageTitle>{t('translations.authScreens.login.title')}</PageTitle>

        <AreaInput>
            <Input
                placeholder={t('translations.authScreens.login.emailPlaceholder')}
                placeholderTextColor="#3a3a3a"
                value={emailField}
                onChangeText={(text) => {    
                  validateEmail(text) ? setIsEmailValid(true) : setIsEmailValid(false);               
                  setEmailField(text)
                  setLoginFailed(false)
                }}
            />
        </AreaInput>

        <AreaInput>
            <Input
                placeholder={t('translations.authScreens.login.passwordPlaceholder')}
                placeholderTextColor="#3a3a3a"
                value={passwordField}
                onChangeText={(text) => setPasswordField(text)}
                secureTextEntry={true}
            />
        </AreaInput>

        <SubmitButton activeOpacity={0.8} onPress={() => handleLogin()} disabled={loadingAuth}>
            {loadingAuth ? (
              <ActivityIndicator style={{ padding: 10 }} size={20} color="#fff" />
            ) : (
              <ButtonText>{t('translations.authScreens.login.signInButtonText')}</ButtonText>
            )}
        </SubmitButton>

        <LinkButton onPress= { () => navigation.navigate('ForgotPassword') }>
            <LinkText>{t('translations.authScreens.login.forgotPasswordLinkText')}</LinkText>
        </LinkButton>

        {loginFailed && (
          <ErrorServicesComponent errorMessage={t('translations.errorMessages.loginFailed')} instructions={t('translations.instructions.loginFailed')} />
        )}

        {isEmailValid === false && emailField !== '' && (
          <ErrorServicesComponent errorMessage={t('translations.errorMessages.invalidEmail')} instructions={t('translations.instructions.invalidEmail')} />
        )}

        <LinkButton onPress= { () => navigation.navigate('SignUpScreen') }>
            <LinkText>{t('translations.authScreens.login.signUpLinkText')}</LinkText>
        </LinkButton>        

        <LoginButtonContainer>
            
              <LoginGoogleButton activeOpacity={0.8} onPress={handleLoginWithGoogle}>
                { loadingGoogleAuth ? (
                  <ActivityIndicator style={{ padding: 10 }} size={20} color="#fff" />
                ) : (
                  <>
                    <GoogleIcon source={require('../../assets/imgs/google-icon.png')} />
                    <LoginGoogleButtonText>{t('translations.authScreens.login.googleSignInButtonText')}</LoginGoogleButtonText>
                  </>
                )}                  
              </LoginGoogleButton>
        </LoginButtonContainer>

      </Container>
    </Page>
  );
}