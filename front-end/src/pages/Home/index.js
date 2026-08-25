import React, { useContext } from 'react';
import { Page } from '../../globalStyles';

import { HomeContainer, HomePageContent, AlbumOfTheDay, AlbumDayTitle, AlbumDayTitleContainer, TitleLine, GradientBackground } from './style';

import PageHeader from '../../components/PageHeader';
import AlbumOfTheDayComponent from '../../components/AlbumOfTheDay';
import ListenLinkBox from '../../components/ListenLinkBox';
import MyGenresListTags from '../../components/MyGenresListTags';
import AlbumRatingSystem from '../../components/AlbumRatingSystem';

import { UserContext } from '../../contexts/userContext';

export default function Home() {

  const { albumOfTheDay, userFavGenres } = useContext(UserContext);

  return (
    <HomeContainer>
        <PageHeader title="Metal Ritual" /> 

        <HomePageContent>
          
          <AlbumOfTheDay>
            <AlbumDayTitleContainer>
              <TitleLine />
              <AlbumDayTitle> Álbum de Hoje </AlbumDayTitle>
              <TitleLine />
            </AlbumDayTitleContainer>

            <AlbumOfTheDayComponent />
          </AlbumOfTheDay>

          {albumOfTheDay && userFavGenres.length > 0 ? (
            <>
              <ListenLinkBox platform="Spotify" link={albumOfTheDay?.spotify_url} />
              <AlbumRatingSystem />
              <MyGenresListTags />
            </>
          ): <></>}

          

        </HomePageContent>
      
    </HomeContainer>
  );
}

