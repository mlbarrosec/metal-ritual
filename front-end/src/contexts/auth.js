import React, { createContext, useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

import { db, auth } from "../firebase/firebaseConnection";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export const AuthContext = createContext();

function AuthProvider({ children }) {

    // Aqui você pode adicionar o estado do usuário e funções de autenticação, como login e logout, se necessário.
    const [user, setUser] = useState(null);
    const [loadingAuth, setLoadingAuth] = useState(false);
    const [userProfile, setUserProfile] = useState(null);
    const [ loginFailed, setLoginFailed ] = useState(false);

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
            console.error('Erro ao cadastrar usuário:', errorCode, errorMessage);
        });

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
            } else {
                console.log('No such document!');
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

    
    return (
        // !! converte o valor de user em booleano, ou seja, se user for null, !!user será false, caso contrário será true.
        <AuthContext.Provider value={{isAuthenticated: !!user, user, loadingAuth, signUp, signIn, signOut, setLoadingAuth, userProfile, loginFailed , setLoginFailed}}>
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







