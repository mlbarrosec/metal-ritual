import React, { useContext } from 'react';
import { HomeContainer, HomePageContent, AlbumOfTheDay, GenreName, MessageContainer, HomePageMessage } from './style';
import PageHeader from '../../components/PageHeader';
import AlbumOfTheDayComponent from '../../components/AlbumOfTheDay';
import ListenLinkBox from '../../components/ListenLinkBox';
import AlbumRatingSystem from '../../components/AlbumRatingSystem';

import { UserContext } from '../../contexts/userContext';

import { ScrollView } from 'react-native';
import { ImageBackground } from 'expo-image';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Home() {
  const insets = useSafeAreaInsets();

  const { albumOfTheDay, userFavGenres, isAlbumOfTheDayLoading } = useContext(UserContext);

  function normalizeGenreName(genre) {
    var normalizedGenre = genre.replace(/-/g, ' '); 
    return capitalizeFirstLetter(normalizedGenre); 
  }

  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  return (
    <ImageBackground 
          source={require('../../assets/imgs/bg-texture.png')}
          contentFit="cover"
          style={{ flex: 1, width: '100%', backgroundColor: '#1a1a1a' }}
        >
      <HomeContainer>          
          <PageHeader title="Metal Ritual" /> 

          <HomePageContent>          
              <ScrollView
                contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
                showsVerticalScrollIndicator={false}
              >
              
                <AlbumOfTheDay>
                  { albumOfTheDay && 
                    <GenreName>
                      {normalizeGenreName(albumOfTheDay.genre)}
                    </GenreName> 
                  }

                  <AlbumOfTheDayComponent />

                </AlbumOfTheDay>

                {albumOfTheDay && userFavGenres.length > 0 ? (
                  <>
                    <ListenLinkBox platform="Spotify" link={albumOfTheDay?.spotify_url} />

                    {albumOfTheDay?.youtube_music_url && (
                      <ListenLinkBox platform="Youtube" link={albumOfTheDay.youtube_music_url} />
                    )}

                    <AlbumRatingSystem /> 
                  </>
                ): <></>}

                {/* {userFavGenres.length > 0 && <MyGenresListTags />} */}

                {userFavGenres.length > 0 && !albumOfTheDay && !isAlbumOfTheDayLoading &&
                  <MessageContainer>
                    <HomePageMessage color="#C62828" uppercase={true} fontSize={30}>DESACELERE! 
                    </HomePageMessage> 
                    <HomePageMessage color="#94A3B8" uppercase={false} fontSize={14}>
                        Deixe o mundo lá fora por alguns minutos e ouça um álbum do começo ao fim como nos velhos tempos.
                    </HomePageMessage>                    
                  </MessageContainer>
                }
              
              </ScrollView>
          </HomePageContent>        
      </HomeContainer>
    </ImageBackground>
  );
}

