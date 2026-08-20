import { ListenLinkBoxContainer, PlatformContainer, PlatformIcon, PlatformText, ListenLinkBoxButton } from './style';
import { Linking, Alert } from 'react-native';

import { Feather } from '@expo/vector-icons';

const PlatformIcons = {
    Spotify: require('../../assets/imgs/Spotify_Primary_Logo_RGB_Green.png'),
    Youtube: require('../../assets/imgs/youtube-music-icon.png'),
};

export default function ListenLinkBox({ platform, link }) {

    let linkText = `Ouça no ${platform}`;
    let iconSource = PlatformIcons[platform] || require('../../assets/imgs/skull-circle-icon.png');
   
    async function goToLink(url) {
        try {
            const supported = await Linking.canOpenURL(url);
            if (supported) {
                await Linking.openURL(url);
            } else {
                Alert.alert(`Não é possível abrir o link: ${url}`);
            }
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

