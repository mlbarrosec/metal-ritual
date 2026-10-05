import React, { useState, useEffect } from 'react';
import { GenreFilterContainer, GenreFilterButton, GenreFilterButtonText, ModalContainer, ModalOverlay, TagsChoiseContainer, TagButton, TagButtonText, ModalButtonFilter, ModalButtonFilterText } from './style';

import { Feather } from '@expo/vector-icons';

import { Modal } from 'react-native';

import PagesTitle from '../PagesTitle';
import { useTranslation } from 'react-i18next';

export default function GenreFilter({ setGenreFilter }) {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedGenres, setSelectedGenres] = useState([]);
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

    const handleGenreSelection = (genre) => {
        if (selectedGenres.includes(genre.name)) {
            setSelectedGenres(selectedGenres.filter((g) => g !== genre.name));            
        } else {
            setSelectedGenres([...selectedGenres, genre.name]);            
        }

    }

    useEffect(() => {
        setGenreFilter(selectedGenres);
    }, [selectedGenres]);

    

    return (
        <GenreFilterContainer>
            <GenreFilterButton onPress={() => setModalVisible(true)}>
                <Feather name="filter" size={16} color="#FFFFFF" style={{ marginRight: 8 }} />
                <GenreFilterButtonText>{t('translations.ritualsScreen.filterButtonText')}</GenreFilterButtonText>                
            </GenreFilterButton>

            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
            >
                <ModalOverlay onPress={() => setModalVisible(false)}>
                    <ModalContainer>
                        <PagesTitle title={t('translations.ritualsScreen.filterModalTitle')} />

                        <TagsChoiseContainer>
                            {avaiableGenres.map((genre) => (
                                <TagButton 
                                    key={genre.id}
                                    genre={genre}
                                    isSelected={selectedGenres.includes(genre.name)}
                                    onPress={() => {
                                        handleGenreSelection(genre);
                                    }}
                                >
                                    <TagButtonText isSelected={selectedGenres.includes(genre.name)} >{genre.name}</TagButtonText>
                                </TagButton>
                            ))}        
                        </TagsChoiseContainer>

                        <ModalButtonFilter onPress={() => setModalVisible(false)}>
                            <Feather name="check" size={16} color="#ffffff" style={{ marginRight: 8 }} />
                            <ModalButtonFilterText>{t('translations.ritualsScreen.applyFilterButtonText')}</ModalButtonFilterText>
                        </ModalButtonFilter>

                    </ModalContainer>                     
                </ModalOverlay>

            </Modal>

        </GenreFilterContainer>

        
    );
}