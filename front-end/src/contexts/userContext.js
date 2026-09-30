import React, { createContext, useState, useContext, useEffect, useRef } from "react";
import { AuthContext } from "./auth";
import { doc, getDoc, updateDoc, collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/firebaseConnection";

import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserContext = createContext();

// Implentar a verificação de album diariamente, e atualizar o album do dia, e também funções para atualizar essas informações, caso necessário.

function UserProvider({ children }) {

    const isFirstLoadRef = useRef(true);
    const { user } = useContext(AuthContext);
    const [albumOfTheDay, setAlbumOfTheDay] = useState(null);
    const [userFavGenres, setUserFavGenres] = useState([]);    
    const [listOfAlbumsFromUser, setListOfAlbumsFromUser] = useState([]);
    const [isUnderGround, setIsUnderGround] = useState(false);
    const [isAlbumOfTheDayLoading, setIsAlbumOfTheDayLoading] = useState(true);

    const [isInitializing, setIsInitializing] = useState(true); 
    
    // useEffect 1 (carregamento/inicialização):
    // Sempre que o usuário muda (login, logout ou troca de conta), marcamos como "primeira carga"
    // e buscamos os gêneros favoritos no Firestore.
    // Esse efeito é separado para concentrar apenas a leitura e preparação do estado local.
    useEffect(() => {
        isFirstLoadRef.current = true; 
        if (user) {
            getUserFavGenres();
            getListOfAlbumsFromUser();
            getIsUnderGroundStatus();
            //clearAlbumOfTheDayFromStorage();
            loadAlbumOfTheDayFromStorage();
        }       
    }, [user]);
   
    // useEffect 2 (sincronização/escrita):
    // Observa mudanças em userFavGenres e salva no Firestore, mas somente após a primeira carga.
    // A checagem com isFirstLoadRef evita sobrescrever no banco os dados recém-carregados.
    // Mantemos esse efeito separado para não misturar leitura com escrita, evitando loops e efeitos colaterais.
    useEffect(() => {     
        
        if (user && !isFirstLoadRef.current) {  
            updateUserFavGenres(user.uid, userFavGenres);    
        }

        if (isFirstLoadRef.current) {
            isFirstLoadRef.current = false;
        }
        
    }, [userFavGenres, user]);

   
    // Busca os gêneros favoritos do usuário no Firestore.
    // Se o usuário existe e o documento contém a propriedade 'genres',
    // atualiza o estado local userFavGenres com os dados do banco de dados.
    // Em caso de erro, registra a mensagem no console.
    async function getUserFavGenres() {
        if (user) {
            try {
                const userProfileRef = doc(db, "users-profile", user.uid);
                const userDoc = await getDoc(userProfileRef);            
                if (userDoc.exists() && userDoc.data().genres) { 
                    setUserFavGenres(userDoc.data().genres);                    
                    return
                } else {
                    console.log('Dados do usuário não encontrados!');
                    return;
                }            

            } catch (error) {
                console.error('Erro ao buscar gêneros favoritos do usuário:', error);
            }
        }
    }

    async function getIsUnderGroundStatus() {
        if (user) {
            try {
                const userProfileRef = doc(db, "users-profile", user.uid);
                const userDoc = await getDoc(userProfileRef);
                if (userDoc.exists() && userDoc.data().isUnderGround !== undefined) {
                    setIsUnderGround(userDoc.data().isUnderGround);                    
                } else {
                    console.log('Dados do usuário não encontrados!');
                }
            } catch (error) {
                console.error('Erro ao buscar status underground do usuário:', error);
            }
        }
    }


    // Atualiza os gêneros favoritos do usuário no Firestore.
    // Recebe o uid do usuário e a nova lista de gêneros como parâmetros.
    // Tenta atualizar o documento do usuário na coleção "users-profile" com o novo array de gêneros.
    // Em caso de erro, registra a mensagem de erro no console.
    async function updateUserFavGenres(uid, newGenres) {        
        try {
            const userProfileRef = doc(db, "users-profile", uid);
            await updateDoc(userProfileRef, {
                genres: newGenres                
            });
            return;
        } catch (error) {
            console.error('Erro ao atualizar gêneros do usuário:', error);
        }
    }


    // Essa função é responsável por buscar a lista de álbuns do usuário no Firestore. Ela verifica se o usuário está logado e, em seguida, acessa a coleção "users-albums" para recuperar os álbuns associados ao UID do usuário. Os álbuns são armazenados no estado local listOfAlbumsFromUser. Em caso de erro durante a busca, a função registra a mensagem de erro no console.
    async function getListOfAlbumsFromUser() {  
        if (!user) return[]; // Se o usuário não estiver logado, não faz nada.
        
        
        try {
            const userAlbumsRef = collection(db, "users-albums", user.uid, "my-albums");

            // 2. Cria a Query adicionando a ordenação
            // "desc" trará os mais recentes primeiro (do maior Timestamp pro menor)
            // Se quiser os mais antigos primeiro, mude "desc" para "asc"

            const q = query(userAlbumsRef, orderBy("AlbumInsertDate", "desc"));

            const querySnapshot = await getDocs(q);

            const albums = querySnapshot.docs.map(doc => ({
                id: doc.id, // <- Inclui o ID único do documento Firestore
                ...doc.data()
            }));
            
            setListOfAlbumsFromUser(albums);       
            return albums;
        } catch (error) {
            console.error('Erro ao buscar álbuns do usuário:', error);
        }
    }

    async function updateIsUnderGroundStatus(uid, isUnderGround) {
        try {
            const userProfileRef = doc(db, "users-profile", uid);
            await updateDoc(userProfileRef, {
                isUnderGround: isUnderGround
            });
            setIsUnderGround(isUnderGround);
        } catch (error) {
            console.error('Erro ao atualizar status underground do usuário:', error);
        }
    }

    // Essa função carrega o álbum do dia armazenado localmente no AsyncStorage. Ela verifica se existe um álbum salvo para o dia atual comparando as datas. Se a data armazenada corresponder à data de hoje, o álbum é recuperado e restaurado no estado global do contexto. Caso contrário, os dados antigos são removidos do armazenamento para garantir que um novo álbum seja buscado no próximo dia.
    async function loadAlbumOfTheDayFromStorage() {
        setIsInitializing(true);
        try {

            const saveData = await AsyncStorage.getItem('album-of-the-day-date');
            const today = new Date().toDateString();

            if (saveData === today) {
                const albumData = await AsyncStorage.getItem('album-of-the-day');
                if (albumData) {
                    setAlbumOfTheDay(JSON.parse(albumData));
                }
            } else {
                await clearAlbumOfTheDayFromStorage();
            }
            
        } catch (error) {
            setIsAlbumOfTheDayLoading(false);
            console.error('Error loading album of the day from storage:', error);
        } finally {
            setIsAlbumOfTheDayLoading(false);
            setTimeout(() => setIsInitializing(false), 5000);            
        }
    }
    
    async function clearAlbumOfTheDayFromStorage() {
        await AsyncStorage.multiRemove(['album-of-the-day', 'album-of-the-day-date']);
        const storedRating = await AsyncStorage.getItem('album-day-rating');
        if (storedRating) {
            await AsyncStorage.removeItem('album-day-rating');
        }
    }

    return (
        <UserContext.Provider value={{ albumOfTheDay, setAlbumOfTheDay, userFavGenres, setUserFavGenres, listOfAlbumsFromUser, getListOfAlbumsFromUser, isUnderGround, setIsUnderGround, updateIsUnderGroundStatus, isInitializing, setIsInitializing, isAlbumOfTheDayLoading }}>
            {children}
        </UserContext.Provider>
    );
}

export default UserProvider;

// Esse contexto é responsável por fornecer informações do usuário para os componentes filhos. 

// Aqui estara a informação do usuário, como nome, email, preferências, etc. E também funções para atualizar essas informações, caso necessário.
// e o album ativo do usuário, que pode ser atualizado diariamente, e também funções para atualizar essas informações, caso necessário.