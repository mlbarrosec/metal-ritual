import { ErrorServicesContainer, ErrorServicesText } from './style';
import { Feather } from '@expo/vector-icons';

// Componente para exibir mensagens de erro e instruções relacionadas a serviços
export default function ErrorServicesComponent({ errorMessage, instructions }) {
    return (
        <ErrorServicesContainer>
            <Feather name="alert-circle" size={30} color="#F75F5B" style={{ marginRight: 5 }} />
            <ErrorServicesText>{errorMessage}</ErrorServicesText>
            {instructions && <ErrorServicesText>{instructions}</ErrorServicesText>}
        </ErrorServicesContainer>
    );
}