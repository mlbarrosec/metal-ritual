import styled from "styled-components/native";

export const ShareContainer = styled.View`
  flex-direction: column;
  padding: 16px;
  justify-content: center;
  align-items: center;
  background-color: #333333;
  min-width: 300px;
  border: 3px solid #F75F5B;
`;

export const AlbumTitleText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 8px;
  text-align: center;
  max-width: 250px;
`;

export const AlbumCoverImage = styled.Image`
    width: 150px;
    height: 150px;
    border-radius: 8px;
    margin-bottom: 8px;
`;

export const AlbumInfoText = styled.Text`
  font-size: 14px;
  color: #ffffff;
  margin-bottom: 4px;
`;

export const ShareLogo = styled.Image`
    /* width: 80px;
    height: 60px; */
    width: 100px;
    resize-mode: contain;
`;

export const AppName = styled.Image`
    width: 120px;
    resize-mode: contain;
`;