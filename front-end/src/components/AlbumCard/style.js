import styled from 'styled-components/native';

export const AlbumCardContainer = styled.View`
  flex: 1;
  flex-direction: row;
  background-color: #242424;
  border: 1px solid  #3A3A3A;
  width: 100%;
  padding: 8px;
  margin-bottom: 4px;
  border-radius: 8px;
`;

export const AlbumCardImage = styled.Image`
  width: 80px;
  height: 80px;
  border-radius: 8px;
`;

export const AlbumCardInfo = styled.View`
    flex: 1;
    flex-direction: column;
    margin-left: 8px;
    width: auto;
    align-items: flex-start;
`;

export const AlbumCardName = styled.Text`
    color: #FFFFFF;
    font-size: 16px;
    font-weight: bold;
`;

export const ArtistName = styled.Text`
    color: #a5a5a5;
    font-size: 14px;
    font-style: italic;
    margin-bottom: 4px;
`;

export const TagGenre = styled.View`
    background-color: #280B0A;
    border-radius: 15px;
    padding: 5px 10px;
    justify-content: center;
    align-items: center;
    border: 2px solid #F75F5B;  
    align-self: flex-start;
`;

export const TagGenreText = styled.Text`
    color:  #F75F5B;
    font-size: 12px;
    font-weight: bold;
`; 