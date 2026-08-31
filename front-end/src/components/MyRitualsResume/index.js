import { MyRitualsResumeContainer, 
    TotalRitualsContainer, 
    TotalRitualsNumber, 
    TotalRitualsText, 
    MediaRitualsContainer, 
    MediaRitualsText,
    SkullMediaContainer,
    SkullImage,
    MediaNumericContainer,
    MediaNumericText,
    MediaRitualsTextPer
} from './style';

import SkullsRating from '../SkullsRating';

export default function MyRitualsResume({ totalRituals, ratingMedia }) {
    return (
        <MyRitualsResumeContainer>
            <TotalRitualsContainer>
                <TotalRitualsNumber>{totalRituals}</TotalRitualsNumber>
                <TotalRitualsText>Rituais Realizados</TotalRitualsText>
            </TotalRitualsContainer>

            <MediaRitualsContainer>
                <MediaRitualsText>Média de Avaliações</MediaRitualsText>
                <SkullMediaContainer>
                    <SkullsRating rating={ratingMedia} width={25} height={35} />
                </SkullMediaContainer>
            </MediaRitualsContainer>

            <MediaNumericContainer>
                <MediaNumericText>{ratingMedia}</MediaNumericText>
                <MediaRitualsTextPer>/5</MediaRitualsTextPer>
            </MediaNumericContainer>
            
        </MyRitualsResumeContainer>
    );
}