import React from "react";
import { Container, Title, IconHeader, ButtonMenu } from "./style";

import { useNavigation } from '@react-navigation/native';
import { Feather } from "@expo/vector-icons";

export default function PageHeader({ title }) {

    const navigation = useNavigation();

    return (
        <Container>
            <ButtonMenu onPress={() => navigation.openDrawer()} >
                <Feather name="menu" size={24} color="white" />
            </ButtonMenu>
            <Title>{title}</Title>
        </Container>
    );
}