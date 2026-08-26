import React, {useEffect} from 'react';

import { MyRitualsListContainer, MyRitualsListContent } from './style';
import AlbumCard from '../AlbumCard';

export default function MyRitualsList({ listOfRituals }) {
    useEffect(() => {
        console.log('listOfRituals:', listOfRituals);
    }, [listOfRituals]);

    return (
        <MyRitualsListContainer>
            <MyRitualsListContent
                data={listOfRituals}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <AlbumCard album={item} />}
            />
        </MyRitualsListContainer>
    );
}