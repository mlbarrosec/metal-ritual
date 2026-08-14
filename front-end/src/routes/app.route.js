import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Home from '../pages/Home';

const Drawer = createDrawerNavigator();

export default function AppRoutes() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="Home" component={Home} />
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



