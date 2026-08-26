import React, { useContext, useEffect, useState } from 'react';
import { MyRitualsContainer, MyRitualsContent } from './style';
import { ScrollView } from 'react-native';

import { UserContext } from '../../contexts/userContext';

import PagesTitle from '../../components/PagesTitle';
import PageHeader from '../../components/PageHeader';
import MyRitualsResume from '../../components/MyRitualsResume';
import MyRitualsList from '../../components/MyRitualsList';

export default function MyRituals() {
    const { listOfAlbumsFromUser } = useContext(UserContext);
    const [ rituals, setRituals ] = useState([]);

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
        <MyRitualsContainer>
                <PageHeader title="Meus Rituais" />
                <MyRitualsContent>
                    <PagesTitle title="Rituais Realizados" />
                    <MyRitualsResume totalRituals={rituals.length} ratingMedia={calculeRatingMedia()} />
                    <MyRitualsList listOfRituals={rituals} />
                </MyRitualsContent>
        </MyRitualsContainer>
    );
}

