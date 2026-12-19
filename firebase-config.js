// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
export const auth = getAuth(app);
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0h3s08xRnxdDzA6HlFJgrChxL6f519_Y",
  authDomain: "app-suivie-prod.firebaseapp.com",
  projectId: "app-suivie-prod",
  storageBucket: "app-suivie-prod.firebasestorage.app",
  messagingSenderId: "947461382222",
  appId: "1:947461382222:web:73a6a36b2f141bb92b631f",
  measurementId: "G-ENMBVJYDHC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);