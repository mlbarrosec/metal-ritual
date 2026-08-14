import styled from 'styled-components/native';

export const Page = styled.View`
    flex: 1;
    background-color: #1a1a1a;
`;

export const Container = styled.KeyboardAvoidingView`
    flex: 1;
    justify-content: center;
    align-items: center;
`;


export const PageTitle = styled.Text`
    font-size: 25px;
    color: #fff;
    margin-bottom: 8px;
`;

export const PageSubTitle = styled.Text`
    font-size: 16px;
    text-align: center;
    color: #fff;
`;

export const SubmitButton = styled.TouchableOpacity`
    background-color: #3b3a3a;
    width: 60%;
    border-radius: 7px;
`;

export const ButtonText = styled.Text`
    padding: 10px;
    color: #ffffff;
    font-size: 17px;
    text-align: center;
    font-weight: bold;
`;

export const LinkButton = styled.TouchableOpacity`
    margin-top: 10px;
`;

export const LinkText = styled.Text`
    color: #fff;    
    font-size: 15px;
    margin-top: 10px;
    text-decoration: underline;
`;

export const AreaInput = styled.View`
    flex-direction: row;
    align-items: center;
`;

export const Input = styled.TextInput`
    background-color: #fff;
    width: 90%;
    font-size: 17px;
    padding: 10px;
    color: #1a1a1a;
    margin-bottom: 25px;
    border-radius: 7px;
`;