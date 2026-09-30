import styled from "styled-components/native";

export const MyRitualsResumeContainer = styled.View`    
    background: rgba(18, 14, 21, 0.8);
    border-radius: 10px;
    padding: 16px;
    width: 90%;
    margin-bottom: 16px;
    flex-direction: row;
    border: 1.5px solid rgba(198, 40, 40, 0.4);
    align-items: center;
    justify-content: space-between;
`;

export const TotalRitualsContainer = styled.View`
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-right-width: 1px;
    border-right-color: #3A3A3A;
    padding-right: 8px;
`;

export const TotalRitualsNumber = styled.Text`
    font-size: 24px;
    font-weight: bold;
    color: #E53935;
`;

export const TotalRitualsText = styled.Text`
    font-size: 14px;
    color: #e6e6e6;
`;

export const MediaRitualsContainer = styled.View`
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
`;

export const MediaRitualsText = styled.Text`
    font-size: 14px;
    color: #e6e6e6;
`;

export const SkullMediaContainer = styled.View`
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;    
    margin-top: 4px;
`;

export const SkullImage = styled.Image`
    width: 16px;
    height: 20px;
`;

export const MediaNumericContainer = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
`;

export const MediaNumericText = styled.Text`
    font-size: 16px;
    color: #E53935;
    font-weight: bold;
`;

export const MediaRitualsTextPer = styled.Text`
    font-size: 14px;
    color: #e6e6e6;
    margin-left: 4px;
`;