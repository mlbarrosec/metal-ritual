/**
 * Componente responsável pela avaliação do álbum do dia.
 *
 * Permite ao usuário atribuir uma nota de 1 a 5, exibida por meio de caveiras,
 * e salva a avaliação localmente para recuperá-la durante o dia. A nota e os
 * dados do álbum também são persistidos no Firestore. Após avaliar, o usuário
 * pode abrir um modal com um cartão do ritual e compartilhar sua avaliação
 * como imagem usando o recurso de compartilhamento do dispositivo.
 */

import React, { useState, useEffect, useContext, useRef } from 'react';
import { AlbumRatingSystemContainer, RatingSystemTitle, SkullsRatingContainer, SkullEmpty, SkullButton, AlbumRattingHeaderContainer, RatingNumberText, ShareButton, ShareButtonText, ModalOverlay, ModalContainer, ModalBar } from './style';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '../../contexts/userContext';
import { AuthContext } from '../../contexts/auth';

import {  doc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase/firebaseConnection';

import { Alert, Modal } from 'react-native';

import { Feather } from '@expo/vector-icons';

import ShareComponent from '../ShareComponent';

import * as Sharing from 'expo-sharing'

import { useTranslation } from 'react-i18next';

export default function AlbumRatingSystem() {
    
    const [rating, setRating] = useState(0);
    const [ ratingSaved, setRatingSaved ] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const { albumOfTheDay } = useContext(UserContext);
    const { user } = useContext(AuthContext);
    const { getListOfAlbumsFromUser } = useContext(UserContext);

    const [isSaving, setIsSaving] = useState(false); // Estado para indicar se o salvamento está em andamento

    const cardRef = useRef();    

    const { t } = useTranslation();

    useEffect(() => {        
        fetchRating();
        
        if (rating > 0) {
            setRatingSaved(true);
        }

    }, [rating]);

    // Função para capturar a imagem do card e compartilhar
    const handleShare = async () => {
        try {
            // Acessa o método capture() do ViewShot que está dentro do CardShareComponent para capturar a imagem do card
            const uri = await cardRef.current.capture();

            const isAvailable = await Sharing.isAvailableAsync();
            if (!isAvailable) {
                Alert.alert('Compartilhando', 'Compartilhando a imagem do álbum do dia...');
                return;
            }

            await Sharing.shareAsync(uri, {
                mimeType: 'image/png',
                dialogTitle: 'Compartilhar Ritual',
            });

            // const shareOptions = {
            //     social: Share.Social.INSTAGRAM_STORIES,
            //     backgroundImage: uri,
            //     appId: '38b93069df413cbe2a171d90bbed0603',
            // };

            // await Share.shareSingle(shareOptions);

            setIsModalVisible(false)

        } catch (error) {
            if (error.message && error.message.includes('not installed')) {
                Alert.alert('Aplicativo não encontrado', 'Parece que o Instagram não está instalado neste dispositivo.');
            } else {
                console.error('Erro durante o compartilhamento:', error);
            }
        }
    }

    // Função para buscar a avaliação salva no AsyncStorage
    async function fetchRating() {
        const savedData = await AsyncStorage.getItem('album-of-the-day-date');
        const today = new Date().toDateString();

        if (savedData === today) {
            const storedRating = await AsyncStorage.getItem('album-day-rating');
            if (storedRating) {
                setRating(parseInt(storedRating, 10));                
            }
        } else {             
            await AsyncStorage.removeItem('album-day-rating');            
        }
    }

    // Função para salvar a avaliação no AsyncStorage e no Firestore
    async function handleSetRating(newRating) {
        if(isSaving) return; // Se já estiver salvando, não faz nada

        setRating(newRating);          
        await AsyncStorage.setItem('album-day-rating', newRating.toString()) 
        
        // Salva os dados do álbum no Firestore, incluindo a avaliação do usuário     
        saveAlbumDataInDatabase(newRating);    

        // Indica que a avaliação foi salva
        setRatingSaved(true);       
    }

    // Função para salvar os dados do álbum no Firestore, incluindo a avaliação do usuário
    async function saveAlbumDataInDatabase(newRating) {
        // Indica que o salvamento começou
        setIsSaving(true); 

        // Esse salvamento só deve acorrer se não o album ainda não foi avaliado no dia. Se o usuário já avaliou, não deve salvar novamente e sim só alterar a propo de rating dele.        
        try {

            // Verifica se o álbum do dia já foi salvo no Firestore para o usuário. Se já existir, atualiza apenas a avaliação. 
            // Caso contrário, cria um novo documento com os dados do álbum e a avaliação.
            const docRef = doc(db, 'users-albums', user.uid, 'my-albums', albumOfTheDay.id);
             await setDoc(docRef, {
                AlbumId: albumOfTheDay.id,
                AlbumTitle: albumOfTheDay.name,
                AlbumArtist: albumOfTheDay.artist[0].name,
                AlbumReleaseDate: albumOfTheDay.release_date,
                AlbumImage: albumOfTheDay.image,
                ArtistImage: albumOfTheDay.artist_images,
                ArtistURL: albumOfTheDay.artist_url,
                AlbumRating: newRating,
                AlbumGenre: capitalizeFirstLetter(albumOfTheDay.genre),
                AlbumListenLink: albumOfTheDay.spotify_url,
                AlbumYoutubeLink: albumOfTheDay.youtube_music_url,
                AlbumInsertDate: new Date(),
            }, { merge: true }); // Isso garante que, se o documento já existir, ele será atualizado em vez de sobrescrito.

            await getListOfAlbumsFromUser();

        } catch (error) {
            console.error('Error saving album data in database:', error);
        } finally {
            // Indica que o salvamento terminou
            setIsSaving(false); 
        }
    }

    // Função para capitalizar a primeira letra de uma string
    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    return (
        <AlbumRatingSystemContainer>
           <AlbumRattingHeaderContainer>
                <RatingSystemTitle> {t('translations.homeScreen.ratingSystemTitle')} </RatingSystemTitle>
                <RatingNumberText> {rating} / 5 </RatingNumberText>
           </AlbumRattingHeaderContainer>

           <SkullsRatingContainer>
                {[1, 2, 3, 4, 5].map((index) => (
                    <SkullButton onPress={() => handleSetRating(index)} key={index}>
                        { index <= rating ? (
                            <SkullEmpty 
                                source={require('../../assets/imgs/skull_available_full_red.png')}
                            />
                        ) : (
                            <SkullEmpty 
                                source={require('../../assets/imgs/skull_available_empty.png')}
                            />
                        )}
                    </SkullButton>
                ))}
           </SkullsRatingContainer>

           { ratingSaved && (
                <ShareButton onPress={() => setIsModalVisible(true)}>
                    <Feather name="share-2" size={16} color="#ffffff" style={{ marginRight: 8 }} />
                    <ShareButtonText>{t('translations.homeScreen.shareButtonText')}</ShareButtonText>           
                </ShareButton>
           )}
           

            <Modal
                visible={isModalVisible}
                transparent={true}
                animationType="slide"
            >
                <ModalOverlay onPress={() => setIsModalVisible(false)}>
                    <ModalContainer onStartShouldSetResponder={() => true}>
                        <ModalBar />
                        <ShareComponent
                            ref={cardRef}
                            albumTitle={albumOfTheDay.name}
                            albumName={albumOfTheDay.artist[0].name}
                            imageUrl={albumOfTheDay.image}
                            releaseDate={albumOfTheDay.release_date}
                            rating={rating}
                        />

                        <ShareButton onPress={handleShare}>
                            <Feather name="share-2" size={16} color="#ffffff" style={{ marginRight: 8 }} />
                            <ShareButtonText>{t('translations.homeScreen.shareRitualButtonText')}</ShareButtonText>
                        </ShareButton>
                    </ModalContainer>
                </ModalOverlay>
                
            </Modal>
        </AlbumRatingSystemContainer>
    );
}