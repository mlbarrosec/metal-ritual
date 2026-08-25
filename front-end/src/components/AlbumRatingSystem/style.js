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
`;