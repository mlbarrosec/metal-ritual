import React, { useContext } from 'react';
import { createDrawerNavigator, 
    DrawerContentScrollView, 
    DrawerItemList } from '@react-navigation/drawer';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from '../pages/Home';
import MyGenres from '../pages/MyGenres';
import MyRituals from '../pages/MyRituals';

import { AuthContext } from '../contexts/auth';

import { DrawerContainer, DrawerSubtitle, DrawerImageTitle, LogoutButton, LogoutButtonText, DrawerUserPhotoContainer, DrawerUserPhoto } from '../globalStyles';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, View, Image, ImageBackground, ActivityIndicator } from 'react-native';


const Drawer = createDrawerNavigator();

/**
 * CustomDrawerContent - Substitui o conteúdo padrão do menu lateral.
 * Recebe `props` do Drawer.Navigator para repassar ao DrawerContentScrollView
 * e ao DrawerItemList, garantindo que a navegação e o estado das rotas funcionem.
 */

function CustomDrawerContent(props) {
    const { userProfile, signOut, removeAccount, loadingAuth } = useContext(AuthContext);
    return (
        // DrawerContentScrollView: container com scroll que mantém o comportamento nativo do drawer
        <View style={{ flex: 1, flexDirection: 'column' }}>
            <ImageBackground source={require('../assets/imgs/drawner-background.png')} style={{ flex: 1 }} imageStyle={{ opacity: 0.3 }}>

                <DrawerContentScrollView 
                    {...props}
                    contentContainerStyle={{ paddingTop: 16}}
                    >
                
                    <DrawerContainer>
                        <DrawerImageTitle source={require('../assets/imgs/metal_ritual_title.png')} />
                        {userProfile?.userPhoto && 
                            <DrawerUserPhotoContainer>
                                <DrawerUserPhoto source={{ uri: userProfile.userPhoto }} />
                            </DrawerUserPhotoContainer>
                        }
                    </DrawerContainer>

                    <DrawerSubtitle>Bem-vindo, {userProfile?.name}</DrawerSubtitle>

                    {/* DrawerItemList renderiza automaticamente todas as Drawer.Screen cadastradas no Navigator.
                        O spread {...props} é obrigatório: passa o estado de navegação atual para que o item
                        da rota ativa fique destacado e os links funcionem corretamente. */}               
                    <DrawerItemList {...props} />
                    
                </DrawerContentScrollView>
            </ImageBackground>

            {/* Botão de logout personalizado */}
            <LogoutButton onPress={ () => signOut() }>
                    <MaterialIcons name="logout" color={'#fff'} size={24} />
                    <LogoutButtonText>Sair</LogoutButtonText>
            </LogoutButton>

            <LogoutButton onPress={removeAccount}>
                {loadingAuth ? (
                    <ActivityIndicator size="small" color="#fff" style={{ marginRight: 8 }} />
                ) : (
                    <>
                        <MaterialIcons name="delete" color={'#fff'} size={24} />
                        <LogoutButtonText>Remover Conta</LogoutButtonText>
                    </>
                )}
                
            </LogoutButton>

        </View>
    );
}
const Tab = createBottomTabNavigator();

function MyBottomTab () {
    return (
        <Tab.Navigator            
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#e60909',
                tabBarInactiveTintColor: '#ffffff',
                tabBarShowLabel: true,
                tabBarStyle: {
                    position: 'absolute',
                    backgroundColor: '#0a0a0a', // Mais escuro para dar contraste com a tela
                    bottom: 16,
                    marginLeft: 16,
                    marginRight: 16,
                    borderRadius: 30,
                    height: 70,
                    paddingBottom: 10,
                    paddingTop: 8,     
                    borderWidth: 2,
                    borderColor: '#e60909', // Borda vermelha fina
                    
                    shadowColor: '#e60909', 
                    shadowOffset: { width: 0, height: 0 }, // Sombra espalhada para todos os lados
                    shadowOpacity: 0.6, // Suave para não ficar brega
                    shadowRadius: 2,
                    elevation: 3, // Para Android
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: 'bold',
                    marginTop: 2,
                },
            }}
        >
            <Tab.Screen 
                name="Álbum" 
                component={Home} 
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="disc" color={color} size={28} />
                    )
                }}
            />

             <Tab.Screen 
                name="Rituais" 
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
                name="Gêneros" 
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

export default function AppRoutes() {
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
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#fff',
                    // fontFamily: 'MinhaFonte', // se usar fonte customizada via expo-font
                },
                drawerItemStyle: {
                    borderRadius: 8,
                    marginHorizontal: 8,
                    marginVertical: 4,
                },
                
                drawerActiveBackgroundColor: '#333333',
                drawerActiveTintColor: '#fff',
                drawerInactiveTintColor: '#121212',
                drawerInactiveBackgroundColor: '#333333',
                
            }}
        >            
            <Drawer.Screen name="Álbum do dia" component={MyBottomTab} 
            options={{ 
                headerShown: false,
                drawerIcon: ({ color, size }) => (
                    <Ionicons name="disc" color={'#fff'} size={24} />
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
        borderColor: '#ffffff', // Borda combinando com o tema
        shadowColor: '#e60909', // Glow no botão central também
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 10,
        elevation: 8,
    },
    customCenterButtomActive: {
        backgroundColor: '#1a1a1a',
        borderColor: '#df1313',
        shadowColor: '#FF33333',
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



