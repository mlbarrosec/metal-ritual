import styled from "styled-components/native";

export const SkullsRatingContainer = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    margin-top: 8px;
`;

export const SkullImage = styled.Image`
    width: ${props => props.skullWidth ? props.skullWidth : 15}px;
    height: ${props => props.skullHeight ? props.skullHeight : 20}px;
    margin-right: 2px;
    margin-left: 2px;
    resize-mode: contain;
`;