import React, { useState, useEffect, useContext } from 'react';
import { AlbumRatingSystemContainer, RatingSystemTitle, SkullsRatingContainer, SkullEmpty, SkullButton, AlbumRattingHeaderContainer, RatingNumberText } from './style';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '../../contexts/userContext';
import { AuthContext } from '../../contexts/auth';

import { collection, query, where, getDocs, doc, updateDoc, addDoc } from 'firebase/firestore';
import { db } from '../../firebase/firebaseConnection';

export default function AlbumRatingSystem() {
    
    const [rating, setRating] = useState(0);
    const { albumOfTheDay } = useContext(UserContext);
    const { user } = useContext(AuthContext);

    useEffect(() => {        
        fetchRating();
    }, []);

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
                });
            }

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
        </AlbumRatingSystemContainer>
    );
}