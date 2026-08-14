import React, { useState, useContext } from 'react';
import { Platform, ActivityIndicator } from 'react-native';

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

import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../contexts/auth';

export default function SignInScreen() {

  const navigation = useNavigation();
  const [emailField, setEmailField] = useState('');
  const [passwordField, setPasswordField] = useState('');

  const { signIn, loadingAuth, setLoadingAuth } = useContext(AuthContext);

  function handleLogin() {
    if (emailField === '' || passwordField === '') return;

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
                onChangeText={(text) => setEmailField(text)}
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

        <LinkButton onPress= { () => navigation.navigate('SignUpScreen') }>
            <LinkText>Criar uma conta!</LinkText>
        </LinkButton>

      </Container>
    </Page>
  );
}