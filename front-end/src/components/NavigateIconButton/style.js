import styled from 'styled-components/native';

export const NavigationIconButtonContainer = styled.View`
  margin-top: 8px;
  width: 100%;
  align-items: flex-end;
`;

export const NavigationIconButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: #240014;
  border-radius: 50px;
  padding: 8px 12px;
  border: 2px solid #72095b;
`;

export const NavigationIconButtonText = styled.Text`
  color: #fff;
  font-size: 14px;
  font-weight: bold;
`;