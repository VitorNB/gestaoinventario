// firebase-config.js

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Suas credenciais do projeto
const firebaseConfig = {
  apiKey: "AIzaSyBQf8NfXxkMg-yA2ybSh-HFnBw1a7e4KKQ",
  authDomain: "inventario-86c2f.firebaseapp.com",
  projectId: "inventario-86c2f",
  storageBucket: "inventario-86c2f.firebasestorage.app",
  messagingSenderId: "229226073072",
  appId: "1:229226073072:web:17bd00aa2c5bb3fe44eb35"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Obtém o serviço Firestore
export const db = getFirestore(app);