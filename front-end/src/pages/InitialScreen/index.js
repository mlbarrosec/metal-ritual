// Tela inicial do aplicativo, exibindo o logotipo, título e mensagem de boas-vindas.
import React from 'react';
import Logo from '../../components/Logo';
import { TitlePage, SubTitleMsg, PageInitialScreen } from './style';

import { useTranslation } from 'react-i18next'; // importa o hook useTranslation para usar as traduções

export default function InitialScreen() {
  const { t } = useTranslation(); // utiliza o hook useTranslation para obter a função de tradução

  return (
    <PageInitialScreen>
        
      <Logo size="medium" />
      <TitlePage source={require('../../assets/imgs/metal_ritual_title.png')} />
      <SubTitleMsg>{t('translations.initialScreen.message')}</SubTitleMsg>
        
    </PageInitialScreen>
  );
}