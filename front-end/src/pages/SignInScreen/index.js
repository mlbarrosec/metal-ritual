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

export default function SignInScreen() {

  const navigation = useNavigation();
  const [emailField, setEmailField] = useState('');
  const [passwordField, setPasswordField] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);

  const { signIn, loadingAuth, setLoadingAuth, loginFailed, setLoginFailed , loginWithGoogle, setLoadingGoogleAuth, loadingGoogleAuth } = useContext(AuthContext);

  function handleLogin() {
    if (emailField === '' || passwordField === '')  return;

    validateEmail(emailField) ? setIsEmailValid(true) : setIsEmailValid(false);

    if (!emailField) return;

    Keyboard.dismiss();
    setLoadingAuth(true);
    signIn(emailField, passwordField);
  };

  function handleLoginWithGoogle() {
    setLoadingGoogleAuth(true);
    loginWithGoogle();
  }

  function validateEmail(text) {
    let email = text;
    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    return regex.test(email);
  }

  return (
    <Page>
      <Container behavior={Platform.OS === 'ios' ? 'padding' : ''} enabled>

        <Logo size="medium" />

        <PageTitle>Login</PageTitle>

        <AreaInput>
            <Input
                placeholder="Digite seu e-mail"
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
                placeholder="Digite sua senha"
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
              <ButtonText>Let´s Go</ButtonText>
            )}
        </SubmitButton>

        <LinkButton onPress= { () => navigation.navigate('ForgotPassword') }>
            <LinkText>Esqueci minha senha!</LinkText>
        </LinkButton>

        {loginFailed && (
          <ErrorServicesComponent errorMessage="Falha ao fazer login!" instructions="Verifique seu e-mail e senha." />
        )}

        {isEmailValid === false && emailField !== '' && (
          <ErrorServicesComponent errorMessage="E-mail inválido!" instructions="Por favor, insira um e-mail válido." />
        )}

        <LinkButton onPress= { () => navigation.navigate('SignUpScreen') }>
            <LinkText>Criar uma conta!</LinkText>
        </LinkButton>        

        <LoginButtonContainer>
            
              <LoginGoogleButton activeOpacity={0.8} onPress={handleLoginWithGoogle}>
                { loadingGoogleAuth ? (
                  <ActivityIndicator style={{ padding: 10 }} size={20} color="#fff" />
                ) : (
                  <>
                    <GoogleIcon source={require('../../assets/imgs/google-icon.png')} />
                    <LoginGoogleButtonText>Login com Google</LoginGoogleButtonText>
                  </>
                )}                  
              </LoginGoogleButton>
        </LoginButtonContainer>

      </Container>
    </Page>
  );
}