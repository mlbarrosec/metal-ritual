import styled from 'styled-components/native';

export const AlbumContainer = styled.View`
  margin-top: 20px;
  align-items: center;
`;

export const AlbumImage = styled.Image`
  width: 200px;
  height: 200px;
  border-radius: 10px;
`;

export const AlbumTitle = styled.Text`
  margin-top: 10px;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
`;

export const AlbumArtist = styled.Text`
  font-size: 16px;
  color: #fff;
  font-style: italic;
`;

export const AlbumReleaseDate = styled.Text`
  font-size: 14px;
  color: #fff;
  font-style: italic;
`;

export const UnlockAlbumButton = styled.TouchableOpacity`
  width: 250px;
  height: 250px;
  border-radius: 10px;
  justify-content: center;
  align-items: center;
  background-color: #333333;
  flex-direction: column;
`;

export const ButtonIconContainer = styled.View`
  align-items: center;
  justify-content: center;
  border-radius: 50px;
  height: 100px;
  width: 100px;
  background-color: #ffffff;
`;

export const ButtonIcon = styled.Image`
  width: 70px;
  height: 70px;  
`;

export const ButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  margin-top: 10px;
`;
