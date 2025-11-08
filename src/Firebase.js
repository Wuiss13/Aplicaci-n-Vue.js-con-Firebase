// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Para usar base de datos Firestore
import { getAuth } from "firebase/auth"; // Para autenticación

// Configuración de tu proyecto (copiada de Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyBJdpXTMpQAUuo_unmk-erc4yMeskPPTRY",
  authDomain: "mi-app-vuetify.firebaseapp.com",
  projectId: "mi-app-vuetify",
  storageBucket: "mi-app-vuetify.firebasestorage.app",
  messagingSenderId: "552031663575",
  appId: "1:552031663575:web:70201fd4821d29f39bc792",
  measurementId: "G-T4W6Q0SW6P"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa los servicios que vas a usar
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };

