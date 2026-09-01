import React, { useContext, useState } from "react";
import { useNavigation } from '@react-navigation/native';
import { Platform, ActivityIndicator } from "react-native";

import { Page, Container, AreaInput, Input, SubmitButton, ButtonText, LinkButton, LinkText } from "../../globalStyles";
import { PageTitle } from "./style";

import Logo from "../../components/Logo";

import { AuthContext } from "../../contexts/auth";


export default function SignUpScreen() {

  const navigation = useNavigation();  
  const {signUp, loadingAuth, setLoadingAuth} = useContext(AuthContext);


  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordIsValid, setPasswordIsValid] = useState(false);

  async function handleSignUp () {

    if(password !== confirmPassword) {
      alert('As senhas não coincidem');
      return;
    } else {
      
      if (!passwordIsValid) {
        alert('A senha deve ter no mínimo 6 caracteres');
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
            onChangeText={(text) => setName(text)}
          />
        </AreaInput>
        
        <AreaInput>
          <Input 
            placeholder="Digite seu e-mail"
            placeholderTextColor="#3a3a3a"
            value={email}
            onChangeText={(text) => setEmail(text)}
          />
        </AreaInput>

        <AreaInput>
          <Input 
            placeholder="Digite sua senha"
            placeholderTextColor="#3a3a3a"
            value={password}
            onChangeText={(text) => validatePassword(text)}
            secureTextEntry={true}
          />
        </AreaInput>

        <AreaInput>
          <Input 
            placeholder="Confirme sua senha"
            placeholderTextColor="#3a3a3a"
            value={confirmPassword}
            onChangeText={(text) => setConfirmPassword(text)}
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

        <LinkButton onPress={() => navigation.navigate('SignInScreen')}>
          <LinkText>Já possui uma conta? Faça login</LinkText>
        </LinkButton>

      </Container>
    </Page>
  );
}