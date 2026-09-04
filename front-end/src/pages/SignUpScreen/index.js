import React, { useContext, useState } from "react";
import { useNavigation } from '@react-navigation/native';
import { Platform, ActivityIndicator, Alert } from "react-native";

import { Page, Container, AreaInput, Input, SubmitButton, ButtonText, LinkButton, LinkText } from "../../globalStyles";
import { PageTitle } from "./style";

import Logo from "../../components/Logo";

import { AuthContext } from "../../contexts/auth";
import ErrorServicesComponent from "../../components/ErrorServicesComponent";

export default function SignUpScreen() {

  const navigation = useNavigation();  
  const {signUp, loadingAuth, setLoadingAuth, errorRegisterStatus, setErrorRegisterStatus } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordIsValid, setPasswordIsValid] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);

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

  function validatePassword(password) {

    if(password.length < 6) {      
      setPasswordIsValid(false);      
    } else {      
      setPasswordIsValid(true);
    }

    setPassword(password);
  }

  function validateEmail(text) {
    let email = text;
    let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    return regex.test(email);
  }
  
  function getActiveError() {
    if (errorRegisterStatus !== null) {
      return { message: "Falha no cadastro!", instructions: `${errorRegisterStatus}` };
    }

    if(password !== confirmPassword && confirmPassword !== '') {
      return { message: "As senhas não coincidem!", instructions: "Por favor, verifique sua senha." };
    }

    if(!passwordIsValid && password !== '') {
      return { message: "Senha inválida!", instructions: "A senha deve ter no mínimo 6 caracteres." };
    }

    if(!isEmailValid && email !== '') {
      return { message: "E-mail inválido!", instructions: "Por favor, insira um e-mail válido." };
    }

    return null;
  }

  const activeError = getActiveError();

  return (
    <Page>
      <Container behavior={Platform.OS === 'ios' ? 'padding' : ''} enabled>
        <Logo size="medium" />
        
        <PageTitle>Cadastro</PageTitle>

        <AreaInput>
          <Input 
            placeholder="Digite seu nome"
            placeholderTextColor="#3a3a3a"
            value={name}
            onChangeText={(text) => { setName(text); setErrorRegisterStatus(null); }}
          />
        </AreaInput>
        
        <AreaInput>
          <Input 
            placeholder="Digite seu e-mail"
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
            placeholder="Digite sua senha"
            placeholderTextColor="#3a3a3a"
            value={password}
            onChangeText={(text) => { validatePassword(text); setErrorRegisterStatus(null); }}
            secureTextEntry={true}
          />
        </AreaInput>

        <AreaInput>
          <Input 
            placeholder="Confirme sua senha"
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
            <ButtonText>Cadastrar</ButtonText>
          }
        </SubmitButton>

        {activeError && (
          <ErrorServicesComponent 
            errorMessage={activeError.message} 
            instructions={activeError.instructions} 
          />
        )}

        <LinkButton onPress={() => navigation.navigate('SignInScreen')}>
          <LinkText>Já possui uma conta? Faça login</LinkText>
        </LinkButton>

      </Container>
    </Page>
  );
}