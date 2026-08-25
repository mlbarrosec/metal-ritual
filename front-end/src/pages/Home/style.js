import styled from 'styled-components/native';
import { LinearGradient } from 'expo-linear-gradient';

// export const GradientBackground = styled(LinearGradient).attrs({
//     colors: ['#401186', '#3d2a8a', '#333333', '#1a1a1a'],
//     locations: [0, 0.3, 0.65, 1],
// })`
//   flex: 1;
//   width: 100%;
// `;

export const HomeContainer = styled.View`
    background-color: #1a1a1a;
    flex: 1;
    justify-content: flex-start;
`;

export const HomePageContent = styled.View`
    flex: 1;
    margin-top: 36px;
    align-items: center;
`;

export const AlbumDayTitleContainer = styled.View`
    flex-direction: row;
    align-items: center;
    width: 50%;
    margin-bottom: 10px;
`;

export const TitleLine = styled.View`
    flex: 1;
    height: 1px;
    width: 50px;
    background-color: #bebebe;
    margin-left: 10px;
    margin-right: 10px;
`;

export const AlbumDayTitle = styled.Text`
    font-size: 16px;
    color: #bebebe;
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