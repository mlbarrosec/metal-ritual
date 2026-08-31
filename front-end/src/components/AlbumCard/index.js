import { AlbumCardContainer, 
    AlbumCardImage, 
    AlbumCardInfo, 
    AlbumCardName,
    ArtistName, 
    TagGenre,
    TagGenreText,
    ReleaseDateContainer,
    ReleaseDateText, 
    AlbumRatingContainer,
    ButtonLink,
    ButonLinkContainer,
    RatingNumberText
} from './style';

import { Linking, Alert } from 'react-native';

import { Feather } from '@expo/vector-icons';

import SkullsRating from '../SkullsRating';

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

export default function AlbumCard({ album }) {
    return (
        <AlbumCardContainer>
            <AlbumCardImage source={{ uri: album ? album.AlbumImage : null }} />

            <AlbumCardInfo>
                <AlbumCardName>{album ? album.AlbumTitle : 'Nome desconhecido'}</AlbumCardName>
                <ArtistName>{album ? album.AlbumArtist: 'Artista desconhecido'}</ArtistName>
                
                <TagGenre>
                    <TagGenreText >
                        {album ? album.AlbumGenre : 'Gênero desconhecido'}
                    </TagGenreText>
                </TagGenre>
                
                <ReleaseDateContainer>
                    <Feather name="calendar" size={16} color="#a5a5a5" />
                    <ReleaseDateText>
                        {album ? album.AlbumReleaseDate : 'Data desconhecida'}
                    </ReleaseDateText>
                </ReleaseDateContainer>
            </AlbumCardInfo>
            

            <AlbumRatingContainer>
                <SkullsRating rating={album ? album.AlbumRating : 0} width={15} height={20} />
                <RatingNumberText>{album ? album.AlbumRating : 'N/A'} / 5 </RatingNumberText>
            </AlbumRatingContainer>

            {album.AlbumListenLink && (
                <ButonLinkContainer>
                    <ButtonLink onPress={() => goToLink(album.AlbumListenLink)}>
                        <Feather name="chevron-right" size={30} color="#FFFFFF" />
                    </ButtonLink>
                </ButonLinkContainer>
            )}
            

        </AlbumCardContainer>
    );
}