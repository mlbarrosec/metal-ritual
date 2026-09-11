import styled from 'styled-components/native';

export const AlbumRatingSystemContainer = styled.View`
    width: 90%;
    align-items: center;
    justify-content: center;
    margin-top: 16px;
    flex-direction: column;
    border: 1px solid #3A3A3A;
    margin-left: 16px;
    margin-right: 16px;
    border-radius: 8px;
    padding: 8px;
`;

export const AlbumRattingHeaderContainer = styled.View`
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0 8px;
`;

export const RatingNumberText = styled.Text`
    font-size: 16px;
    text-align: center;
    font-weight: bold;
    color: #fff;
`;

export const RatingSystemTitle = styled.Text`
    font-size: 16px;
    text-align: center;
    font-weight: bold;
    color: #fff;
`;

export const SkullsRatingContainer = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    max-height: 68px;
    margin-top: 8px;
    margin-bottom: 8px;
`;

export const SkullButton = styled.TouchableOpacity`

`;

export const SkullEmpty = styled.Image`
    width: 40px;
    height: 55px;
    margin: 0 8px;
    resize-mode: contain;
`;

export const ShareButton = styled.TouchableOpacity`    
    height: 40px;
    justify-content: center;
    align-items: center;
    padding: 8px;
    background-color: #242424;
    border-radius: 8px;
    flex-direction: row;
    border: 1px solid #3A3A3A;
    margin-top: 8px;
`;

export const ShareButtonText = styled.Text`
    color: #fff;
    font-size: 14px;
    font-weight: bold;
`;

export const ModalOverlay = styled.TouchableOpacity`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.6); 
    justify-content: flex-end;
`;

export const ModalContainer = styled.View`
    height: 55%;
    align-items: center;
    background-color: #242424;
    padding: 16px;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
`;

export const ModalBar = styled.View`
    width: 30px;
    height: 5px;
    background-color: #3a3a3a;
    border-radius: 4px;
    margin-bottom: 8px;
`;