import React, { useState, useContext } from 'react';
import { AlbumContainer, 
    AlbumImage, 
    AlbumTitle, 
    AlbumArtist, 
    AlbumReleaseDate, 
    UnlockAlbumButton, 
    ButtonIconContainer, 
    ButtonIcon, 
    ButtonText } from './style';

import { ActivityIndicator } from 'react-native';

import api from '../../services/api';
import { UserContext } from '../../contexts/userContext';

export default function AlbumOfTheDay() {    
    const [loading, setLoading] = useState(false);
    const { albumOfTheDay, setAlbumOfTheDay } = useContext(UserContext);

    async function getAlbum() {

        // Aqui tem que ser implementada a chamada a um novo endPoint da API que retorna o álbum do dia, mas por enquanto, vamos usar um mockQuery para simular a busca de um álbum específico.
        // Penso em algo com IA, gemini talvez
        var IAresponse = {
            title: "Dead Again",
            artist: "Type O Negative"
        }

        const mockQuery = `title=${encodeURIComponent(IAresponse.title)}&artist=${encodeURIComponent(IAresponse.artist)}`;
        console.log('Mock Query:', mockQuery);

        setLoading(true);
        try {
            const response = await api.get(`albums?${mockQuery}`);            
            setAlbumOfTheDay(response.data.results);           
        } catch (error) {
            console.error('Error fetching album:', error);
        } finally {
            setLoading(false);
        }
    }
    
    // Implementar lógica para manter o álbum do dia atualizado diariamente, possivelmente usando AsyncStorage ou outra forma de persistência local.
    // Não permitir que o usuário busque um novo álbum até que o dia mude, garantindo que o "álbum do dia" seja consistente e individual para todos os usuários.
    
    return (
        <AlbumContainer>            
            {albumOfTheDay ? (
                <>
                    <AlbumImage source={{ uri: albumOfTheDay.image }} />
                    <AlbumTitle>{albumOfTheDay.name}</AlbumTitle>
                    <AlbumArtist>{albumOfTheDay.artist[0].name}</AlbumArtist>

                    {/* formatar essa data para BR */}
                    <AlbumReleaseDate>Data de lançamento: {albumOfTheDay.release_date}</AlbumReleaseDate>
                </>
            ) : (
                <UnlockAlbumButton onPress={getAlbum}>
                    {loading ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <ButtonIconContainer>
                            <ButtonIcon source={require('../../assets/imgs/rock-hand-icon.png')} />                            
                        </ButtonIconContainer>
                    )}
                    {loading ? <ButtonText>Desbloqueando...</ButtonText>: <ButtonText>Desbloquear Álbum</ButtonText>}
                </UnlockAlbumButton>
            )}
        </AlbumContainer>
    );
}


// Componente que exibe um álbum do dia
// Permite ao usuário buscar informações sobre um álbum específico através de uma chamada à API
// Exibe a imagem, nome, artista e data de lançamento do álbum selecionado