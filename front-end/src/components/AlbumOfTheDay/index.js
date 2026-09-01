import React, { useState, useContext, useEffect } from 'react';
import { AlbumContainer, 
    AlbumImage, 
    AlbumTitle, 
    AlbumArtist, 
    AlbumReleaseDate, 
    UnlockAlbumButton, 
    ButtonIconContainer, 
    ButtonText,
    MessageText,
    ButtonMessage,
    ButtonMessageText } from './style';

import Logo from '../Logo';

import { ActivityIndicator, TouchableOpacity } from 'react-native';

import { api, api2 } from '../../services/api';
import { UserContext } from '../../contexts/userContext';

import { useNavigation } from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import ErrorServicesComponent from '../ErrorServicesComponent';
import { Feather } from '@expo/vector-icons';

export default function AlbumOfTheDay() {    
    const [loading, setLoading] = useState(false);
    const { albumOfTheDay, setAlbumOfTheDay, userFavGenres, listOfAlbumsFromUser, isUnderGround } = useContext(UserContext);
    const navigation = useNavigation();
    const [apiCallError, setApiCallError] = useState(false);
    
    const [isInitializing, setIsInitializing] = useState(true); 

    useEffect(() => {
        loadAlbumOfTheDayFromStorage();
        //clearAlbumOfTheDayFromStorage(); // Limpa o álbum do dia armazenado localmente para permitir a busca de um novo álbum        
    }, []);

    async function getAlbum(retryCount = 0, tempExcludedAlbums = []) {
        // Essa função busca um álbum do dia baseado em um gênero específico. O gênero é definido no back-end e pode ser alterado conforme necessário. A função faz uma chamada à API para obter os dados do álbum e, em seguida, busca informações adicionais sobre o álbum no Spotify.

        // Gera um genero aletório baseado nos gêneros favoritos do usuário. Se o usuário não tiver gêneros favoritos, um gênero padrão será usado.
        
        const genreId = getRandomGenre(); 
        const genre = formatGenre(genreId); 

        if (retryCount  === 0) {
            setApiCallError(false);
            setLoading(true);
        }
        
        const isUndergroundValue = isUnderGround; 
        // Defina como true se você quiser buscar álbuns underground, ou false para álbuns clássicos

        const baseExcludedAlbums = mountExcludedAlbumsList(listOfAlbumsFromUser);        
        const excludedAlbums = [...baseExcludedAlbums, ...tempExcludedAlbums]; 
        // Lista de álbuns a serem excluídos da busca, caso necessário
        // Albums já avaliados ou que falharam na busca no spotify serão adicionados a essa lista para evitar repetições

        try {
            console.log(`search-album/${encodeURIComponent(genre)} (Tentativa: ${retryCount + 1})`);

            let payload = {
                genre: genre,
                isUnderground: JSON.parse(isUndergroundValue),
                excludedAlbums: excludedAlbums
            }
            
            const albumData = await api2.post(`search-album`, payload);
            
            searchAlbumInSpotify(albumData.data, genre, retryCount, excludedAlbums); 

        } catch (error) {            
            setApiCallError(true);
            setLoading(false);

             if (error.response) {
                // O servidor respondeu com um status fora do range 2xx
                console.error('Error searching album in GROQ API - Response status:', error.response.status);
                console.error('Error searching album in GROQ API - Response data:', error.response.data);               
            } 
           
        }
    }

    // Essa função busca informações detalhadas sobre o álbum no Spotify usando os dados obtidos da API. Ela faz uma chamada à API do Spotify para obter informações adicionais, como a imagem do álbum, o nome do artista e a data de lançamento. Os resultados são então armazenados no estado global do contexto do usuário.
    async function searchAlbumInSpotify(albumData, genreOfTheDay, retryCount, excludedAlbums) {

        const MAX_RETRIES = 5; // Número máximo de tentativas de busca no Spotify

        try {
            const response = await api.get(`albums?title=${encodeURIComponent(albumData.album)}&artist=${encodeURIComponent(albumData.artist)}`);

            let spotifyResponse = response.data.results;
            let tmpAlbumOfTheDay ={
                ...spotifyResponse,
                genre: genreOfTheDay,
            }
            setAlbumOfTheDay(tmpAlbumOfTheDay);
            saveAlbumOfTheDayToStorage(tmpAlbumOfTheDay);

            setLoading(false);

        } catch (error) {

            if (retryCount < MAX_RETRIES) {
                console.warn(`Álbum não encontrado no Spotify. Tentando um novo álbum... (${retryCount + 1}/${MAX_RETRIES})`);
                
                // Adiciona o álbum que falhou à lista de álbuns excluídos para evitar repetições nas próximas tentativas
                const failedAlbumString = `${albumData.album} - ${albumData.artist}`;
                const newExcludedAlbums = [...excludedAlbums, failedAlbumString];

                return getAlbum(retryCount + 1, newExcludedAlbums);
                // Chama a função novamente com o contador de tentativas incrementado e a lista de álbuns excluídos atualizada
                // Sai da função para evitar que o erro seja tratado como uma falha final
            }

            setApiCallError(true);
            setLoading(false);

            if (error.response) {
                // O servidor respondeu com um status fora do range 2xx
                console.error('Error searching album in Spotify - Response status:', error.response.status);
                console.error('Error searching album in Spotify - Response data:', error.response.data);               
            } 
        } 
    }

    function mountExcludedAlbumsList(listOfAlbumsFromUser) {
        // Implementar a lógica para montar a lista de álbuns a serem excluídos da busca
        return listOfAlbumsFromUser.map(album => {
            return album.AlbumTitle + ' - ' + album.AlbumArtist;
        });
    }

    // Essa função retorna um gênero aleatório da lista de gêneros favoritos do usuário. Se o usuário não tiver gêneros favoritos, ela retorna um gênero padrão.
    function getRandomGenre() {
        
        if (userFavGenres.length > 0) {
            const randomIndex = Math.floor(Math.random() * userFavGenres.length);
            let selectedGenre = formatGenre(userFavGenres[randomIndex]);   
            return selectedGenre;
        } else {
            return "Heavy Metal";
        }
    }
    
    // Essa função formata o gênero removendo hífens e substituindo-os por espaços. Isso é necessário para padronizar o formato do gênero antes de enviá-lo à API do Spotify, garantindo que a busca seja realizada com o formato correto.
    function formatGenre(genre) {
        return genre.replace(/-/g, ' ');
    }

    async function saveAlbumOfTheDayToStorage(album) {
        console.log(album)
        try {
            // Salva o album do dia no AsyncStorage para persistência local. O álbum é convertido em uma string JSON antes de ser armazenado.
            // salva também o estado albumOfTheDayActive no contexto como true, indicando que o álbum do dia foi desbloqueado.
            await AsyncStorage.setItem('album-of-the-day', JSON.stringify(album));
            await AsyncStorage.setItem('album-of-the-day-date', new Date().toDateString());
        } catch (error) {
            console.error('Error saving album of the day to storage:', error);
        }
    }

    // Essa função carrega o álbum do dia armazenado localmente no AsyncStorage. Ela verifica se existe um álbum salvo para o dia atual comparando as datas. Se a data armazenada corresponder à data de hoje, o álbum é recuperado e restaurado no estado global do contexto. Caso contrário, os dados antigos são removidos do armazenamento para garantir que um novo álbum seja buscado no próximo dia.
    async function loadAlbumOfTheDayFromStorage() {
        try {

            const saveData = await AsyncStorage.getItem('album-of-the-day-date');
            const today = new Date().toDateString();

            if (saveData === today) {
                const albumData = await AsyncStorage.getItem('album-of-the-day');
                if (albumData) {
                    setAlbumOfTheDay(JSON.parse(albumData));
                }
            } else {
                clearAlbumOfTheDayFromStorage();

                console.log('No album of the day found for today. Ready to fetch a new one.');
            }
            
        } catch (error) {
            console.error('Error loading album of the day from storage:', error);
        } finally {
            setIsInitializing(false);
        }
    }
    
    async function clearAlbumOfTheDayFromStorage() {
        await AsyncStorage.multiRemove(['album-of-the-day', 'album-of-the-day-date']);
        const storedRating = await AsyncStorage.getItem('album-day-rating');
        if (storedRating) {
            await AsyncStorage.removeItem('album-day-rating');
        }
        setIsInitializing(false);
    }
    // Implementar lógica para manter o álbum do dia atualizado diariamente, possivelmente usando AsyncStorage ou outra forma de persistência local.
    // Não permitir que o usuário busque um novo álbum até que o dia mude, garantindo que o "álbum do dia" seja consistente e individual para todos os usuários.

    if (isInitializing) {
        return (
            <AlbumContainer style={{ justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#fff" />
            </AlbumContainer>
        );
    }
    
    return (
        <AlbumContainer>            
            {!userFavGenres || userFavGenres.length === 0 ? (
                <>
                    <MessageText>Adicione seus gêneros de metal favoritos para desbloquear o álbum do dia!</MessageText>
                    <ButtonMessage>
                        <ButtonMessageText onPress={() => navigation.navigate('Meus Gêneros')}>Escolher meus gêneros</ButtonMessageText>
                    </ButtonMessage>
                </>
            ) : (
                <>
                    {albumOfTheDay ? (
                        <>
                            <AlbumImage source={{ uri: albumOfTheDay.image }} />
                            <AlbumTitle>{albumOfTheDay.name ? albumOfTheDay.name : 'Nome não disponível'}</AlbumTitle>
                            <AlbumArtist>{albumOfTheDay.artist && albumOfTheDay.artist.length > 0 ? albumOfTheDay.artist[0].name : 'Artista não disponível'}</AlbumArtist>

                            {/* formatar essa data para BR */}
                            <AlbumReleaseDate>Data de lançamento: {albumOfTheDay.release_date ? albumOfTheDay.release_date : 'Data não disponível'}</AlbumReleaseDate>
                        </>
                    ) : (
                        <UnlockAlbumButton onPress={() => getAlbum()}>
                            {loading ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (                                
                                <ButtonIconContainer>
                                    <Logo size="medium" />
                                </ButtonIconContainer>
                            )}
                            {loading ? (
                                <ButtonText>Desbloqueando...</ButtonText>
                            ) : (
                                <>
                                    <Feather name="arrow-up-circle" size={24} color="#fff" style={{ marginTop: 8 }} />
                                    <ButtonText>Pressione para começar o ritual!</ButtonText>
                                </>
                            )}
                        </UnlockAlbumButton>
                    )}

                    {apiCallError && (
                        <ErrorServicesComponent errorMessage="Falha ao carregar o álbum do dia!" instructions="Tente novamente mais tarde." />
                    )}
                </>
            
                
            )}
        </AlbumContainer>

        
    );
}


// Componente que exibe um álbum do dia
// Permite ao usuário buscar informações sobre um álbum específico através de uma chamada à API
// Exibe a imagem, nome, artista e data de lançamento do álbum selecionado