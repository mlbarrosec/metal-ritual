import React, { useContext } from 'react';
import { Page } from '../../globalStyles';

import { Container, HomePageContent, AlbumOfTheDay, AlbumDayTitle } from './style';

import Logo from '../../components/Logo';
import PageHeader from '../../components/PageHeader';
import AlbumOfTheDayComponent from '../../components/AlbumOfTheDay';
import ListenLinkBox from '../../components/ListenLinkBox';

import { UserContext } from '../../contexts/userContext';

export default function Home() {

  const { albumOfTheDay } = useContext(UserContext);

  return (
    <Page>
        <Container>
            <PageHeader title="Metal Ritual" /> 

            <HomePageContent>
              <Logo size="small" />
              {/* <PageTitle>Bem-vindo!!</PageTitle>
              <PageSubTitle>{userProfile?.name}</PageSubTitle> */}

              <AlbumOfTheDay>
                <AlbumDayTitle>  ---- Álbum de Hoje ----  </AlbumDayTitle>
                <AlbumOfTheDayComponent />
              </AlbumOfTheDay>

              {albumOfTheDay && (
                <ListenLinkBox platform="Spotify" link={albumOfTheDay?.spotify_url} />
              )}

            </HomePageContent>

            
            
            {/* <LinkButton onPress= { () => signOut() }>
                <LinkText>Sair</LinkText>
            </LinkButton> */}
        </Container>
    </Page>
  );
}

