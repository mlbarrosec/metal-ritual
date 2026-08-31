import React, { forwardRef } from 'react';
import { AlbumCoverImage, AlbumInfoText, AlbumTitleText, ShareContainer, ShareLogo, AppName } from './style';
import ViewShot from 'react-native-view-shot';

import SkullsRating from '../SkullsRating';


const ShareComponent = forwardRef(({ albumTitle, albumName, imageUrl, releaseDate, rating }, ref) => {
    return (
        <ViewShot ref={ref} options={{ format: 'png', quality: 0.9 }}>
            <ShareContainer>
                <AppName source={require('../../assets/imgs/metal_ritual_title.png')} />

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