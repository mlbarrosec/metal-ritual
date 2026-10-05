import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// importa os arquivos de tradução
import pt from '../src/locales/pt-BR';
import en from '../src/locales/en';

// recursos de idioma que o app vai suportar
const resources = {
  'pt': {translation: pt},
  'en': {translation: en}  
}

// Pega o idioma padrão do celular, caso não seja suportado, o app vai usar o idioma padrão definido no fallbackLng
const deviceLanguage = Localization.getLocales()[0].languageCode;

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3', // necessário para o Android no React Native, para evitar problemas de compatibilidade com a versão do JSON
    resources,
    lng: deviceLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n;