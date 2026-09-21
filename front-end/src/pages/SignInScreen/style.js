import styled from 'styled-components/native';

export const PageTitle = styled.Text`
    font-size: 25px;
    color: #fff;
    margin-bottom: 8px;
`;

export const LoginButtonContainer = styled.View`
    margin-top: 20px;
    align-items: center;
    justify-content: center;
`;

export const LoginGoogleButton = styled.TouchableOpacity`
  height: 40px;
  padding: 0 12px;
  background-color: ${({ disabled }) => (disabled ? '#13131461' : '#131314')};
  border-width: 1px;
  border-color: ${({ disabled }) => (disabled ? '#8e918f1f' : '#8e918f')};
  border-radius: 100px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  max-width: 400px;
  width: 100%;
  min-width: 180px;
`;

export const GoogleIcon = styled.Image`
  width: 20px;
  height: 20px;
  margin-right: 10px;
  opacity: ${({ disabled }) => (disabled ? 0.38 : 1)};
`;

export const LoginGoogleButtonText = styled.Text`
  color: #e3e3e3;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.25px;
  opacity: ${({ disabled }) => (disabled ? 0.38 : 1)};
`;