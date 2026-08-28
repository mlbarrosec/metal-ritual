import React, { forwardRef } from 'react';
import { AlbumCoverImage, AlbumInfoText, AlbumTitleText, ShareContainer, ShareLogo } from './style';
import ViewShot from 'react-native-view-shot';

import SkullsRating from '../SkullsRating';


const ShareComponent = forwardRef(({ albumTitle, albumName, imageUrl, releaseDate, rating }, ref) => {
    return (
        <ViewShot ref={ref} options={{ format: 'png', quality: 0.9 }}>
            <ShareContainer>
                <ShareLogo source={require('../../assets/imgs/share-logo.png')} />

                <AlbumTitleText> {albumTitle}</AlbumTitleText>
                <AlbumCoverImage source={{ uri: imageUrl }} />

                <AlbumInfoText>{albumName}</AlbumInfoText>
                <AlbumInfoText>{releaseDate}</AlbumInfoText>

                <SkullsRating rating={rating} width={25} height={35} />
            </ShareContainer>
        </ViewShot>
    )
});

export default ShareComponent;