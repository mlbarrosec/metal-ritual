import styled from 'styled-components/native';

export const MyTagsGenreContainer = styled.View`
  flex-direction: column;
  height: auto;
  width: 100%; 
  margin-top: 16px;
`;

export const AllGenresListContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 10px;
`;

export const TagGenresContainer = styled.View`
  background-color: #280B0A;
  border-radius: 15px;
  padding: 5px 10px;
  margin-right: 10px;
  justify-content: center;
  align-items: center;
  border: 2px solid #F75F5B;
  margin-bottom: 8px;
`;

export const TagGenresText = styled.Text`
  color: #F75F5B;
  font-size: 14px;
  font-weight: bold;
`;

export const MyTagsGenreTitle = styled.Text`
    color: #fff;
    font-size: 24px;
    font-weight: bold;
    margin-right: 10px;
    text-align: center;
`;
