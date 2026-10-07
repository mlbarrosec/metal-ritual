// Componente do botão de doação do Buy me a coffee
import React from "react";
import { BuyMeACoffeeButtonContainer,  BuyMeACoffeeButtonText, BeerEmoji } from "./style";
import { Linking, Alert } from "react-native";
import { useTranslation } from 'react-i18next';


export default function BuyMeACoffeeButton() {
    const bmcUrl = 'https://www.buymeacoffee.com/mlbarrosec'
    const { t } = useTranslation();

    const handlePress = async () => {
        const supported = await Linking.canOpenURL(bmcUrl)

        if(supported) {
            Linking.openURL(bmcUrl)
        } else {
            Alert.alert( t('translations.errorMessages.errorText'), t('translations.errorMessages.errorOpenLinkMessage'))
        }
    }


    return (
        <BuyMeACoffeeButtonContainer>    
            <BeerEmoji>🍺</BeerEmoji>
            <BuyMeACoffeeButtonText onPress={handlePress}>
                {t('translations.suportScreen.buyMeACoffeeButtonText')}
            </BuyMeACoffeeButtonText>            
        </BuyMeACoffeeButtonContainer>
    )
}