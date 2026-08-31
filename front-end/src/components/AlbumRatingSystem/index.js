import React, { useState, useEffect, useContext, useRef } from 'react';
import { AlbumRatingSystemContainer, RatingSystemTitle, SkullsRatingContainer, SkullEmpty, SkullButton, AlbumRattingHeaderContainer, RatingNumberText, ShareButton, ShareButtonText, ModalOverlay, ModalContainer } from './style';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '../../contexts/userContext';
import { AuthContext } from '../../contexts/auth';

import { collection, query, where, getDocs, doc, updateDoc, addDoc } from 'firebase/firestore';
import { db } from '../../firebase/firebaseConnection';

import { StyleSheet, Alert, Modal } from 'react-native';

import { Feather } from '@expo/vector-icons';

import ShareComponent from '../ShareComponent';

import * as Sharing from 'expo-sharing'
import Share from 'react-native-share';


export default function AlbumRatingSystem() {
    
    const [rating, setRating] = useState(0);
    const [ ratingSaved, setRatingSaved ] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const { albumOfTheDay } = useContext(UserContext);
    const { user } = useContext(AuthContext);
    const { getListOfAlbumsFromUser } = useContext(UserContext);

    const cardRef = useRef();
    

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

    async function handleSetRating(newRating) {
        setRating(newRating);          
        await AsyncStorage.setItem('album-day-rating', newRating.toString()) 
        saveAlbumDataInDatabase(newRating); // Salva os dados do álbum no Firestore, incluindo a avaliação do usuário        
        // Salva os dados do álbum no Firestore, incluindo a avaliação do usuário  
        setRatingSaved(true); // Indica que a avaliação foi salva      
    }

    async function saveAlbumDataInDatabase(newRating) {
        // Esse salvamento só deve acorrer se não o album ainda não foi avaliado no dia. Se o usuário já avaliou, não deve salvar novamente e sim só alterar a propo de rating dele.
        
        try {
            const userAlbumRef = collection(db, 'users-albums', user.uid, 'my-albums');

            // Verifica se o álbum do dia já foi salvo no Firestore para o usuário. Se já existir, atualiza apenas a avaliação. 
            // Caso contrário, cria um novo documento com os dados do álbum e a avaliação. 
            const q = query (userAlbumRef, where('AlbumId', '==', albumOfTheDay.id));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                const existingDoc = querySnapshot.docs[0];
                const docRef = doc(db, 'users-albums', user.uid, 'my-albums', existingDoc.id);
                await updateDoc(docRef, {
                    AlbumRating: newRating,
                });
            } else {
                await addDoc(userAlbumRef, {
                    AlbumId: albumOfTheDay.id,
                    AlbumTitle: albumOfTheDay.name,
                    AlbumArtist: albumOfTheDay.artist[0].name,
                    AlbumReleaseDate: albumOfTheDay.release_date,
                    AlbumImage: albumOfTheDay.image,
                    AlbumRating: newRating,
                    AlbumGenre: capitalizeFirstLetter(albumOfTheDay.genre),
                    AlbumListenLink: albumOfTheDay.spotify_url,
                    AlbumInsertDate: new Date(),
                });
            }

            await getListOfAlbumsFromUser();

        } catch (error) {
            console.error('Error saving album data in database:', error);
        }
    }

    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    return (
        <AlbumRatingSystemContainer>
           <AlbumRattingHeaderContainer>
                <RatingSystemTitle> Como foi o ritual?</RatingSystemTitle>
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
                    <ShareButtonText>Compartilhar</ShareButtonText>           
                </ShareButton>
           )}
           

            <Modal
                visible={isModalVisible}
                transparent={true}
                animationType="slide"
            >
                <ModalOverlay onPress={() => setIsModalVisible(false)}>
                    <ModalContainer onStartShouldSetResponder={() => true}>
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
                            <ShareButtonText>Compartilhar Ritual</ShareButtonText>
                        </ShareButton>
                    </ModalContainer>
                </ModalOverlay>
                
            </Modal>
        </AlbumRatingSystemContainer>
    );
}

const styles = StyleSheet.create({
  container: {
    width: 200,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1a1a1a',
  }
});