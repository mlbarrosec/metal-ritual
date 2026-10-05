import styled from 'styled-components/native';

export const SearchAlbumsContainer = styled.View`
    min-width: 240px;
    height: 40px;
    border: 1px solid #3A3A3A;
    border-radius: 10px;
    padding: 0 15px;
    margin-top: 8px;
    background-color: #242424;
    flex-direction: row;
    align-items: center;
    margin-bottom: 8px;
`; 

export const SearchField = styled.TextInput`
    flex: 1;
    height: 40px;
    color: #fff;
    font-size: 16px;
    margin-left: 4px;
`;