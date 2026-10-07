import { SearchAlbumsContainer, SearchField } from './style';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { useTranslation } from 'react-i18next';


export default function SearchAlbums({ value, onChangeText }) {
    const { t } = useTranslation();
    
    return (
        <SearchAlbumsContainer>
            <Ionicons name="search" size={20} color="#94A3B8" />
            <SearchField
                placeholder={t('translations.ritualsScreen.searchPlaceholder')}
                placeholderTextColor="#94A3B8"
                value={value}
                onChangeText={onChangeText}
                autoCorrect={false}
                returnKeyType="search"
            />

             {value.length > 0 && (
                <Ionicons
                    name="close-circle"
                    size={20}
                    color="#94A3B8"
                    style={{ marginLeft: 8 }}
                    onPress={() => onChangeText('')}
                />
            )}

        </SearchAlbumsContainer>
    );
}