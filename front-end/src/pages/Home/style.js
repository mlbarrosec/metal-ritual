import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    justify-content: flex-start;
`;

export const HomePageContent = styled.View`
    flex: 1;
    margin-top: 36px;
    align-items: center;
`;

export const AlbumDayTitle = styled.Text`
    font-size: 16px;
    color: #9e9e9e;
    margin-bottom: 4px;
`;

export const PageSubTitle = styled.Text`
    font-size: 16px;
    text-align: center;
    color: #fff;
`;

// Additional styles for album of the day section
export const AlbumOfTheDay = styled.View`
    justify-content: center;
    align-items: center;
    margin-top: 20px;
    margin-bottom: 16px;
`;