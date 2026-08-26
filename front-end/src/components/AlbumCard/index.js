import { AlbumCardContainer, 
    AlbumCardImage, 
    AlbumCardInfo, 
    AlbumCardName,
    ArtistName, 
    TagGenre,
    TagGenreText } from './style';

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
            </AlbumCardInfo>

        </AlbumCardContainer>
    );
}