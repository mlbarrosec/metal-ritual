import styled from 'styled-components/native';

export const PickFavGenreContainer = styled.View`
  flex: 1;  
  padding: 20px;
  align-items: flex-start;
  width: 100%;
`;

export const ComponentTitle = styled.Text`
  font-size: 24px;
  color: #fff;
  font-weight: bold;
`;

export const ComponentSubTitle = styled.Text`
  font-size: 16px;
  color: #ccc;
  margin-top: 10px;
`;

export const SearchInputContainer = styled.View`
    width: 100%;
    height: 50px;
    border: 1px solid #3A3A3A;
    border-radius: 20px;
    padding: 0 15px;
    margin-top: 20px;
    background-color: #242424;
    flex-direction: row;
    align-items: center;
`;

export const SearchInput = styled.TextInput`
    flex: 1;
    height: 50px;
    color: #fff;
    font-size: 16px;
    margin-left: 10px;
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
    padding: 10px 15px;
    border-radius: 20px;
    margin-right: 10px;
    margin-bottom: 10px;
    flex-basis: calc(50% - 5px);
    align-items: center;
    justify-content: center;
    border: 2px solid ${props => props.isSelected ? '#ffffff' : '#F75F5B'};
    
`;

export const TagButtonText = styled.Text`
    font-size: 14px;
    color: ${props => props.isSelected ? '#ffffff' : '#F75F5B'};
    font-weight: bold;
`;