// Componnete para escolher os gêneros favoritos do usuário. Permite selecionar até cinco gêneros de metal.
// Comporta dois outros componentes: GetPreferenceAlbumType e TagsChoiseContainer, que exibem o tipo de álbum preferido e os botões de seleção de gênero, respectivamente.
import React, { useContext } from 'react';
import { PickFavGenreContainer, ComponentTitle, ComponentSubTitle, TagsChoiseContainer, TagButton, TagButtonText } from './style';
import { UserContext } from '../../contexts/userContext';

import GetPreferenceAlbumType from '../GetPreferenceAlbumType';
import { useTranslation } from 'react-i18next';

export default function PickFavGenre() {

    const { userFavGenres, setUserFavGenres } = useContext(UserContext);
    const { t } = useTranslation();

    const avaiableGenres = [
        {
            "id": "heavy-metal",
            "name": "Heavy Metal"
        },
        {
            "id": "death-metal",
            "name": "Death Metal"
        },
        {
            "id": "black-metal",
            "name": "Black Metal"
        },
        {
            "id": "thrash-metal",
            "name": "Thrash Metal"
        },
        {
            "id": "hard-core",
            "name": "Hardcore"
        },
        {
            "id": "punk-rock",
            "name": "Punk Rock"
        },
        {
            "id":"grind-core",
            "name": "Grind Core"
        },
        {
            "id": "metal-core",
            "name": "Metalcore"
        },
        {
            "id": "power-metal",
            "name": "Power Metal"
        },
        {
            "id": "nu-metal",
            "name": "Nu Metal"
        },
        
        {
            "id": "doom-metal",
            "name": "Doom Metal"
        },
        {
            "id": "groove-metal",
            "name": "Groove Metal"
        },        
        {
            "id": "deathcore",
            "name": "Deathcore"
        },        
        {
            "id": "gothic-metal",
            "name": "Gothic Metal"
        },
        {
            "id": "stoner-metal",
            "name": "Stoner Metal"
        },
        {
            "id": "folk-metal",
            "name": "Folk Metal"
        },
        {
            "id": "speed-metal",
            "name": "Speed Metal"
        },
        {
            "id": "sludge-metal",
            "name": "Sludge Metal"
        },
        {
            "id": "glam-metal",
            "name": "Glam Metal"
        },
        {
            "id": "melodic-metal",
            "name": "Melodic Metal"
        },
        {
            "id": "drone-metal",
            "name": "Drone Metal"
        },
        {
            "id": "trap-metal",
            "name": "Trap Metal"
        },        
        {
            "id": "medieval-metal",
            "name": "Medieval Metal"
        },
        {
            "id": "progressive-metal",
            "name": "Progressive Metal"
        },
        {
            "id": "alternative-metal",
            "name": "Alternative Metal"
        },
        {
            "id": "symphonic-metal",
            "name": "Symphonic Metal"
        },
        {
            "id": "industrial-metal",
            "name": "Industrial Metal"
        },
    ]

    function handleGenreSelection(genre) {        
        if (userFavGenres.includes(genre.id)) {
            setUserFavGenres(userFavGenres.filter(id => id !== genre.id));
        } else {
            if (userFavGenres.length < 5) {
                setUserFavGenres([...userFavGenres, genre.id]);
            }
        }
    }

    return (
        <PickFavGenreContainer>
            <GetPreferenceAlbumType /> 

            <ComponentTitle>{t('translations.myGenresScreen.pickGenreTitle')}</ComponentTitle>
            <ComponentSubTitle>{t('translations.myGenresScreen.pickGenreSubtitle')}</ComponentSubTitle>

            <TagsChoiseContainer>
                {avaiableGenres.map((genre) => (
                    <TagButton 
                        key={genre.id}
                        genre={genre}
                        isSelected={userFavGenres.includes(genre.id)}
                        onPress={() => {
                            handleGenreSelection(genre);
                        }}
                    >
                        <TagButtonText isSelected={userFavGenres.includes(genre.id)} >{genre.name}</TagButtonText>
                    </TagButton>
                ))}

            </TagsChoiseContainer>
        </PickFavGenreContainer>
  );
}