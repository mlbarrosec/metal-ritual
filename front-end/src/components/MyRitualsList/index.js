import React, {useEffect, useState, useMemo} from 'react';

import { MyRitualsListContainer, MyRitualsListContent, MyRitualsListSearchContainer, OrderByContainer } from './style';
import AlbumCard from '../AlbumCard';
import SearchAlbums from '../SearchAlbums';
import GenreFilter from '../GenreFilter';
import SortedBy from '../SortedBy';

export default function MyRitualsList({ listOfRituals }) {
    
    const [albums, setAlbums] = useState([]);
    const [ searchTerm, setSearchTerm ] = useState('');
    const [ genreFilter, setGenreFilter ] = useState([]);
    const [ sortedBy, setSortedBy ] = useState('recent'); // 'recent' or 'rating'

    useEffect(() => {        
        setAlbums(listOfRituals);        
    }, [listOfRituals]);
   
    const filteredAlbums = useMemo(() => {

        let result = [...albums];

        if (searchTerm.trim() !== '') {

            const text = searchTerm.toLowerCase();

            result = result.filter(album => {
                return  album.AlbumTitle.toLowerCase().includes(text) || 
                        album.AlbumArtist.toLowerCase().includes(text);
            });

        }

        if (genreFilter.length > 0) {
            result = result.filter(album => {
                return genreFilter.some(genre => album.AlbumGenre.toLowerCase() === genre.toLowerCase());
            });
        }

        if (sortedBy === 'recent') {            
        } else if (sortedBy  === 'oldest') {            
            result.reverse();    
        } else if (sortedBy === 'best') {
            result.sort((a, b) => b.AlbumRating - a.AlbumRating);
        } else if (sortedBy === 'lowest') {
            result.sort((a, b) => a.AlbumRating - b.AlbumRating);
        }

        return result;

    }, [albums, searchTerm, genreFilter, sortedBy]);

    return (
        <MyRitualsListContainer>

            <MyRitualsListSearchContainer>
                <SearchAlbums value={searchTerm} onChangeText={setSearchTerm} />
                <GenreFilter setGenreFilter={setGenreFilter} />
            </MyRitualsListSearchContainer>

            <OrderByContainer>
                <SortedBy sortedBy={sortedBy} handleSort={setSortedBy} />
            </OrderByContainer>            
            
            <MyRitualsListContent
                data={filteredAlbums}
                keyExtractor={(item) => item.AlbumId}
                renderItem={({ item }) => <AlbumCard album={item} />}
            />
        </MyRitualsListContainer>
    );
}