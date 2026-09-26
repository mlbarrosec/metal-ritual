import styled from 'styled-components/native';

export const Container = styled.View`
    width: 100%;
    height: 60px;
    justify-content: center;
    align-items: center;
    position: relative;
    padding-left: 64px; /* espaço para o button menu */
    padding-right: 64px; /* se tiver ícone à direita no futuro */
`;

export const Title = styled.Text`
    font-size: 25px;
    color: #fff;
    font-weight: bold;
    text-align: center;
`;

export const IconHeader = styled.Image`    
`;

export const ButtonMenu = styled.TouchableOpacity`
     position: absolute;
    left: 15px;
    top: 50%;
    margin-top: -18px; /* centraliza verticalmente considerando altura do botão (~36px) */
    z-index: 10;
`;