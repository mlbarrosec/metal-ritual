import React, { useContext } from 'react';
import { createDrawerNavigator, 
    DrawerContentScrollView, 
    DrawerItemList,
    DrawerItem  } from '@react-navigation/drawer';

import Home from '../pages/Home';
import MyGenres from '../pages/MyGenres';
import MyRituals from '../pages/MyRituals';

import { AuthContext } from '../contexts/auth';

import { DrawerContainer, DrawerImage, DrawerSubtitle} from '../globalStyles';

const Drawer = createDrawerNavigator();


/**
 * CustomDrawerContent - Substitui o conteúdo padrão do menu lateral.
 * Recebe `props` do Drawer.Navigator para repassar ao DrawerContentScrollView
 * e ao DrawerItemList, garantindo que a navegação e o estado das rotas funcionem.
 */

function CustomDrawerContent(props) {
    const { userProfile, signOut } = useContext(AuthContext);
    return (
        // DrawerContentScrollView: container com scroll que mantém o comportamento nativo do drawer
        <DrawerContentScrollView {...props}>
           
            <DrawerContainer>
                <DrawerImage source={require('../assets/imgs/skull-circle-icon.png')} />
            </DrawerContainer>
            <DrawerSubtitle>Bem-vindo, {userProfile?.name}</DrawerSubtitle>

            {/* DrawerItemList renderiza automaticamente todas as Drawer.Screen cadastradas no Navigator.
                O spread {...props} é obrigatório: passa o estado de navegação atual para que o item
                da rota ativa fique destacado e os links funcionem corretamente. */}               
            <DrawerItemList {...props} />

            {/* DrawerItem sem rota associada — executa função diretamente ao ser pressionado */}
            <DrawerItem
                label="Sair"
                onPress={ () => signOut() }
                labelStyle={{ color: '#fff', fontWeight: 'bold', fontSize: 16, marginBottom: 10 }}
            />
        </DrawerContentScrollView>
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
            <Drawer.Screen name="Álbum de Hoje" component={Home} />
            <Drawer.Screen name="Meus Gêneros" component={MyGenres} />
            <Drawer.Screen name="Meus Rituais" component={MyRituals} />
        </Drawer.Navigator>
    );
};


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



