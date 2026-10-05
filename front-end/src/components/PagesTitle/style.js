import styled from "styled-components/native";

export const PageTitleContainer = styled.View`
    width: 100%;
    height: 40px;
    justify-content: center;
    align-items: center;
`;

export const TitleContainer = styled.View`
    flex-direction: row;
    align-items: center;
    width: 70%;
    margin-bottom: 8px;
`;

export const TitleLine = styled.View`
    flex: 1;
    height: 1px;
    width: 50px;
    background-color: #C62828;
    margin-left: 10px;
    margin-right: 10px;
`;

export const PageTitle = styled.Text`
    font-size: 16px;
    color: #f6f6f6;
    text-transform: uppercase;
`;