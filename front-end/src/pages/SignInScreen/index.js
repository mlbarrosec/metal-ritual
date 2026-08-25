import React, { useState, useContext } from 'react';
import { Platform, ActivityIndicator, Keyboard, ImageBackground } from 'react-native';

import { 
    Container, 
    Page,
    AreaInput, 
    Input, 
    SubmitButton, 
    ButtonText, 
    LinkText, 
    LinkButton } from '../../globalStyles';

import { PageTitle, LoginFailContainer, LoginFailText } from './style';

import Logo from '../../components/Logo';

import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../contexts/auth';
import { Feather } from '@expo/vector-icons';

export default function SignInScreen() {

  const navigation = useNavigation();
  const [emailField, setEmailField] = useState('');
  const [passwordField, setPasswordField] = useState('');

  const { signIn, loadingAuth, setLoadingAuth, loginFailed, setLoginFailed} = useContext(AuthContext);

  function handleLogin() {
    if (emailField === '' || passwordField === '') return;

    Keyboard.dismiss();
    setLoadingAuth(true);
    signIn(emailField, passwordField);
  };

  return (
    <Page>
      <Container behavior={Platform.OS === 'ios' ? 'padding' : ''} enabled>

        <Logo size="small" />

        <PageTitle>Login</PageTitle>

        <AreaInput>
            <Input
                placeholder="Digite seu e-mail"
                value={emailField}
                onChangeText={(text) => { 
                  setEmailField(text)
                  setLoginFailed(false)
                }}
            />
        </AreaInput>

        <AreaInput>
            <Input
                placeholder="Digite sua senha"
                value={passwordField}
                onChangeText={(text) => setPasswordField(text)}
                secureTextEntry={true}
            />
        </AreaInput>

        <SubmitButton activeOpacity={0.8} onPress={handleLogin} disabled={loadingAuth}>
            {loadingAuth ? (
              <ActivityIndicator style={{ padding: 10 }} size={20} color="#fff" />
            ) : (
              <ButtonText>Let´s Go</ButtonText>
            )}
        </SubmitButton>

        {loginFailed && (
          <LoginFailContainer>
            <Feather name="alert-circle" size={30} color="#F75F5B" style={{ marginRight: 5 }} />
            <LoginFailText>Falha ao fazer login.</LoginFailText>
            <LoginFailText>Verifique seu e-mail e senha.</LoginFailText>
          </LoginFailContainer>
        )}

        <LinkButton onPress= { () => navigation.navigate('SignUpScreen') }>
            <LinkText>Criar uma conta!</LinkText>
        </LinkButton>

      </Container>
    </Page>
  );
}