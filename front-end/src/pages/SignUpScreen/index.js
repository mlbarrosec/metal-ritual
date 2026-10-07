// Pagina de cadastro de usuário (SignUpScreen) em React Native, responsável por renderizar a interface de cadastro e lidar com a lógica de validação e envio dos dados do usuário para o backend.
import React, { useContext, useState } from "react";
import { useNavigation } from '@react-navigation/native';
import { Platform, ActivityIndicator, Alert } from "react-native";

import { Page, Container, AreaInput, Input, SubmitButton, ButtonText, LinkButton, LinkText } from "../../globalStyles";
import { PageTitle } from "./style";

import Logo from "../../components/Logo";

import { AuthContext } from "../../contexts/auth";
import ErrorServicesComponent from "../../components/ErrorServicesComponent";

import { useTranslation } from 'react-i18next';

export default function SignUpScreen() {

  const navigation = useNavigation();  
  const {signUp, loadingAuth, setLoadingAuth, errorRegisterStatus, setErrorRegisterStatus } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordIsValid, setPasswordIsValid] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);

  const { t } = useTranslation();

  // Função para lidar com o cadastro do usuário
  // Valida os campos de e-mail, senha e confirmação de senha antes de chamar a função de cadastro do contexto AuthContext.
  async function handleSignUp () {

    if(!isEmailValid) {     
      return;
    }

    if(password !== confirmPassword) {     
      return;

    } else {      
      if (!passwordIsValid) {        
        return;
      } else {
        if(name === '' || email === '' || password === '') return;
        // Define loadingAuth como true para indicar que o processo de cadastro está em andamento
        setLoadingAuth(true); 
    
        // Aqui está chamando a função que você definiu no contexto de autenticação (AuthContext) para realizar o cadastro do usuário.
        signUp(email, password, name);
      }
    }

  }

  // Função para validar a senha do usuário
  // Verifica se a senha atende aos critérios de validação (mínimo de 6 caracteres) e atualiza o estado correspondente.
  function validatePassword(password) {

    if(password.length < 6) {      
      setPasswordIsValid(false);      
    } else {      
      setPasswordIsValid(true);
    }

    setPassword(password);
  }

  // Função para validar o formato do e-mail usando uma expressão regular
  // Retorna true se o e-mail for válido, caso contrário, retorna false.
  function validateEmail(text) {
    let email = text;
    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    return regex.test(email);
  }
  
  // Função para determinar qual mensagem de erro deve ser exibida com base no estado atual do formulário
  function getActiveError() {
    if (errorRegisterStatus !== null) {
      return { message: t('translations.errorMessages.registerFailed'), instructions: `${errorRegisterStatus}` };
    }

    if(password !== confirmPassword && confirmPassword !== '') {
      return { message: t('translations.errorMessages.passwordMismatch'), instructions: t('translations.instructions.passwordMismatch') };
    }

    if(!passwordIsValid && password !== '') {
      return { message: t('translations.errorMessages.passwordInvalid'), instructions: t('translations.instructions.passwordInvalid') };
    }

    if(!isEmailValid && email !== '') {
      return { message: t('translations.errorMessages.emailInvalid'), instructions: t('translations.instructions.emailInvalid') };
    }

    return null;
  }

  const activeError = getActiveError();

  return (
    <Page>
      <Container behavior={Platform.OS === 'ios' ? 'padding' : ''} enabled>
        <Logo size="medium" />
        
        <PageTitle>{t('translations.authScreens.register.title')}</PageTitle>

        <AreaInput>
          <Input 
            placeholder={t('translations.authScreens.register.namePlaceholder')}
            placeholderTextColor="#3a3a3a"
            value={name}
            onChangeText={(text) => { setName(text); setErrorRegisterStatus(null); }}
          />
        </AreaInput>
        
        <AreaInput>
          <Input 
            placeholder={t('translations.authScreens.register.emailPlaceholder')}
            placeholderTextColor="#3a3a3a"
            value={email}
            onChangeText={(text) => {
              validateEmail(text) ? setIsEmailValid(true) : setIsEmailValid(false);
              setEmail(text);
              setErrorRegisterStatus(null);
            }}
          />
        </AreaInput>

        <AreaInput>
          <Input 
            placeholder={t('translations.authScreens.register.passwordPlaceholder')}
            placeholderTextColor="#3a3a3a"
            value={password}
            onChangeText={(text) => { validatePassword(text); setErrorRegisterStatus(null); }}
            secureTextEntry={true}
          />
        </AreaInput>

        <AreaInput>
          <Input 
            placeholder={t('translations.authScreens.register.confirmPasswordPlaceholder')}
            placeholderTextColor="#3a3a3a"
            value={confirmPassword}
            onChangeText={(text) => { setConfirmPassword(text); setErrorRegisterStatus(null); } }
            secureTextEntry={true}
          />
        </AreaInput>

        <SubmitButton onPress={handleSignUp}>
          {loadingAuth ? 
            <ActivityIndicator style={{ padding: 10 }} size={20} color="#fff" />
          : 
            <ButtonText>{t('translations.authScreens.register.signUpButtonText')}</ButtonText>
          }
        </SubmitButton>

        {activeError && (
          <ErrorServicesComponent 
            errorMessage={activeError.message} 
            instructions={activeError.instructions} 
          />
        )}

        <LinkButton onPress={() => navigation.navigate('SignInScreen')}>
          <LinkText>{t('translations.authScreens.register.signUpLinkText')}</LinkText>
        </LinkButton>

      </Container>
    </Page>
  );
}