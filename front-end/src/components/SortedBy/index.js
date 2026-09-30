import { useState } from 'react';
import { SortedByContainer, SortedByButtonText, SortButton } from './style';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';


export default function SortedBy({ sortedBy, handleSort }) {
    return (
        <SortedByContainer>            
            
            <SortButton onPress={() => handleSort('recent')} selected={sortedBy === 'recent'}>
                <Feather name="clock" size={14} color={sortedBy === 'recent' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'recent'}>Recentes</SortedByButtonText>
            </SortButton>
            
            <SortButton onPress={() => handleSort('oldest')} selected={sortedBy === 'oldest'}>
                <Feather name="clock" size={14} color={sortedBy === 'oldest' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'oldest'}>Antigos</SortedByButtonText>
            </SortButton>
            
            <SortButton onPress={() => handleSort('best')} selected={sortedBy === 'best'}>
                <Ionicons name="skull" size={14} color={sortedBy === 'best' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'best'}>Melhores</SortedByButtonText>
            </SortButton>
            
            <SortButton onPress={() => handleSort('lowest')} selected={sortedBy === 'lowest'}>
                <Ionicons name="skull-outline" size={14} color={sortedBy === 'lowest' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'lowest'}>Piores</SortedByButtonText>
            </SortButton>
        </SortedByContainer>
    );
}