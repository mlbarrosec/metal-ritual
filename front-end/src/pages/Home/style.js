import styled from 'styled-components/native';

export const Container = styled.SafeAreaView`
    flex: 1;
    justify-content: flex-start;
`;

export const UserInformation = styled.View`
    flex: 1;
    margin-top: 36px;
    align-items: center;
    justify-content: center;
`;

export const PageTitle = styled.Text`
    font-size: 25px;
    color: #fff;
    margin-bottom: 8px;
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
`;