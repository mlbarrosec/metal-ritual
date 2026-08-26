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
                    <SkullImage key="skull1" source={require('../../assets/imgs/skull_available_full_red.png')} />
                    { ratingMedia >= 2 ? 
                        <SkullImage key="skull2" source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                        <SkullImage key="skull3" source={require('../../assets/imgs/skull_available_empty.png')} /> 
                    }

                    { ratingMedia >= 3 ?
                        <SkullImage key="skull4" source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                        <SkullImage key="skull5" source={require('../../assets/imgs/skull_available_empty.png')} /> 
                    }

                    { ratingMedia >= 4 ?
                        <SkullImage key="skull6" source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                        <SkullImage key="skull7" source={require('../../assets/imgs/skull_available_empty.png')} /> 
                    }

                    { ratingMedia >= 5 ?
                        <SkullImage key="skull8" source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                        <SkullImage key="skull9" source={require('../../assets/imgs/skull_available_empty.png')} /> 
                    }
                  
                </SkullMediaContainer>
            </MediaRitualsContainer>

            <MediaNumericContainer>
                <MediaNumericText>{ratingMedia}</MediaNumericText>
                <MediaRitualsTextPer>/5</MediaRitualsTextPer>
            </MediaNumericContainer>
            
        </MyRitualsResumeContainer>
    );
}