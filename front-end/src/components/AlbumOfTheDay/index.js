// Componente que exibe um álbum do dia
// Permite ao usuário buscar informações sobre um álbum específico através de uma chamada à API
// Exibe a imagem, nome, artista e data de lançamento do álbum selecionado

import React, { useEffect, useState } from 'react';
import { AlbumContainer, AlbumImage, AlbumTitle, AlbumArtist, AlbumReleaseDate } from './style';
import { SubmitButton, ButtonText } from '../../globalStyles';
import { ActivityIndicator } from 'react-native';
import api from '../../services/api';

export default function AlbumOfTheDay() {
    const [album, setAlbum] = useState(null);
    const [loading, setLoading] = useState(false);

    async function getAlbum() {

        // Aqui tem que ser implementada a chamada a um novo endPoint da API que retorna o álbum do dia, mas por enquanto, vamos usar um mockQuery para simular a busca de um álbum específico.
        // Penso em algo com IA, gemini talvez

        const mockQuery = 'Turn Loose the Swans';

        setLoading(true);
        try {
            const response = await api.get(`albums?q=${mockQuery}`);
            setAlbum(response.data);           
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

            {/* Implementar links para o spotify, apple music e youtube, para que o usuário possa ouvir o álbum do dia em sua plataforma preferida. */}
            {album ? (
                <>
                    <AlbumImage source={{ uri: album.image }} />
                    <AlbumTitle>{album.name}</AlbumTitle>
                    <AlbumArtist>{album.artist[0].name}</AlbumArtist>

                    {/* formatar essa data para BR */}
                    <AlbumReleaseDate>Data de lançamento: {album.release_date}</AlbumReleaseDate>
                </>
            ) : (
                <SubmitButton onPress={getAlbum}>
                    {loading ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <ButtonText>Buscar álbum</ButtonText>
                    )}
                </SubmitButton>
            )}
        </AlbumContainer>
    );
}