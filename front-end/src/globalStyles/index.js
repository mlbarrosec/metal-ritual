import styled from 'styled-components/native';

export const Page = styled.View`
    flex: 1;
    background-color: #1a1a1a;
`;

export const Container = styled.KeyboardAvoidingView`
    flex: 1;
    margin-top: 56px;
    align-items: center;
`;

export const SubmitButton = styled.TouchableOpacity`
    background-color: #3b3a3a;
    width: 230px;
    height: 50px;
    justify-content: center;
    align-items: center;    
    border-radius: 7px;
`;

export const ButtonText = styled.Text`
    padding: 10px;
    color: #ffffff;
    font-size: 17px;
    text-align: center;
    font-family: 'Unbounded-Bold';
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

// drawer Navigation styles

export const DrawerContainer = styled.View`    
    justify-content: center;
    align-items: center;
`;

export const DrawerMinLogo = styled.Image`
    width: 45px;
    height: 45px;
    resize-mode: contain;
    margin-top: 8px;
    margin-bottom: 8px;
`;

export const DrawerImageTitle = styled.Image`    
    width: 250px;
    height: 40px;
    resize-mode: contain;
    margin-bottom: 0px;
`;

export const DrawerSubtitle = styled.Text`
    color: #fff;
    font-size: 16px;
    margin-bottom: 20px;
    text-align: center;
`;

export const LogoutButton = styled.TouchableOpacity`
    justify-content: center;
    align-items: center;
    flex-direction: row;
    gap: 8px;
    background-color: #333333;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 8px;
    margin-left: 8px;
    margin-right: 8px;
`;

export const LogoutButtonText = styled.Text`
    color: #fff;
    font-size: 14px;
    text-align: center;
    font-family: 'Unbounded';
`;

export const DrawerUserPhotoContainer = styled.View`
    justify-content: center;
    align-items: center;
    margin: 8px 0;
    background-color: #ffffff;
    border-radius: 40px;
    width: 60px;
    height: 60px;
`;

export const DrawerUserPhoto = styled.Image`
    width: 50px;
    height: 50px;
    border-radius: 40px;
`;