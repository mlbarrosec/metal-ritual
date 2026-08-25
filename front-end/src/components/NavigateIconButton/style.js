import styled from 'styled-components/native';

export const NavigationIconButtonContainer = styled.View`
  margin-top: 8px;
  width: 100%;
  align-items: flex-start;
  padding: 0 16px 0 0;
  border-top: 2px solid #3A3A3A;
`;

export const NavigationIconButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: #242424;
  border-radius: 12px;
  padding: 8px 12px;
  border: 2px solid #3A3A3A;
`;

export const NavigationIconButtonText = styled.Text`
  color: #fff;
  font-size: 14px;
  font-weight: bold;
`;