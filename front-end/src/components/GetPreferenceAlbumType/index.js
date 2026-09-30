import React, { useContext } from 'react';
import { AlbumTypeContainer, AlbumTypeTitle, AlbumTypeSubtitle, AlbumChoiseContainer, AlbumTypeButton, AlbumTypeButtonText } from './style';
import { UserContext } from '../../contexts/userContext';
import { AuthContext } from '../../contexts/auth';

export default function GetPreferenceAlbumType() {
    const { isUnderGround, setIsUnderGround, updateIsUnderGroundStatus } = useContext(UserContext);
    const { user } = useContext(AuthContext);

    function handleAlbumTypeSelection(value) {
        setIsUnderGround(value);
        updateIsUnderGroundStatus(user.uid, value);
    }

    return (
        <AlbumTypeContainer>
            <AlbumTypeTitle>Escolha seu tipo de Álbum</AlbumTypeTitle>
            <AlbumTypeSubtitle color="#94A3B8">Essa escolha vai influenciar as recomendações de álbuns de metal que você receberá. </AlbumTypeSubtitle>
            <AlbumTypeSubtitle color="#E53935" fontWeight="bold">VOCÊ PREFERE?</AlbumTypeSubtitle>

            <AlbumChoiseContainer>                
                <AlbumTypeButton
                    isSelected={isUnderGround}
                    onPress={() => handleAlbumTypeSelection(true)}
                >
                    <AlbumTypeButtonText isSelected={isUnderGround}>Underground</AlbumTypeButtonText>
                </AlbumTypeButton>

                <AlbumTypeButton
                    isSelected={!isUnderGround}
                    onPress={() => handleAlbumTypeSelection(false)}
                >
                    <AlbumTypeButtonText isSelected={!isUnderGround}>Mainstream</AlbumTypeButtonText>
                </AlbumTypeButton>
            </AlbumChoiseContainer>
        </AlbumTypeContainer>
    );
}
    