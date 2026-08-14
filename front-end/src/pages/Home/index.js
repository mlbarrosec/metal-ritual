import React, { useEffect, useState, useContext } from 'react';
import { Container, Page, PageTitle, PageSubTitle, LinkButton, LinkText } from '../../globalStyles';

import Logo from '../../components/Logo';
import { AuthContext } from '../../contexts/auth';

export default function Home() {

  const { userProfile, signOut } = useContext(AuthContext);

  return (
    <Page>
        <Container>
            <Logo size="small" />

            <PageTitle>Bem vindo!!</PageTitle>
            
            <PageSubTitle>{userProfile?.name}</PageSubTitle>
            
            <LinkButton onPress= { () => signOut() }>
                <LinkText>Sair</LinkText>
            </LinkButton>
        </Container>
    </Page>
  );
}

