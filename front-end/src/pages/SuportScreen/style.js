import styled from 'styled-components/native';

export const SupportContainer = styled.View`
    flex: 1;    
    align-items: center;
    padding-top: 52px;
`;

export const SupportScreenTitle = styled.Text`
    font-size: 24px;
    color: #fff;
    margin-top: 16px;
    font-family: 'Unbounded';
`;

export const SupportScreenDescription = styled.Text`
    max-width: 85%;
    font-size: 16px;
    color: #ffffff;
    margin-top: 16px;
    text-align: center;
`;

export const SupportButton = styled.TouchableOpacity`
    flex-direction: row;
    gap: 8px;
    align-items: center;
    justify-content: center;
    margin-top: 36px;
    width: 200px;
    border-radius: 1000px;
    background-color: rgb(255, 209, 64);
    padding: 10px 30px;
`;

export const SupportButtonText = styled.Text`
    color: rgb(0, 48, 135);
    font-size: 16px;
    font-weight: bold;
    text-align: center;
`;

export const DonateImage = styled.Image `
    margin-top: 36px;
    width: 210px;
    height: 210px;
    resize-mode: contain;
`;