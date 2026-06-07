<meta name='viewport' content='width=device-width, initial-scale=1'/><script>npm install firebase
Luego, inicializa Firebase y comienza a usar los SDK de los productos que quieres utilizar.

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAoeeIdWun-nO9icxv9_QbML8gPx0H9cb8",
  authDomain: "genialgelato.firebaseapp.com",
  projectId: "genialgelato",
  storageBucket: "genialgelato.firebasestorage.app",
  messagingSenderId: "50193529350",
  appId: "1:50193529350:web:e30f3064ca66d52d9e2187",
  measurementId: "G-7F223FSF2E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);</script>