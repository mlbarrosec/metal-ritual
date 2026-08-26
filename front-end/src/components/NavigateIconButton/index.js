import { NavigationIconButtonContainer, NavigationIconButton, NavigationIconButtonText  } from './style';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function NavigateIconButton({ iconStyle, navigationRoute, ButtonText }) {
    const navigation = useNavigation();
  return (
    <NavigationIconButtonContainer>
        <NavigationIconButton onPress={() => navigation.navigate(navigationRoute)}>
            <MaterialIcons name={iconStyle} size={24} color="#fff" style={{ marginRight: 8 }} />
            <NavigationIconButtonText>{ButtonText}</NavigationIconButtonText>
        </NavigationIconButton>
    </NavigationIconButtonContainer>
  );
}