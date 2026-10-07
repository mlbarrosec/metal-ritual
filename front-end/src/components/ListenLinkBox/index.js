/**
 * Componente ListenLinkBox
 * 
 * Renderiza um botão interativo que permite abrir um link para ouvir música em uma plataforma específica.
 * Exibe o ícone e nome da plataforma (ex: Spotify) com um ícone de seta.
 * 
 * - Nome da plataforma de streaming (ex: "Spotify")
 * - URL da plataforma para abrir
 * 
 *  Botão clicável que abre o link da plataforma
 */


import { ListenLinkBoxContainer, PlatformContainer, PlatformIcon, PlatformText, ListenLinkBoxButton } from './style';
import { Linking, Alert } from 'react-native';

import { Feather } from '@expo/vector-icons';

import { useTranslation } from 'react-i18next';

const PlatformIcons = {
    Spotify: require('../../assets/imgs/Spotify_Primary_Logo_RGB_Green.png'),
    Youtube: require('../../assets/imgs/youtube-music-icon.png'),
};

export default function ListenLinkBox({ platform, link }) {

    const { t } = useTranslation();

    let linkText = `${t('translations.homeScreen.listenToText')} ${platform}`;
    let iconSource = PlatformIcons[platform] || require('../../assets/imgs/skull-circle-icon.png');
   
    async function goToLink(url) {
        try {
            await Linking.openURL(url);
        } catch (error) {
            Alert.alert(`Ocorreu um erro ao tentar abrir o link: ${url}`);
        }
    }

    return (
        <ListenLinkBoxContainer>
            <ListenLinkBoxButton onPress={() => goToLink(link)}>
                <PlatformContainer>
                    <PlatformIcon source={iconSource}></PlatformIcon>
                    <PlatformText>{linkText}</PlatformText>
                </PlatformContainer>

                <Feather name="arrow-right" size={24} color="white" />
            </ListenLinkBoxButton>
        </ListenLinkBoxContainer>
    );
}

