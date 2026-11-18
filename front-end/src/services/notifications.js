import * as Notifications from 'expo-notifications'
import { Platform } from 'react-native'
import i18n from '../i18n'


// Configurações das notificações
Notifications.setNotificationHandler ({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    })
})

// solicita permição e agenta a notificação
export async function scheduleDailyNotification() {

    // configuração obrigatória para android    
    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('daily-reminder', {
            name: i18n.t('translations.notifications.notificationName'),
            importance: Notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 250, 250, 250],
            sound: true
        });
    }

    let finalStatus
    
    // solicita permisão ao usuários    
    const { status } = await Notifications.getPermissionsAsync();  
    finalStatus = status

    // Qualquer outro status envia uma solicitação 
    if(status !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status       
        
    }

    if(status !== 'granted') {
        return
    }

    // Limpa agendamentos anteriores
    await Notifications.cancelAllScheduledNotificationsAsync();
    
    await Notifications.scheduleNotificationAsync ({
        content: {
            title: i18n.t('translations.notifications.notificationTitle'),
            body: i18n.t('translations.notifications.notificationMessage'),
            sound: true,
            channelId: 'daily-reminder'
        },
        trigger: {           
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: 10,
          minute: 0,
          channelId: 'daily-reminder'        
        }
    });
}
