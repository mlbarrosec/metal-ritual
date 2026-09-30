import { ScrollView } from 'react-native';
import { MyGenresContainer } from './style';
import PickFavGenre from '../../components/PickFavGenre';

import PageHeader from '../../components/PageHeader';
import PagesTitle from '../../components/PagesTitle';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ImageBackground } from 'expo-image';

// Página que exibe os gêneros favoritos do usuário
// Permite ao usuário selecionar seus gêneros favoritos através do componente PickFavGenre
export default function MyGenres() {
    const insets = useSafeAreaInsets();

    return (
        <ImageBackground 
            source={require('../../assets/imgs/bg-texture.png')}
            contentFit="cover"
            style={{ flex: 1, width: '100%', backgroundColor: '#1a1a1a' }}
        >
            <MyGenresContainer>
                <PageHeader title="MEUS GÊNEROS" />
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, alignItems: 'center', paddingBottom: insets.bottom + 110, marginTop: 16 }}>
                    <PagesTitle title="MINHAS PREFERÊNCIAS" />
                    <PickFavGenre />
                </ScrollView>
            </MyGenresContainer>
        </ImageBackground>
    );
}