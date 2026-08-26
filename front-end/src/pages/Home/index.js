import React, { useContext } from 'react';
import { HomeContainer, HomePageContent, AlbumOfTheDay, GenreName } from './style';
import PageHeader from '../../components/PageHeader';
import AlbumOfTheDayComponent from '../../components/AlbumOfTheDay';
import ListenLinkBox from '../../components/ListenLinkBox';
import MyGenresListTags from '../../components/MyGenresListTags';
import AlbumRatingSystem from '../../components/AlbumRatingSystem';
import PagesTitle from '../../components/PagesTitle';

import { UserContext } from '../../contexts/userContext';

export default function Home() {

  const { albumOfTheDay, userFavGenres } = useContext(UserContext);

  function normalizeGenreName(genre) {
    var normalizedGenre = genre.replace(/-/g, ' '); 
    return capitalizeFirstLetter(normalizedGenre); 
  }

  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  return (
    <HomeContainer>
        <PageHeader title="Metal Ritual" /> 

        <HomePageContent>
          
          <AlbumOfTheDay>
            <PagesTitle title="Ritual do Dia" />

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
              <AlbumRatingSystem />              
            </>
          ): <></>}

          {userFavGenres.length > 0 && <MyGenresListTags />}

        </HomePageContent>
      
    </HomeContainer>
  );
}

