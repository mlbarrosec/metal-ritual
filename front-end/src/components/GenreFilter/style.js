import styled from 'styled-components/native';

export const GenreFilterContainer = styled.View`
    align-items: flex-end;
    justify-content: center;
    margin-left: 8px;
    height: 40px;
`;

export const GenreFilterButton = styled.TouchableOpacity`
    flex-direction: row;
    background-color: #C62828;
    padding: 10px;    
    align-items: center;
    justify-content: center;
    border-radius: 16px;
`;

export const GenreFilterButtonText = styled.Text`
    color: #FFFFFF;
    font-size: 14px;
    font-family: 'Unbounded';
    text-transform: uppercase;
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
    gap: 12px;
`;


export const TagButton = styled.TouchableOpacity`
    background-color: ${props => props.isSelected ? '#C62828' : 'rgba(18, 14, 21, 0.8)'};
    padding: 12px 8px; 
    border-radius: 16px;
    align-items: center;
    justify-content: center;
    border: 2px solid ${props => props.isSelected ? 'transparent' : 'rgba(198, 40, 40, 0.2)'};   
`;

export const TagButtonText = styled.Text`
    font-size: 11px;
    color: #ffffff;
    font-family: 'Unbounded';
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

