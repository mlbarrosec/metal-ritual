// componente responsável por renderizar os botões de ordenação dos rituais na tela de rituais. Ele recebe como props o estado de ordenação atual (sortedBy) e uma função para lidar com a mudança de ordenação (handleSort).
import { useState } from 'react';
import { SortedByContainer, SortedByButtonText, SortButton } from './style';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

export default function SortedBy({ sortedBy, handleSort }) {
    const { t } = useTranslation();

    return (
        <SortedByContainer> 
            
            <SortButton onPress={() => handleSort('recent')} selected={sortedBy === 'recent'}>
                <Feather name="clock" size={14} color={sortedBy === 'recent' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'recent'}>{t('translations.ritualsScreen.recentButtonText')}</SortedByButtonText>
            </SortButton>
            
            <SortButton onPress={() => handleSort('oldest')} selected={sortedBy === 'oldest'}>
                <Feather name="clock" size={14} color={sortedBy === 'oldest' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'oldest'}>{t('translations.ritualsScreen.oldestButtonText')}</SortedByButtonText>
            </SortButton>
            
            <SortButton onPress={() => handleSort('best')} selected={sortedBy === 'best'}>
                <Ionicons name="skull" size={14} color={sortedBy === 'best' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'best'}>{t('translations.ritualsScreen.bestButtonText')}</SortedByButtonText>
            </SortButton>
            
            <SortButton onPress={() => handleSort('lowest')} selected={sortedBy === 'lowest'}>
                <Ionicons name="skull-outline" size={14} color={sortedBy === 'lowest' ? '#E53935' : '#fff'} style={{ marginRight: 4 }} />
                <SortedByButtonText selected={sortedBy === 'lowest'}>{t('translations.ritualsScreen.lowestButtonText')}</SortedByButtonText>
            </SortButton>
        </SortedByContainer>
    );
}