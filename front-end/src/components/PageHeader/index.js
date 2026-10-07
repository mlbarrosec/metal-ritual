// Componente de cabeçalho da página, que exibe o título e um botão de menu para abrir a gaveta de navegação.
import { Container, Title, ButtonMenu } from "./style";

import { useNavigation, useRoute } from '@react-navigation/native';
import { Feather } from "@expo/vector-icons";
import { useTranslation } from 'react-i18next';

export default function PageHeader({ title }) {

    const navigation = useNavigation();
    const route = useRoute();
    const { t } = useTranslation();

    // Obtém os nomes das páginas principais a partir das traduções
    const HomeName = t('translations.navigation.tabNames.album');
    const RitualsName = t('translations.navigation.tabNames.rituals');
    const GenresName = t('translations.navigation.tabNames.genres');

    // Verifica se a página atual é uma das páginas principais
    const mainPages = [HomeName, RitualsName, GenresName];
    const isMainPage = mainPages.includes(route.name);

    return (
        <Container>
            {isMainPage ? <>
                <ButtonMenu onPress={() => navigation.openDrawer()} >
                    <Feather name="menu" size={24} color="white" />
                </ButtonMenu>
            </> : 
            <>
                <ButtonMenu onPress={() => navigation.goBack()} >
                    <Feather name="arrow-left" size={24} color="white" />
                </ButtonMenu>
            </>}
            <Title>{title}</Title>
        </Container>
    );
}