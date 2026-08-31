import styled from 'styled-components/native';

export const GenreFilterContainer = styled.View`
    align-items: flex-end;
    justify-content: center;
    margin-left: 8px;
    height: 40px;
`;

export const GenreFilterButton = styled.TouchableOpacity`
    flex-direction: row;
    background-color: #280B0A;
    padding: 10px;
    border-radius: 5px;
    align-items: center;
    justify-content: center;
    border: 2px solid #F75F5B;
    border-radius: 8px;
`;

export const GenreFilterButtonText = styled.Text`
    color: #F75F5B;
    font-size: 14px;
    font-weight: bold;
`;

export const ModalOverlay = styled.TouchableOpacity`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.6); 
    justify-content: flex-end;
`;

export const ModalContainer = styled.View`
    height: 75%;
    align-items: center;
    background-color: #242424;
    padding: 16px;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    padding-bottom: 32px;
`;

export const TagsChoiseContainer = styled.View`
    width: 100%;
    margin-top: 20px;
    flex-direction: row;
    flex-wrap: wrap;   
    align-items: center;
    justify-content: center;
`;


export const TagButton = styled.TouchableOpacity`
    background-color: ${props => props.isSelected ? '#F75F5B' : '#280B0A'};
    padding: 8px 12px;
    border-radius: 20px;
    margin-right: 10px;
    margin-bottom: 10px;
    flex-basis: calc(50% - 5px);
    align-items: center;
    justify-content: center;
    border: 2px solid ${props => props.isSelected ? '#ffffff' : '#F75F5B'};
    
`;

export const TagButtonText = styled.Text`
    font-size: 12px;
    color: ${props => props.isSelected ? '#ffffff' : '#F75F5B'};
    font-weight: bold;
`;

export const ModalButtonFilter = styled.TouchableOpacity`
    background-color: #3a3a3a;
    padding: 10px 20px;
    border-radius: 8px;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    margin-top: 8px;
`;

export const ModalButtonFilterText = styled.Text`
    color: #ffffff;
    font-size: 14px;
    font-weight: bold;
`;

