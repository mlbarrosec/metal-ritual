import {useTranslation} from 'react-i18next';
import PageHeader from '../../components/PageHeader';

import { SupportContainer, SupportScreenDescription, SupportScreenTitle, SupportButton, SupportButtonText, DonateImage } from './style';
import { ImageBackground } from 'expo-image';
import { Image, Linking, Alert } from 'react-native';

import BuyMeACoffeeButton from '../../components/BuyMeACoffeeButton';

export default function SuportScreen() {
    const { t, i18n } = useTranslation();

    const handleDonatePress = () => {
        const currentLang = i18n.language || 'pt-BR'
        
        let paypalUrl = '';

        if(currentLang.includes('pt')) {
            paypalUrl = 'https://www.paypal.com/donate/?business=6KN5GGJHU7BN2&no_recurring=0&item_name=Apoie+o+projeto%21+Toda+contribui%C3%A7%C3%A3o+paga+os+servidores+e+mant%C3%A9m+o+app+sem+an%C3%BAncios.+Muito+obrigado+pelo+apoio%21+%F0%9F%A4%98&currency_code=BRL'
        } else {
            paypalUrl = 'https://www.paypal.com/donate/?business=6KN5GGJHU7BN2&no_recurring=0&item_name=Support+the+project%21+Every+contribution+pays+for+the+servers+and+keeps+the+app+ad-free.+Thanks+a+lot+for+the+support%21+%F0%9F%A4%98&currency_code=USD'
        }

        Linking.openURL(paypalUrl)
            .catch(error => {
                Alert.alert("Erro ao abrir o link para doação");
                console.error(error)
            })

    }

    return (
        <ImageBackground 
            source={require('../../assets/imgs/bg-texture.png')}
            contentFit="cover"
            style={{ flex: 1, width: '100%', backgroundColor: '#1a1a1a' }}
        >

            <SupportContainer>
                <PageHeader title={t('translations.suportScreen.pageTitle')} />
                <SupportScreenTitle>{t('translations.suportScreen.supportTitle')}</SupportScreenTitle>
                <SupportScreenDescription>{t('translations.suportScreen.supportDescription')}</SupportScreenDescription>

                <SupportButton onPress={handleDonatePress}>
                    <Image source={require('../../assets/imgs/paypal-icon.png')} style={{ width: 24, height: 24 }} />
                    <SupportButtonText>{t('translations.suportScreen.donateButtonText')}</SupportButtonText>
                </SupportButton>

                <BuyMeACoffeeButton />

                <SupportScreenDescription>
                    {t('translations.suportScreen.thanksDonateMessage')}
                </SupportScreenDescription>

                <DonateImage source={require('../../assets/imgs/donate-image.png')} />
                
            </SupportContainer>
        </ImageBackground>
    )
}