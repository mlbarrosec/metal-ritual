import React, { useContext } from 'react';
import { MyTagsGenreContainer, TagGenresContainer, TagGenresText, MyTagsGenreTitle, AllGenresListContainer } from './style';

import { UserContext } from '../../contexts/userContext';
import {useNavigation} from '@react-navigation/native';

import NavigateIconButton from '../NavigateIconButton';

export default function MyGenresListTags() {
    const { userFavGenres } = useContext(UserContext);
    const navigation = useNavigation();

    function normalizeGenreName(genre) {
        var normalizedGenre = genre.replace(/-/g, ' '); // Replace hyphens with spaces
        normalizedGenre = normalizedGenre.replace(/\b\w/g, function (match) {
            return match.toUpperCase(); // Capitalize the first letter of each word
        });
        return normalizedGenre;
    }
    
    return (
        <MyTagsGenreContainer>
            {userFavGenres.length > 0 && (
                <MyTagsGenreTitle>Meus Gêneros Favoritos</MyTagsGenreTitle>
            )}

            <AllGenresListContainer>
                {userFavGenres.map((genre, index) => (
                    <TagGenresContainer key={index}>
                        <TagGenresText>{normalizeGenreName(genre)}</TagGenresText>
                    </TagGenresContainer>
                ))}
            </AllGenresListContainer>

           {/* <NavigateIconButton
                iconStyle="library-music"
                navigationRoute="Meus Gêneros"
                ButtonText="Editar Gêneros"
            /> */}
        </MyTagsGenreContainer>
    );
}