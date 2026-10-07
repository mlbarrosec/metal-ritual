import React, { useContext } from 'react';
import { createDrawerNavigator, 
    DrawerContentScrollView, 
    DrawerItemList, DrawerItem } from '@react-navigation/drawer';

import { DrawerActions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from '../pages/Home';
import MyGenres from '../pages/MyGenres';
import MyRituals from '../pages/MyRituals';
import SuportScreen from '../pages/SuportScreen';

import { AuthContext } from '../contexts/auth';

import { DrawerContainer, DrawerSubtitle, DrawerImageTitle, LogoutButton, LogoutButtonText, DrawerUserPhotoContainer, DrawerUserPhoto } from '../globalStyles';
import { Ionicons, MaterialCommunityIcons, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { StyleSheet, View, Image, ImageBackground, ActivityIndicator } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';

const Drawer = createDrawerNavigator();

/**
 * CustomDrawerContent - Substitui o conteúdo padrão do menu lateral.
 * Recebe `props` do Drawer.Navigator para repassar ao DrawerContentScrollView
 * e ao DrawerItemList, garantindo que a navegação e o estado das rotas funcionem.
 */

function CustomDrawerContent(props) {
    const { userProfile, signOut, removeAccount, loadingAuth } = useContext(AuthContext);
    const { t } = useTranslation();

    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const albumRouteName = t('translations.navigation.albumOfTheDayText');
    const isAlbumRouteFocused = props.state.routes[props.state.index]?.name === albumRouteName;
    
    return (
        // DrawerContentScrollView: container com scroll que mantém o comportamento nativo do drawer
        <View style={{ flex: 1, flexDirection: 'column' , paddingBottom: insets.bottom }}>
            <ImageBackground source={require('../assets/imgs/drawner-background.png')} style={{ flex: 1 }} imageStyle={{ opacity: 0.3 }}>

                <DrawerContentScrollView 
                    {...props}
                    contentContainerStyle={{ paddingTop: 48}}
                    >
                
                    <DrawerContainer>
                        <DrawerImageTitle source={require('../assets/imgs/metal_ritual_title.png')} />
                        {userProfile?.userPhoto && 
                            <DrawerUserPhotoContainer>
                                <DrawerUserPhoto source={{ uri: userProfile.userPhoto }} />
                            </DrawerUserPhotoContainer>
                        }
                    </DrawerContainer>

                    <DrawerSubtitle>{t('translations.navigation.greetingText')}, {userProfile?.name}</DrawerSubtitle>

                    <DrawerItem
                        label={albumRouteName}
                        icon={() => <Ionicons name="disc" color="#fff" size={22} />}
                        focused={isAlbumRouteFocused}
                        activeTintColor="#fff"
                        inactiveTintColor="#121212"
                        activeBackgroundColor="rgba(51, 51, 51, 0.8)"
                        inactiveBackgroundColor="rgba(51, 51, 51, 0.8)"
                        labelStyle={{
                            fontSize: 14,
                            color: '#fff',
                            fontFamily: 'Unbounded',
                        }}
                        style={{
                            borderRadius: 8,
                            marginHorizontal: 8,
                            marginVertical: 4,
                        }}
                        onPress={() => {
                            navigation.navigate(
                                albumRouteName,
                                { screen: t('translations.navigation.tabNames.album') }
                            );
                            navigation.dispatch(DrawerActions.closeDrawer());
                        }}
                    />

                    {/* DrawerItemList renderiza automaticamente todas as Drawer.Screen cadastradas no Navigator.
                        O spread {...props} é obrigatório: passa o estado de navegação atual para que o item
                        da rota ativa fique destacado e os links funcionem corretamente. */}               
                    <DrawerItemList {...props} />
                    
                </DrawerContentScrollView>
            </ImageBackground>

            {/* Botão de logout personalizado */}
            <LogoutButton onPress={ () => signOut() }>
                    <MaterialIcons name="logout" color={'#fff'} size={24} />
                    <LogoutButtonText>{t('translations.navigation.exitButtonText')}</LogoutButtonText>
            </LogoutButton>

            <LogoutButton onPress={removeAccount}>
                {loadingAuth ? (
                    <ActivityIndicator size="small" color="#fff" style={{ marginRight: 8 }} />
                ) : (
                    <>
                        <MaterialIcons name="delete" color={'#fff'} size={24} />
                        <LogoutButtonText>{t('translations.navigation.removeAccountButtonText')}</LogoutButtonText>
                    </>
                )}
                
            </LogoutButton>

        </View>
    );
}
const Tab = createBottomTabNavigator();

// Função MyBottomTab - Cria a estrutura de navegação do tipo bottom tab (abas inferiores)
function MyBottomTab () {

    const insets = useSafeAreaInsets();

    const { t } = useTranslation();

    return (
        <Tab.Navigator
            initialRouteName={t('translations.navigation.tabNames.album')}
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#E53935',
                tabBarInactiveTintColor: '#64748B',
                tabBarShowLabel: true,
                tabBarStyle: {
                    position: 'absolute',
                    backgroundColor: 'rgba(18, 14, 21, 0.8)',
                    bottom: insets.bottom,
                    marginLeft: 16,
                    marginRight: 16,
                    borderRadius: 24,
                    height: 70,
                    paddingBottom: 10,
                    paddingTop: 8,     
                    borderWidth: 1.5,
                    borderColor: '#E53935',
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: 'bold',
                    marginTop: 2,
                },
            }}
        >
            <Tab.Screen 
                name={t('translations.navigation.tabNames.album')} 
                component={Home} 
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="disc" color={color} size={28} />
                    )
                }}
            />

             <Tab.Screen 
                name={t('translations.navigation.tabNames.rituals')} 
                component={MyRituals} 
                options={{
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: 'bold',
                    },
                    tabBarIcon: ({ focused }) => (
                        <View style= {[styles.customCenterButtom, focused && styles.customCenterButtomActive]}>
                            
                            <Image 
                                source={require('../assets/imgs/metal_ritual_logo.png')}
                                style={{ width: 45, height: 45 }}
                                resizeMode="contain"
                            />
                        </View>
                    )
                }}
            />


            <Tab.Screen 
                name={t('translations.navigation.tabNames.genres')} 
                component={MyGenres} 
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="guitar-electric" color={color} size={28} />
                    )
                }}
            />
           
        </Tab.Navigator>
    );
}

// drawer navigator: cria a estrutura de navegação do tipo drawer (menu lateral)
export default function AppRoutes() {
    const { t } = useTranslation();
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: false, 
                drawerStyle: {
                    backgroundColor: '#1E1E1E', 
                    width: '80%',  
                    paddingBottom: 8,
                },
                drawerLabelStyle: {
                    fontSize: 14,                    
                    color: '#fff',
                    fontFamily: 'Unbounded',
                },
                drawerItemStyle: {
                    borderRadius: 8,
                    marginHorizontal: 8,
                    marginVertical: 4,
                },
                
                drawerActiveBackgroundColor: 'rgba(51, 51, 51, 0.8)',
                drawerActiveTintColor: '#fff',
                drawerInactiveTintColor: '#121212',
                drawerInactiveBackgroundColor: 'rgba(51, 51, 51, 0.8)',
                
            }}
        >            
            <Drawer.Screen name={t('translations.navigation.albumOfTheDayText')} 
                component={MyBottomTab} 
                options={{ 
                    headerShown: false,
                    drawerItemStyle: { display: 'none' },
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="disc" color={'#fff'} size={22} />
                    )
                }} />

            <Drawer.Screen name={t('translations.navigation.suportText')} 
            component={SuportScreen} 
                options={{ 
                    headerShown: false,
                    drawerIcon: ({ color, size }) => (
                        <FontAwesome name="paypal" color={'#fff'} size={22} />
                    )
                }} />   
        </Drawer.Navigator>
    );
};

const styles = StyleSheet.create({
    customCenterButtom: {
        top: -20,
        justifyContent: 'center',
        alignItems: 'center',
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#181818',
        borderWidth: 2,
        borderColor: '#ffffff',
        shadowColor: '#E53935',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 10,
        elevation: 8,
    },
    customCenterButtomActive: {
        backgroundColor: '#1a1a1a',
        borderColor: '#E53935',
        shadowColor: '#E53935',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 6,
        elevation: 10,
    },    
});

/**
 * DRAWER NAVIGATION (Navegação do tipo Gaveta)
 * 
 * O Drawer Navigation é um padrão de navegação em aplicações móveis que exibe
 * um menu lateral (gaveta) que pode ser aberto ou fechado deslizando o dedo
 * pela lateral da tela ou tocando em um ícone de menu.
 * 
 * COMO FUNCIONA:
 * - Cria um menu lateral que fica oculto inicialmente
 * - O usuário pode abrir o menu deslizando da esquerda para direita ou tocando
 *   no ícone de hambúrguer (três linhas horizontais)
 * - Ao tocar em um item do menu, a aplicação navega para a tela correspondente
 * - O menu pode ser fechado tocando fora dele ou em um item
 * 
 * ESTRUTURA:
 * - createDrawerNavigator(): Cria a estrutura do drawer
 * - Drawer.Navigator: Componente que envolve as telas
 * - Drawer.Screen: Define cada tela que pode ser acessada pelo menu
 *   (name: identificador único, component: componente a renderizar)
 */
