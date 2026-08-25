import React, { useState } from 'react';
import { AlbumRatingSystemContainer, RatingSystemTitle, SkullsRatingContainer, SkullEmpty, SkullButton, AlbumRattingHeaderContainer, RatingNumberText } from './style';

export default function AlbumRatingSystem() {
    const [rating, setRating] = useState(0);

    function handleSetRating(newRating) {
        setRating(newRating);
    }

    return (
        <AlbumRatingSystemContainer>
           <AlbumRattingHeaderContainer>
                <RatingSystemTitle> Como foi o ritual?</RatingSystemTitle>
                <RatingNumberText> {rating} / 5 </RatingNumberText>
           </AlbumRattingHeaderContainer>

           <SkullsRatingContainer>
                {[1, 2, 3, 4, 5].map((index) => (
                    <SkullButton onPress={() => handleSetRating(index)} key={index}>
                        { index <= rating ? (
                            <SkullEmpty 
                                source={require('../../assets/imgs/skull_available_full.png')}
                            />
                        ) : (
                            <SkullEmpty 
                                source={require('../../assets/imgs/skull_available_empty.png')}
                            />
                        )}
                    </SkullButton>
                ))}
           </SkullsRatingContainer>
        </AlbumRatingSystemContainer>
    );
}