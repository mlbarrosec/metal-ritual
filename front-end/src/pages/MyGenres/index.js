import { ScrollView } from 'react-native';
import { ProfileContainer } from './style';
import PickFavGenre from '../../components/PickFavGenre';

import PageHeader from '../../components/PageHeader';

export default function MyProfile() {
    return (
        <ProfileContainer>
            <PageHeader title="Meus Gêneros" />
            <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', paddingBottom: 20 }}>
                <PickFavGenre />
            </ScrollView>
        </ProfileContainer>
    );
}