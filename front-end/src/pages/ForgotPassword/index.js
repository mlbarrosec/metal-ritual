import React, { useState } from 'react';
import { Platform, Alert} from 'react-native';
import { PageTitle } from './style';
import Logo from '../../components/Logo';
import { useNavigation } from '@react-navigation/native';
import { sendPasswordResetEmail } from 'firebase/auth';
import  { auth } from '../../firebase/firebaseConnection';

import { 
    Container, 
    Page,
    AreaInput,
    Input,
    SubmitButton,
    ButtonText,
    LinkText,
    LinkButton
} from '../../globalStyles';

export default function ForgotPassword() {
    const navigation = useNavigation();

    const [emailField, setEmailField] = useState('');
    const [isEmailValid, setIsEmailValid] = useState(false);

    function validateEmail(text) {
        let email = text;
        let regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

        return regex.test(email);
    }

    async function handleForgotPassword() {
        if (!isEmailValid || emailField === '') {
            Alert.alert('Erro', 'Por favor, insira um e-mail válido.');
            return;
        } else {
            
            try {
                await sendPasswordResetEmail(auth, emailField);

                Alert.alert('Sucesso', 'Um e-mail de redefinição de senha foi enviado para o seu endereço de e-mail. Caso não tenha recebido verifique sua caixa de spam');
                navigation.navigate('SignInScreen');
            } catch (error) {
                console.error('Erro ao enviar e-mail de redefinição de senha:', error);
                Alert.alert('Erro', 'Ocorreu um erro ao enviar o e-mail de redefinição de senha. Por favor, tente novamente.');
            }
        }
    }

    return (
        <Page>
        <Container behavior={Platform.OS === 'ios' ? 'padding' : ''} enabled>

            <Logo size="medium" />
            
            <PageTitle>Redefinir minha senha!</PageTitle>

            <AreaInput>
                <Input
                    placeholder="Digite seu e-mail"
                    placeholderTextColor="#3a3a3a"
                    onChangeText={(text) => { 
                        validateEmail(text) ? setIsEmailValid(true) : setIsEmailValid(false); 
                        setEmailField(text) 
                    }}
                />
            </AreaInput>

            <SubmitButton activeOpacity={0.8} onPress={handleForgotPassword}>                
                <ButtonText>Enviar!</ButtonText>                
            </SubmitButton>

            <LinkButton onPress= { () => navigation.navigate('SignInScreen') }>
                <LinkText>Voltar para o login!</LinkText>
            </LinkButton>

           
        </Container>
        </Page>
    );
}