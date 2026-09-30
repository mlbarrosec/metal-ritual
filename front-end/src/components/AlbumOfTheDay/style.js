import styled from 'styled-components/native';

export const AlbumContainer = styled.View`
  margin-top: 8px;
  align-items: center;
  width: 95%;
  margin-bottom: 16px;
  border: 1.5px solid rgba(198, 40, 40, 0.4);
  border-radius: 28px;
  background-color: rgba(18, 14, 21, 0.8);
  padding: 24px;
`;

export const NoAlbumContainer = styled.View`
  width: 250px;
  height: 250px;
  justify-content: center;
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
  max-width: 250px;
  text-align: center;
  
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

export const UnlockAlbumContainer = styled.View`
  width: 210px;
  height: 210px;
  border-radius: 24px;
  justify-content: center;
  align-items: center;
  background-color: #010101;
  border: 2.5px solid #C62828;
  flex-direction: column;
  padding-top: 8px;
  padding-bottom: 8px;
`;

export const ButtonIconContainer = styled.View`
  align-items: center;
  justify-content: center;
  border-radius: 50px;
  height: 180px;
  width: 180px;
  background-color: #1a1a1a;
  border: 4px solid #F75F5B;
`;

export const ButtonIcon = styled.Image`
  width: 70px;
  height: 70px;  
`;

export const ButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  margin-top: 8px;
`;

export const MessageText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 20px;
  padding: 0 20px;
`;

export const ButtonMessage = styled.TouchableOpacity`
  background-color: #333333;
  height: 50px;
  width: 60%;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  padding: 10px;
`;

export const ButtonMessageText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

export const UnlockRitualButton = styled.TouchableOpacity`
  flex-direction: row;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: 95%;
  background-color: #C62828;
  border-radius: 16px;
  height: 60px;
`;

export const UnlockRitualButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-family: 'Unbounded-Bold';
  text-transform: uppercase;  
  line-height: 16px;
`;
