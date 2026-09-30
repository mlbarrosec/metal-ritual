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
    flex: 1;
    justify-content: flex-start;
    margin-top: 56px;
`;

export const HomePageContent = styled.View`
    flex: 1;
    margin-top: 8px;
    align-items: center;
`;


export const GenreName = styled.Text`
    font-size: 16px;
    color: #f6f6f6;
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
    margin-top: 8px;
`;

export const MessageContainer = styled.View`
    flex: 1;
    width: 100%;
    margin-top: 8px;    
    align-items: center;
    padding: 0 16px;
`;

export const HomePageMessage = styled.Text`
    margin-bottom: 8px;
    font-size: ${props => props.fontSize || 22}px;
    text-align: center;
    color: ${props => props.color || '#fff'};    
    text-transform: ${props => props.uppercase ? 'uppercase' : 'none'};
    font-family: 'Unbounded-Bold';
`;

export const HomePageSubMessage = styled.Text`
    font-size: ${props => props.fontSize || 14}px;
    text-align: center;
    color: #94A3B8;
    font-size: 14px;
`;