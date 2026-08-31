import styled from 'styled-components/native';

export const AlbumTypeContainer = styled.View`
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 16px;
`;

export const AlbumTypeTitle = styled.Text`
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 8px;
    color: #ffffff;
`;

export const AlbumTypeSubtitle = styled.Text`
    font-size: 16px;
    color: #ffffff;
    margin-bottom: 8px;
`;

export const AlbumChoiseContainer = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    margin-top: 8px;
    width: 100%;
`;

export const AlbumTypeButton = styled.TouchableOpacity`
    background-color: ${props => props.isSelected ? '#F75F5B' : '#280B0A'};
    padding: 10px 15px;
    border-radius: 20px;
    margin-right: 4px;
    margin-left: 4px;
    margin-bottom: 10px;
    flex-basis: calc(50% - 5px);
    align-items: center;
    justify-content: center;
    border: 2px solid ${props => props.isSelected ? '#ffffff' : '#F75F5B'};
`;

export const AlbumTypeButtonText = styled.Text`
    font-size: 14px;
    color: ${props => props.isSelected ? '#ffffff' : '#F75F5B'};
    font-weight: bold;
`;