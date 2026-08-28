import styled from "styled-components/native";

export const ShareContainer = styled.View`
  flex-direction: column;
  padding: 16px;
  justify-content: center;
  align-items: center;
  background-color: #242424;
  border-radius: 8px;
`;

export const AlbumTitleText = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 8px;
  margin-top: 16px;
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
    width: 50px;
    height: 60px;
`;