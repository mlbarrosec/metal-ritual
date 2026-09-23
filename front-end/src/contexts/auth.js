import React, { createContext, useState, useEffect } from "react";
import { useNavigation} from "@react-navigation/native";

import { Alert } from "react-native";

import { db, auth } from "../firebase/firebaseConnection";

import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithCredential, deleteUser, reauthenticateWithCredential } from "firebase/auth";

import { doc, setDoc, getDoc, deleteDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export const AuthContext = createContext();

GoogleSignin.configure({
    webClientId: '838280511734-8r1k0p58fei1dmuesvj5rh38mdc9nar6.apps.googleusercontent.com', // Substitua pelo seu Web Client ID do Google
});

function AuthProvider({ children }) {

    // Aqui você pode adicionar o estado do usuário e funções de autenticação, como login e logout, se necessário.
    const [user, setUser] = useState(null);
    const [loadingAuth, setLoadingAuth] = useState(false);
    const [loadingGoogleAuth, setLoadingGoogleAuth] = useState(false);
    const [userProfile, setUserProfile] = useState(null);
    const [loginFailed, setLoginFailed] = useState(false);
    const [errorRegisterStatus, setErrorRegisterStatus] = useState(null);

    const navigation = useNavigation();

    // UseEffect para monitorar mudanças no estado de autenticação do Firebase Auth e persistencia de logins. Quando o usuário faz login ou logout, o estado do usuário é atualizado automaticamente.
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUser({ uid: user.uid, email: user.email });
                getDataUserProfile(user.uid);
            } else {
                setUser(null);
                setUserProfile(null);
            }
        });
        return () => unsubscribe();
    }, []);
    
    // Cria conta no Firebase Auth e salva uid, email e nome no Firestore em "users-profile"
    async function signUp(email, password, name) {

        const credential = await createUserWithEmailAndPassword(auth, email, password)
        .then (async (userCredential) => {
            const user = userCredential.user;
            await setDoc(doc(db, "users-profile", user.uid), {
                uid: user.uid,
                email: user.email,
                name: name,
                createdAt: new Date(),
                genres: [],
                isUnderGround: false,
                userPhoto: null
            });
            setLoadingAuth(false);
            // Atualiza o estado do usuário com os dados recém-criados, logado
            getDataUserProfile(user.uid); // Busca o perfil do usuário no Firestore após o cadastro
            setUser({ uid: user.uid, email: user.email });

        })
        .catch((error) => {
            setLoadingAuth(false);
            const errorCode = error.code;
            const errorMessage = error.message;
            setErrorRegisterStatus(errorCode);
            errorTratament(errorCode);
        });

    }

    // Faz login com o Google usando o Google Sign-In e autentica no Firebase Auth
    async function loginWithGoogle() {
        try {
            await GoogleSignin.hasPlayServices();

            const userInfo = await GoogleSignin.signIn();

            // Verifica se o token de ID do Google foi obtido corretamente
            const idtoken = userInfo?.data?.idToken || userInfo?.idToken;

            if (!idtoken) {
                Alert.alert('Erro', 'O Google não retornou o Token de identificação.');
                setLoadingAuth(false);
                return;
            }

            // Autentica o usuário no Firebase Auth com o token do Google
            const googleCredential = GoogleAuthProvider.credential(idtoken);
            const userCredential = await signInWithCredential(auth, googleCredential);
            const loggedUser = userCredential.user;

            // Criação e adição de dados do usuário no banco firestore
            // Verifica se o documento do usuário já existe no Firestore
            const userDocRef = doc(db, "users-profile", loggedUser.uid);
            const userDoc = await getDoc(userDocRef);

            // Se o documento do usuário não existir, cria um novo com os dados do Google.
            if (!userDoc.exists()) {
                await setDoc(userDocRef, {
                    uid: loggedUser.uid,
                    email: loggedUser.email,
                    name: loggedUser.displayName || 'Usuário',
                    createdAt: new Date(),
                    genres: [],
                    isUnderGround: false,
                    userPhoto: loggedUser.photoURL || null
                });
            } else {
                // Se o documento do usuário já existir, atualiza a foto do usuário apenas se houver uma nova foto do Google.
                if(loggedUser.photoURL !== null ) {
                    await setDoc(userDocRef, {                    
                        userPhoto: loggedUser.photoURL
                    }, { merge: true });
                }
            }

            // Atualiza o estado do usuário com os dados do Firestore
            setUser({ uid: loggedUser.uid, email: loggedUser.email });
            await getDataUserProfile(loggedUser.uid);
            setLoadingGoogleAuth(false);

        } catch (error) {
            setLoadingAuth(false);
            setLoadingGoogleAuth(false);
            console.error('Erro ao fazer login com Google:', error);
            
            // ====================================================================
            // ALERTA 2: QUALQUER ERRO DO GOOGLE OU DO FIREBASE
            // ====================================================================
            Alert.alert(
                'Erro no Login Google', 
                `Código: ${error.code}\nMensagem: ${error.message}`
            );

        }
    }   

    async function removeAccount() {
        setLoadingAuth(true);

        // Obtém o usuário atual do Firebase Auth
        const currentUser = auth.currentUser;
        
        // Verifica se há um usuário autenticado antes de tentar remover a conta
        if(!currentUser) {
            console.error('Nenhum usuário autenticado encontrado');
            setLoadingAuth(false);
            return;
        }

        const userUid = currentUser.uid;
        const userCollections = ["users-profile", "user-albums"]

        // Remove os documentos do usuário em cada coleção especificada
        for (const collection of userCollections) {
            const userDocRef = doc(db, collection, userUid);            
            await deleteDoc(userDocRef);
        }

        // Remove o usuário do Firebase Auth após deletar seus documentos no Firestore.
        const deleteAuthUser = async (userDelete) => {
            try {
                // Tenta deletar o usuário do Firebase Auth.
                await deleteUser(userDelete);
            } catch (authError) {
                if(authError.code === 'auth/requires-recent-login') {
                    console.error('Sessão antiga detectada. tentando re-autenticar....');

                    // Verifica se o usuário é um usuário do Google para tentar re-autenticação.
                    const isGooogleUser = userDelete.providerData.some(provider => provider.providerId === 'google.com');

                    if(isGooogleUser) {
                        // Lógica para re-autenticar o usuário do Google
                        await GoogleSignin.hasPlayServices();
                        const userInfo = await GoogleSignin.signIn();
                        const idToken = userInfo.data.idToken;
                        const credential = GoogleAuthProvider.credential(idToken);
                        await reauthenticateWithCredential(userDelete, credential);
                        // Tenta deletar o usuário novamente após a re-autenticação.
                        await deleteUser(userDelete);
                        setLoadingAuth(false);
                    } else {
                        // mostrar aviso na tela
                        setLoadingAuth(false);
                        Alert.alert('Erro', 'Por segurança, saia da sua conta, faça login novamente e tente excluir a conta.');
                    }
                } else {
                    // mostrar na tela um aviso de erro ao deletar o usuário do Firebase Auth.
                    console.error('Erro ao deletar usuário do Firebase Auth:', authError);
                    setLoadingAuth(false);
                    
                }
            }
        };

        // Chama a função para deletar o usuário do Firebase Auth após remover seus documentos no Firestore.
        await deleteAuthUser(currentUser);

        // Tenta deslogar o usuário do Google após deletar a conta.
        try {
            await GoogleSignin.signOut();
        } catch(error) {}

        setUser(null);
        setUserProfile(null);
        setLoginFailed(false);
        setLoadingAuth(false);

    }

    // Faz a autenticação no firebase auth e atualiza o estado do usuário com os dados do usuário logado
    async function signIn(email, password) {
        signInWithEmailAndPassword(auth, email, password)
        .then ((userCredential) => {            
            const user = userCredential.user;
            setUser({ uid: user.uid, email: user.email });
            setLoadingAuth(false);  
            getDataUserProfile(user.uid); // Busca o perfil do usuário no Firestore após o login
        })
        .catch((error) => {
            setLoadingAuth(false);
            const errorCode = error.code;
            const errorMessage = error.message;
            setLoginFailed(true);
            console.error('Erro ao fazer login:', errorCode, errorMessage);
        });       
    }

    // Essa função busca o perfil do usuário no Firestore usando o uid e atualiza o estado userProfile com os dados do perfil.
    async function getDataUserProfile(uid) {
        try {
            const userDocRef = doc(db, "users-profile", uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
                setUserProfile(userDoc.data());
            }
        } catch (error) {
            console.error('Erro ao buscar perfil do usuário:', error);
        }
    };

    // Funcão para deslogar o usuário, limpa o estado do usuário e do perfil.
    async function signOut() {
        await auth.signOut();
        setUser(null);
        setUserProfile(null);
        setLoginFailed(false);
    }

    function errorTratament(errorCode) {
        switch (errorCode) {
            case 'auth/email-already-in-use':
                setErrorRegisterStatus('E-mail já está em uso.');
                break;
            case 'auth/invalid-email':
                setErrorRegisterStatus('E-mail inválido.');
                break;
            case 'auth/weak-password':
                setErrorRegisterStatus('Senha fraca. A senha deve ter no mínimo 6 caracteres.');
                break;
            default:
                setErrorRegisterStatus('Erro desconhecido.');
                break;
        }
    }

    
    return (
        // !! converte o valor de user em booleano, ou seja, se user for null, !!user será false, caso contrário será true.
        <AuthContext.Provider value={{isAuthenticated: !!user, user, loadingAuth, signUp, signIn, signOut, setLoadingAuth, userProfile, loginFailed , setLoginFailed, errorRegisterStatus, setErrorRegisterStatus, loginWithGoogle, loadingGoogleAuth, setLoadingGoogleAuth, removeAccount}}>
            {children}
        </AuthContext.Provider>
    );

}

export default AuthProvider;

/**
 * Contexto de Autenticação (Auth Context)
 * 
 * O Context API do React é um mecanismo que permite compartilhar dados entre componentes
 * sem a necessidade de passar props através de toda a árvore de componentes (prop drilling).
 * 
 * Como funciona:
 * 1. createContext(): Cria um novo contexto que armazenará os dados compartilhados
 * 2. useState(): Gerencia o estado dos dados que serão compartilhados (ex: usuário autenticado)
 * 3. useContext(): Permite que componentes filhos acessem os dados do contexto sem precisar passá-los via props
 * 
 * Fluxo:
 * - Um Provider envolve os componentes que precisam acessar os dados
 * - Componentes dentro do Provider podem consumir o contexto com useContext()
 * - Quando o estado muda, todos os componentes que usam o contexto são atualizados automaticamente
 * 
 * Benefícios:
 * - Evita prop drilling (passar props através de múltiplos níveis)
 * - Centraliza gerenciamento de estado global (como autenticação)
 * - Simplifica a estrutura de dados compartilhados entre componentes distantes
 */







