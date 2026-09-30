import styled from 'styled-components/native';

export const SortedByContainer = styled.View`
    width: 100%;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    margin-bottom: 8px;
`;

export const SortButton = styled.TouchableOpacity`
    flex-direction: row;
    background-color: ${props => props.selected ? '#ffffff' : '#C62828'};
    padding: 8px 4px;
    border-radius: 8px;
    align-items: center;
    justify-content: center;
`;

export const SortedByButtonText = styled.Text`
    color: ${props => props.selected ? '#E53935' : '#fff'};
    font-size: 12px;
    font-family: 'Unbounded';  
    line-height: 12px;
`;