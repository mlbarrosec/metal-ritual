import React, { useContext } from 'react';
import { AlbumTypeContainer, AlbumTypeTitle, AlbumTypeSubtitle, AlbumChoiseContainer, AlbumTypeButton, AlbumTypeButtonText } from './style';
import { UserContext } from '../../contexts/userContext';
import { AuthContext } from '../../contexts/auth';

import { useTranslation } from 'react-i18next';

export default function GetPreferenceAlbumType() {
    const { isUnderGround, setIsUnderGround, updateIsUnderGroundStatus } = useContext(UserContext);
    const { user } = useContext(AuthContext);

    const { t } = useTranslation();

    function handleAlbumTypeSelection(value) {
        setIsUnderGround(value);
        updateIsUnderGroundStatus(user.uid, value);
    }

    return (
        <AlbumTypeContainer>
            <AlbumTypeTitle>{t('translations.myGenresScreen.albumTypeTitle')}</AlbumTypeTitle>
            <AlbumTypeSubtitle color="#94A3B8">{t('translations.myGenresScreen.albumTypeSubtitle')}</AlbumTypeSubtitle>
            <AlbumTypeSubtitle color="#E53935" fontWeight="bold" upperCase={true}>
                {t('translations.myGenresScreen.albumTypeQuestion')}
            </AlbumTypeSubtitle>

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
    