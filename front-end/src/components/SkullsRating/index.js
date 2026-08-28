import React, { useState, useEffect } from 'react';
import { SkullsRatingContainer, SkullImage } from './style';

export default function SkullsRating({ rating, width, height }) {
    const [skullWidth, setSkullWidth] = useState(width || 15);
    const [skullHeight, setSkullHeight] = useState(height || 20);

    useEffect(() => {
        setSkullWidth(width || 15);
        setSkullHeight(height || 20);
    }, [width, height]);

    return (
        <SkullsRatingContainer>
            <SkullImage key="skull1" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_full_red.png')} />
            { rating >= 2 ? 
                <SkullImage key="skull2" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                <SkullImage key="skull3" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_empty.png')} /> 
            }

            { rating >= 3 ?
                <SkullImage key="skull4" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                <SkullImage key="skull5" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_empty.png')} /> 
            }

            { rating >= 4 ?
                <SkullImage key="skull6" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                <SkullImage key="skull7" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_empty.png')} /> 
            }

            { rating >= 5 ?
                <SkullImage key="skull8" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_full_red.png')} /> : 
                <SkullImage key="skull9" skullWidth={skullWidth} skullHeight={skullHeight} source={require('../../assets/imgs/skull_available_empty.png')} /> 
            }
        </SkullsRatingContainer>
    );
}
