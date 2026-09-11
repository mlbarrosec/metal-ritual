// Componente AlbumCard: exibe um cartão visual de um álbum com imagem, título,
// artista, gênero, data de lançamento, avaliação e ações rápidas. Ele também
// gerencia um modal de opções para compartilhar o ritual, abrir links de streaming
// (Spotify/YouTube Music) e excluir o item. As funções auxiliares do arquivo
// cuidam de abrir URLs externas, capturar o card para compartilhamento e
// tratar erros de navegação e compartilhamento de forma amigável.

import { useState, useRef, useContext } from 'react';

import { AlbumCardContainer, 
    AlbumCardImage, 
    AlbumCardInfo, 
    AlbumCardName,
    ArtistName, 
    TagGenre,
    TagGenreText,
    ReleaseDateContainer,
    ReleaseDateText, 
    AlbumRatingContainer,
    RatingNumberText,
    OptionsMenuContainer,
    OptionsMenuButton,
    ModalBar,
    ModalOverlay,
    ModalContainer,
    OptionsCardContainer,
    OptionButtom,
    OptionText,
    OptionsModalTitle,
    DeletedAlbumImage,
    DeletedAlbumName,
    DeletedAlbumArtist
} from './style';

import { Linking, Alert, Modal, ImageBackground } from 'react-native';

import { Feather, FontAwesome } from '@expo/vector-icons';
import SkullsRating from '../SkullsRating';
import ShareComponent from '../ShareComponent';

import * as Sharing from 'expo-sharing'

import { db } from '../../firebase/firebaseConnection';
import { AuthContext } from '../../contexts/auth';
import { UserContext } from '../../contexts/userContext';
import { doc, deleteDoc } from 'firebase/firestore';

// Essa função tenta abrir uma URL externa (como Spotify ou YouTube) usando o navegador ou app compatível
// informando que o link não pode ser aberto, e também trata erros inesperados com uma mensagem ao usuário.
async function goToLink(url) {
    try {
        await Linking.openURL(url);
    } catch (error) {
        Alert.alert(`Ocorreu um erro ao tentar abrir o link: ${url}`);
    }
}

// Esta função representa o componente AlbumCard, responsável por exibir as informações
// de um álbum (imagem, título, artista, gênero, data, avaliação) e fornecer ações como
// abrir o modal de opções, compartilhar o card e acessar links de streaming do álbum.
export default function AlbumCard({ album }) {
    const [modalVisible, setModalVisible] = useState(false);
    const [isCapturing, setIsCapturing] = useState(false);
    const { user } = useContext(AuthContext);
    const { getListOfAlbumsFromUser } = useContext(UserContext)
    const [ deleteModal, setDeleteModal] = useState(false);
    const [ albumDeleted, setAlbumDeleted] = useState(null);

    const showCardOption = () => {        
        setModalVisible(true);
    };

    // `cardRef` guarda uma referência ao componente de compartilhamento (`ShareComponent`).
    // Isso permite capturar a imagem visual do card em tempo real e enviá-la para o sistema
    // de compartilhamento do dispositivo (como WhatsApp, Telegram, etc.) ao clicar em "Compartilhar".
    const cardRef = useRef();


    // Esta função é responsável por capturar a imagem do card e compartilhá-la usando o sistema
    // de compartilhamento do dispositivo. Ela aguarda a renderização do componente, verifica se
    // a captura foi bem-sucedida, e então utiliza a API de compartilhamento do Expo para enviar
    // a imagem. Caso ocorra algum erro, exibe uma mensagem ao usuário.
    const handleShare = async () => {
        try {
            setIsCapturing(true);
            
            // Aguarda 500 ms para que o componente seja renderizado antes da captura.
            await new Promise(resolve => setTimeout(resolve, 500));

            if(!cardRef.current) {
                Alert.alert('Erro ao capturar a imagem do ritual.');
                setIsCapturing(false);
                return;
            }

            const uri = await cardRef.current.capture();
            setIsCapturing(false);

            
            const shareIsAvailable = await Sharing.isAvailableAsync();
            if (!shareIsAvailable) {
                Alert.alert('O compartilhamento não está disponível neste dispositivo.');
                return;
            } 

            await Sharing.shareAsync(uri, {
                mimeType: 'image/png',
                dialogTitle: 'Compartilhar Ritual',
            });
                
        } catch (error) {
            console.log('Erro ao compartilhar:', error);
            Alert.alert(`Ocorreu um erro ao tentar compartilhar: ${error.message}`);
            setIsCapturing(false);
        }

    };

    // Função responsável por excluir um ritual específico do banco de dados do usuário. Ela recebe o ID e o nome do álbum, tenta deletar o documento correspondente e exibe mensagens de sucesso ou erro.
    const excluirRitual = async (album) => {        
        
        try {
            const docRef = doc(db, 'users-albums', user.uid, 'my-albums', album.id);
            await deleteDoc(docRef);
            let deletedAlbumMsg = 'Ritual excluído com sucesso!';

            let tempAlbumDeleted = {
                ...album,
                deletedAlbumMsg
            }
            setAlbumDeleted(tempAlbumDeleted);
            setModalVisible(false)
            setDeleteModal(true)
            getListOfAlbumsFromUser();
        } catch (error) {
            let deletedAlbumMsg = `Ocorreu um erro ao tentar excluir o ritual: ${album.AlbumTitle}`;
            setAlbumDeleted({
                ...album,
                deletedAlbumMsg
            });
            setModalVisible(false);
            setDeleteModal(true);
            console.log('Erro ao excluir Documento:', error);
        }
    };

    return (
        <AlbumCardContainer>
            <AlbumCardImage source={{ uri: album ? album.AlbumImage : null }} />

            <AlbumCardInfo>
                <AlbumCardName>{album ? album.AlbumTitle : 'Nome desconhecido'}</AlbumCardName>
                <ArtistName>{album ? album.AlbumArtist: 'Artista desconhecido'}</ArtistName>
                
                <TagGenre>
                    <TagGenreText >
                        {album ? album.AlbumGenre : 'Gênero desconhecido'}
                    </TagGenreText>
                </TagGenre>
                
                <ReleaseDateContainer>
                    <Feather name="calendar" size={16} color="#a5a5a5" />
                    <ReleaseDateText>
                        {album ? album.AlbumReleaseDate : 'Data desconhecida'}
                    </ReleaseDateText>
                </ReleaseDateContainer>
            </AlbumCardInfo>
            

            <AlbumRatingContainer>
                <SkullsRating rating={album ? album.AlbumRating : 0} width={15} height={20} />
                <RatingNumberText>{album ? album.AlbumRating : 'N/A'} / 5 </RatingNumberText>
            </AlbumRatingContainer>

            <OptionsMenuContainer>
                <OptionsMenuButton onPress={showCardOption}>
                    <Feather name="more-horizontal" size={24} color="#FFFFFF" />
                </OptionsMenuButton>
            </OptionsMenuContainer>
            
            {/* Modal com as opções disponíveis para o álbum, como compartilhar ou abrir os links de reprodução. */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    setModalVisible(!modalVisible);
                }}
            >   
                
                <ModalOverlay onPress={() => setModalVisible(false)}>
                    <ModalContainer onStartShouldSetResponder={() => true}>

                        <ImageBackground
                            source={require('../../assets/imgs/modal-background.png')}
                            style={{ width: '101%', flex: 1, alignItems: 'center', justifyContent: 'center' }}
                            imageStyle={{ opacity: 0.8 }}
                        >
                            <ModalBar />
                        
                            <OptionsModalTitle>
                                O que você deseja fazer com esse Ritual?
                            </OptionsModalTitle>

                            <OptionsCardContainer>
                                <OptionButtom onPress={handleShare}>
                                    <OptionText>Compartilhar</OptionText>
                                    <Feather name="share-2" size={24} color="#FFFFFF" />
                                </OptionButtom>

                                {album.AlbumListenLink && (
                                    <OptionButtom onPress={() => goToLink(album.AlbumListenLink)}>
                                        <OptionText>Ouvir no Spotify</OptionText>
                                        <FontAwesome name="spotify" size={24} color="#FFFFFF" />
                                    </OptionButtom>
                                )}

                                {album.AlbumYoutubeLink && (
                                    <OptionButtom onPress={() => goToLink(album.AlbumYoutubeLink)}>
                                        <OptionText>Ouvir no YouTube Music</OptionText>
                                        <FontAwesome name="youtube-play" size={24} color="#FFFFFF" />
                                    </OptionButtom>
                                )}

                                <OptionButtom onPress={() => excluirRitual(album)}>
                                    <OptionText>Excluir Ritual</OptionText>
                                    <Feather name="trash-2" size={24} color="#FFFFFF" />
                                </OptionButtom>
                                
                            </OptionsCardContainer>
                            
                        </ImageBackground>

                    </ModalContainer>
                </ModalOverlay>
                    
            </Modal>


             <Modal
                animationType='slide'
                transparent={true}
                visible={deleteModal}
                onRequestClose={() => {
                    setDeleteModal(!deleteModal);
                }}
            >
                <ModalOverlay onPress={() => setDeleteModal(false)}>
                    <ModalContainer onStartShouldSetResponder={() => true}>
                        <ImageBackground
                            source={require('../../assets/imgs/modal-background.png')}
                            style={{ width:'101%', flex: 1, alignItems: 'center', justifyContent: 'center' }}
                            imageStyle={{ opacity: 0.8 }}
                        >
                        
                            <ModalBar />

                            <OptionsModalTitle>
                                {albumDeleted && (
                                    albumDeleted.deletedAlbumMsg
                                )}                            
                            </OptionsModalTitle>

                            <OptionsCardContainer>
                                <DeletedAlbumImage source={{ uri: albumDeleted ? albumDeleted.AlbumImage : null }} />

                                <DeletedAlbumName>
                                    {albumDeleted && (
                                        albumDeleted.AlbumTitle
                                    )}
                                </DeletedAlbumName>

                                <DeletedAlbumArtist>
                                    {albumDeleted && (
                                        albumDeleted.AlbumArtist
                                    )}
                                </DeletedAlbumArtist>
                            </OptionsCardContainer>

                        </ImageBackground>
                    </ModalContainer>
                </ModalOverlay>

            </Modal>

            {isCapturing && (
                <ShareComponent
                    ref={cardRef}                                
                    albumTitle={album.AlbumTitle}
                    albumName={album.AlbumArtist}
                    imageUrl={album.AlbumImage}
                    releaseDate={album.AlbumReleaseDate}
                    rating={album.AlbumRating}
                    style={{
                        position: 'absolute',
                        left: -9999,
                        top: -9999,
                    }}
                />                                
            )}

        </AlbumCardContainer>
    );
}