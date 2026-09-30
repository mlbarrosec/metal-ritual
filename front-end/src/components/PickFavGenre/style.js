import styled from 'styled-components/native';

export const PickFavGenreContainer = styled.View`
  flex: 1;    
  align-items: flex-start;
  width: 95%;
`;

export const ComponentTitle = styled.Text`
  font-size: 18px;
  color: #fff;
  font-weight: bold;
`;

export const ComponentSubTitle = styled.Text`
  font-size: 14px;
  color: #94A3B8;
  margin-top: 10px;
`;

export const TagsChoiseContainer = styled.View`
    width: 96%;
    margin-top: 20px;
    flex-direction: row;
    flex-wrap: wrap;   
`;

export const TagButton = styled.TouchableOpacity`
    background-color: ${props => props.isSelected ? '#C62828' : 'rgba(18, 14, 21, 0.8)'};
    padding: 12px 4px;
    border-radius: 16px;
    margin-right: 10px;
    margin-bottom: 10px;
    flex-basis: calc(50% - 5px);
    align-items: center;
    justify-content: center;
    border: 2px solid ${props => props.isSelected ? 'transparent' : 'rgba(198, 40, 40, 0.2)'};
    
`;

export const TagButtonText = styled.Text`
    font-size: 12px;
    color: #ffffff;
    font-family: 'Unbounded';
`;