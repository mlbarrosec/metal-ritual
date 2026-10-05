// componente que exibe o resumo dos rituais realizados pelo usuário, incluindo o total de rituais e a média de avaliações.
import React from 'react';
import { MyRitualsResumeContainer, 
    TotalRitualsContainer, 
    TotalRitualsNumber, 
    TotalRitualsText, 
    MediaRitualsContainer, 
    MediaRitualsText,
    SkullMediaContainer,
    MediaNumericContainer,
    MediaNumericText,
    MediaRitualsTextPer
} from './style';

import SkullsRating from '../SkullsRating';
import { useTranslation } from 'react-i18next';

export default function MyRitualsResume({ totalRituals, ratingMedia }) {
    const { t } = useTranslation();

    return (
        <MyRitualsResumeContainer>
            <TotalRitualsContainer>
                <TotalRitualsNumber>{totalRituals}</TotalRitualsNumber>
                <TotalRitualsText>{t('translations.ritualsScreen.totalRitualsText')}</TotalRitualsText>
            </TotalRitualsContainer>

            <MediaRitualsContainer>
                <MediaRitualsText>{t('translations.ritualsScreen.averageRatingText')}</MediaRitualsText>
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