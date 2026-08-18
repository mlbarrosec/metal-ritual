import React, { useEffect, useState, useContext } from 'react';
import { Page, LinkButton, LinkText } from '../../globalStyles';

import { PageTitle, PageSubTitle, Container, UserInformation, AlbumOfTheDay } from './style';

import Logo from '../../components/Logo';
import PageHeader from '../../components/PageHeader';

import { AuthContext } from '../../contexts/auth';

export default function Home() {

  const { userProfile, signOut } = useContext(AuthContext);

  return (
    <Page>
        <Container>
            <PageHeader title="Seu Álbum" /> 

            <UserInformation>
              <Logo size="small" />
              <PageTitle>Bem-vindo!!</PageTitle>
              <PageSubTitle>{userProfile?.name}</PageSubTitle>

              <AlbumOfTheDay>
                <PageTitle>Aqui está seu álbum de hoje</PageTitle>
              </AlbumOfTheDay>

            </UserInformation>

            
            
            {/* <LinkButton onPress= { () => signOut() }>
                <LinkText>Sair</LinkText>
            </LinkButton> */}
        </Container>
    </Page>
  );
}

