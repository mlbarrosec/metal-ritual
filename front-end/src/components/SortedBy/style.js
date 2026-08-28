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
    background-color: #242424;
    padding: 8px;
    border-radius: 5px;
    align-items: center;
    justify-content: center;
    border: 2px solid #3a3a3a;
    border-radius: 8px;
`;

export const SortedByButtonText = styled.Text`
    color: ${props => props.selected ? '#F75F5B' : '#fff'};
    font-size: 12px;
    font-weight: bold;
`;