
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';


const firebaseConfig = {
  apiKey: "AIzaSyAesGUHSDeKmL5wNKPKD9O6gd06VVr_R90",
  authDomain: "metal-ritual.firebaseapp.com",
  projectId: "metal-ritual",
  storageBucket: "metal-ritual.firebasestorage.app",
  messagingSenderId: "838280511734",
  appId: "1:838280511734:web:83893b01dc3fbf964c6cd7",
  measurementId: "G-834VHMZ1QD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { db, auth };

/*
 * Este arquivo configura e inicializa o Firebase para o app React Native.
 * - Contém as credenciais de configuração (firebaseConfig).
 * - Inicializa o app Firebase com initializeApp.
 * - Inicializa o Firestore com getFirestore e exporta a instância `db` para uso
 *   em outras partes da aplicação.
 * - A importação/uso do Analytics está comentada e pode ser habilitada se
 *   for necessária.
 */

