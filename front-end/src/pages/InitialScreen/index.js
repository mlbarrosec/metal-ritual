import React from 'react';
import { Page, Container } from '../../globalStyles';

import Logo from '../../components/Logo';
import { TitlePage, SubTitleMsg } from './style';

export default function InitialScreen() {
  return (
    <Page>
        <Container>
            <Logo size="medium" />
            <TitlePage source={require('../../assets/imgs/metal_ritual_title.png')} />
            <SubTitleMsg>Todo Dia - Um Álbum - Seu Veredito</SubTitleMsg>
        </Container>
    </Page>
  );
}