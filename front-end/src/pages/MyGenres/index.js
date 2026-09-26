import { ScrollView } from 'react-native';
import { MyGenresContainer } from './style';
import PickFavGenre from '../../components/PickFavGenre';

import PageHeader from '../../components/PageHeader';
import PagesTitle from '../../components/PagesTitle';

export default function MyGenres() {
    return (
        <MyGenresContainer>
            <PageHeader title="Meus Gêneros" />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, alignItems: 'center', paddingBottom: 120, marginTop: 16 }}>
                <PagesTitle title="Gêneros Favoritos" />
                <PickFavGenre />
            </ScrollView>
        </MyGenresContainer>
    );
}