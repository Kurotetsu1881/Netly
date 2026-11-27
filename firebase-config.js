// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDJH4dthV1a0EXs-syBzoi2qSjBmGfWa90",
  authDomain: "netly-5fb32.firebaseapp.com",
  projectId: "netly-5fb32",
  storageBucket: "netly-5fb32.firebasestorage.app",
  messagingSenderId: "577068622465",
  appId: "1:577068622465:web:5dded3a757390645f3e380",
  measurementId: "G-2D4XP8VJZW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
