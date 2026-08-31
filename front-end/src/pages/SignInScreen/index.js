import React, { useState, useContext } from 'react';
import { Platform, ActivityIndicator, Keyboard} from 'react-native';

import { 
    Container, 
    Page,
    AreaInput, 
    Input, 
    SubmitButton, 
    ButtonText, 
    LinkText, 
    LinkButton } from '../../globalStyles';

import { PageTitle } from './style';

import Logo from '../../components/Logo';
import ErrorServicesComponent from '../../components/ErrorServicesComponent';

import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../contexts/auth';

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

        <Logo size="medium" />

        <PageTitle>Login</PageTitle>

        <AreaInput>
            <Input
                placeholder="Digite seu e-mail"
                placeholderTextColor="#3a3a3a"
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
                placeholderTextColor="#3a3a3a"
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
          <ErrorServicesComponent errorMessage="Falha ao fazer login!" instructions="Verifique seu e-mail e senha." />
        )}

        <LinkButton onPress= { () => navigation.navigate('SignUpScreen') }>
            <LinkText>Criar uma conta!</LinkText>
        </LinkButton>

      </Container>
    </Page>
  );
}