import styled from 'styled-components/native';

export const AlbumCardContainer = styled.View`
  flex: 1;
  flex-direction: row;
  background-color: #242424;
  border: 1px solid  #3A3A3A;
  width: 100%;  
  margin-bottom: 4px;
  border-radius: 8px;
  align-items: center;
  justify-content: space-between;
  min-height: 125px;
  padding: 8px;
`;

export const AlbumCardImage = styled.Image`
  width: 70px;
  height: 70px;
  border-radius: 8px;
`;

export const DeletedAlbumImage = styled.Image`
  width: 120px;
  height: 120px;
  border-radius: 8px;
`;

export const AlbumCardInfo = styled.View`
    flex: 1;
    flex-direction: column;
    margin-left: 8px;
    width: auto;
    align-items: flex-start;
`;

export const AlbumCardName = styled.Text.attrs({
  numberOfLines: 2,
  ellipsizeMode: 'tail',
})`
    color: #FFFFFF;
    font-size: 14px;
    font-weight: bold;
    
    /* NÃO coloque nada de webkit, display ou overflow aqui dentro */
`;

export const ArtistName = styled.Text`
    color: #a5a5a5;
    font-size: 12px;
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

export const ReleaseDateContainer = styled.View`
    flex-direction: row;
    margin-top: 4px;
`;

export const ReleaseDateText = styled.Text`
    color: #a5a5a5;
    font-size: 12px;
    margin-left: 4px;
`;

export const AlbumRatingContainer = styled.View`
    flex-direction: column;
    align-items: flex-end;
`;

export const SkullsRatingContainer = styled.View`
    flex-direction: row;    
    align-items: center;
    margin-top: 4px;
    width: 100%;
`;

export const RatingNumberText = styled.Text`
    color: #ffffff;
    justify-content: flex-end;
    font-size: 12px;
    margin-top: 4px;
    font-weight: bold;
`;

export const SkullImage = styled.Image`
    width: 15px;
    height: 20px;
    margin-right: 2px;
    margin-left: 2px;
`;

export const ButonLinkContainer = styled.View`
    justify-content: center;
    align-items: center;
    margin-left: 8px;
    background-color: #3a3a3a;
    height: 100%;
    border-radius: 8px;    
`;

export const ButtonLink = styled.TouchableOpacity`    
    justify-content: center;
    align-items: flex-end;
`;

export const OptionsMenuContainer = styled.View`    
    justify-content: flex-start;
    align-items: flex-end;
    margin-left: 16px;
    height: 100%;
    width: 30px;
`;

export const OptionsMenuButton = styled.TouchableOpacity`
    width: 30px;
    height: 30px;
`;

export const ModalBar = styled.View`
    width: 30px;
    height: 5px;
    background-color: #3a3a3a;
    border-radius: 4px;
    margin-bottom: 4px;
`;

export const ModalOverlay = styled.TouchableOpacity`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.6); 
    justify-content: flex-end;
`;

export const ModalContainer = styled.View`
    height: 60%;
    align-items: center;
    background-color: #242424;
    padding-top: 16px;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
`;

export const OptionsCardContainer = styled.View`
    width: 100%;
    flex-direction: column;
    padding: 16px;
    flex: 1;
    align-items: center;
`;

export const OptionsModalTitle = styled.Text`
    color: #ffffff;
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 16px;
    margin-top: 16px;
`;

export const OptionButtom = styled.TouchableOpacity`
    width: 100%;
    padding: 12px;
    background-color: #3a3a3a;
    border-radius: 8px;
    margin-bottom: 8px;    
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`;

export const OptionText = styled.Text`
    color: #ffffff;
    font-size: 14px;
    font-weight: bold;
`;

export const DeletedAlbumName = styled.Text`
    color: #ffffff;
    font-size: 14px;
    font-weight: bold;
    margin-top: 8px;
`;

export const DeletedAlbumArtist = styled.Text`
    color: #ffffff;
    font-size: 12px;
    font-style: italic;
    margin-top: 4px;
`;