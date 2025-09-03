// Importa as funções necessárias do SDK do Firebase
import { initializeApp } from "firebase/app";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions"; // <-- Peça 1 que faltava

// A sua configuração REAL do Firebase (que já está correta)
const firebaseConfig = {
  apiKey: "AIzaSyDC0uxaK27UEriQXPXWHHLLtM6_nQ-rkOg",
  authDomain: "storied-key-470816-s3.firebaseapp.com",
  projectId: "storied-key-470816-s3",
  storageBucket: "storied-key-470816-s3.firebaseapp.com",
  messagingSenderId: "916413385650",
  appId: "1:916413385650:web:4dc3f42fd1c241791532ab",
  measurementId: "G-81HNEN8QW9"
};

// Inicializa a aplicação Firebase
const app = initializeApp(firebaseConfig);

// Obtém uma instância das Cloud Functions // <-- Peça 2 que faltava
const functions = getFunctions(app);

// Lógica CRUCIAL para os emuladores // <-- Peça 3 que faltava
if (window.location.hostname === "localhost") {
  console.log("Ambiente de desenvolvimento detetado. A ligar aos emuladores...");
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
}

// !! A PEÇA MAIS IMPORTANTE QUE FALTAVA !!
// Exporta as funções para que possamos usá-las noutros ficheiros
export { functions };