import React, { createContext, useState, useContext, useEffect, useRef } from "react";
import { AuthContext } from "./auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConnection";

export const UserContext = createContext();

// Implentar a verificação de album diariamente, e atualizar o album do dia, e também funções para atualizar essas informações, caso necessário.

function UserProvider({ children }) {

    const { user } = useContext(AuthContext);
    const [albumOfTheDay, setAlbumOfTheDay] = useState(null);
    const [ userFavGenres, setUserFavGenres] = useState([]);
    const isFirstLoadRef = useRef(true);
    

    
    // useEffect 1 (carregamento/inicialização):
    // Sempre que o usuário muda (login, logout ou troca de conta), marcamos como "primeira carga"
    // e buscamos os gêneros favoritos no Firestore.
    // Esse efeito é separado para concentrar apenas a leitura e preparação do estado local.
    useEffect(() => {
        isFirstLoadRef.current = true; 
        if (user) {
            getUserFavGenres();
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
                }            

            } catch (error) {
                console.error('Erro ao buscar gêneros favoritos do usuário:', error);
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
    

    return (
        <UserContext.Provider value={{ albumOfTheDay, setAlbumOfTheDay, userFavGenres, setUserFavGenres }}>
            {children}
        </UserContext.Provider>
    );
}

export default UserProvider;

// Esse contexto é responsável por fornecer informações do usuário para os componentes filhos. 

// Aqui estara a informação do usuário, como nome, email, preferências, etc. E também funções para atualizar essas informações, caso necessário.
// e o album ativo do usuário, que pode ser atualizado diariamente, e também funções para atualizar essas informações, caso necessário.