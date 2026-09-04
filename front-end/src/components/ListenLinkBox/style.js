import styled from 'styled-components/native';

export const ListenLinkBoxContainer = styled.View`
    width: 100%;
    align-items: center;
    justify-content: center;
    margin-top: 8px;
`;

export const ListenLinkBoxButton = styled.TouchableOpacity`
    flex-direction: row;
    align-items: center;    
    background-color: #333333;
    border-radius: 8px;
    padding: 10px;
    width: 90%;
    justify-content: space-between;    
    border: 1px solid #3A3A3A;
`;

export const PlatformContainer = styled.View`
    flex-direction: row;
    align-items: center;    
`;

export const PlatformIcon = styled.Image`
    width: 30px;
    height: 30px;
    margin-right: 10px;
    resize-mode: contain;
`;

export const PlatformText = styled.Text`
    font-size: 16px;
    color: #fff;
`;