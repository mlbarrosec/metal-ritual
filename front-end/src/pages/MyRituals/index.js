import React, { useContext, useEffect, useState } from 'react';
import { MyRitualsContainer, MyRitualsContent } from './style';

import { UserContext } from '../../contexts/userContext';

import PagesTitle from '../../components/PagesTitle';
import PageHeader from '../../components/PageHeader';
import MyRitualsResume from '../../components/MyRitualsResume';
import MyRitualsList from '../../components/MyRitualsList';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ImageBackground } from 'expo-image';
import { useTranslation } from 'react-i18next';

// Página "Meus Rituais" que exibe os rituais realizados pelo usuário, incluindo resumo e lista detalhada.
export default function MyRituals() {
    const { listOfAlbumsFromUser } = useContext(UserContext);
    const [ rituals, setRituals ] = useState([]);
    const insets = useSafeAreaInsets();

    const { t } = useTranslation();

    useEffect(() => {
        // Ao entrar na página, atualiza a lista de rituais com os álbuns do usuário
        // Vai ser nessa lista que vou fazer a busca e os filtros, e não na lista original do usuário
        setRituals(listOfAlbumsFromUser);
    }, [listOfAlbumsFromUser]);


    function calculeRatingMedia() {
        
        // Adiciona a classificação do ritual, ou 0 se não houver classificação
        let totalRating = 0;
        rituals.forEach(ritual => {
            totalRating += ritual.AlbumRating || 0; 
        });
        
        // Retorna a média arredondada para 2 casas decimais
        return rituals.length > 0 ? (totalRating / rituals.length).toFixed(1) : 0; 

    }

    return ( 
        <ImageBackground
            source={require('../../assets/imgs/bg-texture.png')}
            contentFit="cover"
            style={{ flex: 1, width: '100%', backgroundColor: '#1a1a1a' }}
        >
            <MyRitualsContainer style={{ paddingBottom: insets.bottom + 110 }}>
                <PageHeader title={t('translations.ritualsScreen.pageTitle')} />
                <MyRitualsContent>
                    <PagesTitle title={t('translations.ritualsScreen.totalRitualsText')} />
                    <MyRitualsResume totalRituals={rituals.length} ratingMedia={calculeRatingMedia()} />
                    <MyRitualsList listOfRituals={rituals} />
                </MyRitualsContent>
            </MyRitualsContainer>
        </ImageBackground>
    );
}

