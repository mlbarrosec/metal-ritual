import React, { useContext } from 'react';
import { PickFavGenreContainer, ComponentTitle, ComponentSubTitle, SearchInput, SearchInputContainer, TagsChoiseContainer, TagButton, TagButtonText } from './style';
import { UserContext } from '../../contexts/userContext';

import NavigateIconButton from '../NavigateIconButton';

export default function PickFavGenre() {

    const { userFavGenres, setUserFavGenres } = useContext(UserContext);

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
            "id": "metalcore",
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
            "id": "progressive-metal",
            "name": "Progressive Metal"
        },
        {
            "id": "alternative-metal",
            "name": "Alternative Metal"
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
            "id": "symphonic-metal",
            "name": "Symphonic Metal"
        },
        {
            "id": "deathcore",
            "name": "Deathcore"
        },
        {
            "id": "industrial-metal",
            "name": "Industrial Metal"
        },
        {
            "id": "melodic-death-metal",
            "name": "Melodic Death Metal"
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
        }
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
            <ComponentTitle>Escolha seus gêneros favoritos</ComponentTitle>
            <ComponentSubTitle>Selecione até cinco gêneros de metal</ComponentSubTitle>

            {/* <SearchInputContainer>
                <Ionicons name="search" size={20} color="#888" />
                <SearchInput 
                    placeholder="Pesquisar gênero..."
                    placeholderTextColor="#888"
                />
            </SearchInputContainer> */}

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

            {/* <NavigateIconButton
                iconStyle="home"
                navigationRoute="Álbum de Hoje"
                ButtonText="Álbum de Hoje"
            /> */}
        </PickFavGenreContainer>
  );
}