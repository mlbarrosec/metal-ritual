import styled from 'styled-components/native';

export const AlbumTypeContainer = styled.View`
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 32px;
    background-color: rgba(18, 14, 21, 0.8);
    border: 1.5px solid rgba(198, 40, 40, 0.2);
    padding: 20px;
    border-radius: 24px;
`;

export const AlbumTypeTitle = styled.Text`
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 8px;
    color: #ffffff;
`;

export const AlbumTypeSubtitle = styled.Text`
    font-size: 14px;
    color: ${props => props.color || '#FFFFFF'};
    margin-bottom: 8px;
    font-weight: ${props => props.fontWeight || 'normal'};
    text-transform: ${props => props.upperCase ? 'uppercase' : 'none'};
`;

export const AlbumChoiseContainer = styled.View`
    flex-direction: row;
    align-items: center;
    margin-top: 8px;
    width: 100%;
    background-color: rgba(18, 14, 21, 0.8);
    border-radius: 24px;
    border: 1.5px solid rgba(198, 40, 40, 0.2);
    overflow: hidden;
`;

export const AlbumTypeButton = styled.TouchableOpacity`
    flex: 1;
    background-color: ${props => props.isSelected ? '#C62828' : 'transparent'};
    padding: 10px 15px;
    align-items: center;
    justify-content: center;   
    border-radius: 24px;
`;

export const AlbumTypeButtonText = styled.Text`
    font-size: 14px;
    color: #ffffff;
    font-family: 'Unbounded';
`;