import React from "react";
import { Container, Title, IconHeader, ButtonMenu } from "./style";

import { useNavigation } from '@react-navigation/native';

export default function PageHeader({ title }) {

    const navigation = useNavigation();

    return (
        <Container>
            <ButtonMenu onPress={() => navigation.openDrawer()} >
                <IconHeader source={require('../../assets/imgs/skull-circle-icon.png')} />
            </ButtonMenu>
            <Title>{title}</Title>
        </Container>
    );
}