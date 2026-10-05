import React, { useContext } from 'react';
import { HomeContainer, HomePageContent, AlbumOfTheDay, GenreName, MessageContainer, HomePageMessage, HomePageSubMessage } from './style';
import PageHeader from '../../components/PageHeader';
import AlbumOfTheDayComponent from '../../components/AlbumOfTheDay';
import ListenLinkBox from '../../components/ListenLinkBox';
import AlbumRatingSystem from '../../components/AlbumRatingSystem';

import { UserContext } from '../../contexts/userContext';

import { ScrollView } from 'react-native';
import { ImageBackground } from 'expo-image';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from 'react-i18next';

// Page Home: Tela inicial do aplicativo, exibindo o álbum do dia, links de escuta e sistema de avaliação.
export default function Home() {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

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
          <PageHeader title={t('translations.homeScreen.homeTitle')} /> 

          <HomePageContent>          
              <ScrollView
                contentContainerStyle={{ paddingBottom: insets.bottom + 110 }}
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
                    <HomePageMessage color="#E53935" uppercase={true} fontSize={30}>{t('translations.homeScreen.mainMessage')}</HomePageMessage>                    
                    <HomePageSubMessage>
                        {t('translations.homeScreen.subMessage')}
                    </HomePageSubMessage>                    
                  </MessageContainer>
                }
              
              </ScrollView>
          </HomePageContent>        
      </HomeContainer>
    </ImageBackground>
  );
}

